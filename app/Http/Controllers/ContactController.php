<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Exception;
use Illuminate\Support\Facades\Log;

class ContactController extends Controller
{
    private $loops_token;

    public function __construct()
    {
        $this->loops_token = env("LOOPS_KEY");
    }

    private function setupCurl($url, $method, $data, $headers = [])
    {
        $ch = curl_init($url);

        $defaultHeaders = [
            'Content-Type: application/json',
            "Authorization: Bearer {$this->loops_token}",
        ];

        curl_setopt_array($ch, [
            CURLOPT_RETURNTRANSFER => true,
            $method => true,
            CURLOPT_POSTFIELDS => json_encode($data),
            CURLOPT_HTTPHEADER => array_merge($defaultHeaders, $headers),
        ]);

        return $ch;
    }


    private function handleCurlError($ch)
    {
        $err = curl_error($ch);
        curl_close($ch);

        if ($err) {
            Log::error("cURL Error: " . $err);
            return response()->json(['error' => "cURL Error #: " . $err], 500);
        }

        return null;
    }

    public function getContact($email)
    {
        try {
            $url = 'https://app.loops.so/api/v1/contacts/find?email=' . urlencode($email);
            $ch = curl_init($url);

            curl_setopt_array($ch, [
                CURLOPT_RETURNTRANSFER => true,
                CURLOPT_ENCODING => "",
                CURLOPT_MAXREDIRS => 10,
                CURLOPT_TIMEOUT => 30,
                CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
                CURLOPT_CUSTOMREQUEST => "GET",
                CURLOPT_HTTPHEADER => [
                    "Authorization: Bearer {$this->loops_token}",
                ],
            ]);

            $response = json_decode(curl_exec($ch), true)[0];
            $err = curl_error($ch);

            curl_close($ch);

            return $err ? $err : $response;
        } catch (Exception $e) {
            return response()->json(["error" => "Error getting contact info: $e"]);
        }
    }

    public function addContact(Request $request)
    {
        $userInfo = $request->input('userInfo');

        $forecastData = $userInfo['forecastData'];
        $url = 'https://app.loops.so/api/v1/contacts/create';

        $tempRange = $forecastData['temperatureRange'];
        $desiredTempMet = ($userInfo['desiredTemp'] >= $tempRange['min'] && $userInfo['desiredTemp'] <= $tempRange['max']) ? '' : 'not';

        $data = [
            'email' => $userInfo['email'],
            'firstName' => $userInfo['name'],
            'desiredTemp' => $userInfo['desiredTemp'],
            'subscribed' => false,

            'range' => "{$tempRange['min']}ºF - {$tempRange['max']}ºF (Your desired temperature, {$userInfo['desiredTemp']}ºF will {$desiredTempMet} be met)",
            'period1Name' => $forecastData['period1']['name'],
            'period1Details' => $forecastData['period1']['detailedForecast'],
            'period1Temp' => "Average temperature: {$forecastData['period1']['temperature']}ºF",
            'period2Name' => $forecastData['period2']['name'],
            'period2Details' => $forecastData['period2']['detailedForecast'],
            'period2Temp' => "Average temperature: {$forecastData['period2']['temperature']}ºF",
        ];

        $ch = $this->setupCurl($url, CURLOPT_POST, $data);

        $response = curl_exec($ch);
        $errorResponse = $this->handleCurlError($ch);

        if ($errorResponse) {
            return $errorResponse;
        }

        try {
            $this->assignVerificationCode($userInfo['email']);
        } catch (Exception $e) {
            return response()->json(['error' => "Contact created successfully, but unable to assign verification code: $e"]);
        }

        return $response;
    }


    public function sendTransactionalRequest($email, $transactionalId, $dataVariables = null)
    {
        $transactionalData = [
            "transactionalId" => $transactionalId,
            "email" => $email,
        ];
        if ($dataVariables) $transactionalData['dataVariables'] = $dataVariables;

        $ch = $this->setupCurl('https://app.loops.so/api/v1/transactional', CURLOPT_POST, $transactionalData);

        $response = curl_exec($ch);
        $err = curl_error($ch);
        curl_close($ch);

        if ($err) {
            Log::error("cURL Error: " . $err);
            return response()->json(['error' => "cURL Error #: " . $err], 500);
        }

        return $response;
    }

    public function requestVerificationCode(Request $request)
    {
        return $this->assignVerificationCode($request->input('email'));
    }

    public function assignVerificationCode($email)
    {
        $verificationCode =  bin2hex(random_bytes(32 / 2));

        $updateData = [
            'email' => $email,
            'verificationCode' => $verificationCode,
        ];

        $updateCh = $this->setupCurl('https://app.loops.so/api/v1/contacts/update', CURLOPT_PUT, $updateData);

        $updateResponse = curl_exec($updateCh);
        $updateError = $this->handleCurlError($updateCh);
        $transactionalResponse = $this->sendTransactionalRequest($email, "clppr3bf902majs0p29zrfn3g", [
            "verifyLink" => "https://daily-weather-reminder.fly.dev/verify?email=$email&code=$verificationCode"
        ]);

        if ($updateError) {
            Log::error($updateError);
            return $updateError;
        }

        Log::info($transactionalResponse);
        return $transactionalResponse;
    }

    public function requestVerificationCodeCheck(Request $request)
    {
        return $this->verifyUser($request->input('email'), $request->input('verificationCode'));
    }

    public function verifyUser($email, $verificationCode)
    {
        $user = $this->getContact($email);
        $codeValid = $user['verificationCode'] === $verificationCode;

        if ($codeValid) {
            curl_exec(
                $this->setupCurl('https://app.loops.so/api/v1/contacts/update', CURLOPT_PUT, [
                    'email' => $email,
                    'subscribed' => true,

                    'verificationCode' => ''
                ])
            );

            $this->sendTransactionalRequest($email, 'clpzypwtb00uljw0p4yxuxk4r');
        }

        return $codeValid;
    }

    public function updateContact($userInfo)
    {
        $forecastData = json_decode($userInfo['forecastData']->getContent(), true);
        $url = 'https://app.loops.so/api/v1/contacts/update';

        $tempRange = $forecastData['temperatureRange'];
        $desiredTempMet = ($userInfo['desiredTemp'] >= $tempRange['min'] && $userInfo['desiredTemp'] <= $tempRange['max']) ? '' : 'not';

        $data = [
            'email' => $userInfo['email'],
            'range' => "{$tempRange['min']}ºF - {$tempRange['max']}ºF (Your desired temperature, {$userInfo['desiredTemp']}ºF will {$desiredTempMet} be met)",
            'period1Name' => $forecastData['period1']['name'],
            'period1Details' => $forecastData['period1']['detailedForecast'],
            'period1Temp' => "Average temperature: {$forecastData['period1']['temperature']}ºF",
            'period2Name' => $forecastData['period2']['name'],
            'period2Details' => $forecastData['period2']['detailedForecast'],
            'period2Temp' => "Average temperature: {$forecastData['period2']['temperature']}ºF",
        ];

        $ch = $this->setupCurl($url, CURLOPT_PUT, $data);

        $response = curl_exec($ch);
        $errorResponse = $this->handleCurlError($ch);

        if ($errorResponse) {
            return $errorResponse;
        }

        return $response;
    }
}
