<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use App\Mail\SendForecastEmail;
use Exception;

class EmailController extends Controller
{
    public function sendForecastEmail(Request $request)
    {
        $forecastData = $request->input('forecastData');
        $user = $request->input('user');

        try {
            Mail::to($user['email'])->send(new SendForecastEmail($forecastData, $user));
            return response()->json(['success' => 'Email sent successfully!']);
        } catch (Exception $e) {
            return response()->json(['error' => 'Failed to send email; ' . $e->getMessage()], 500);
        }
    }
}
