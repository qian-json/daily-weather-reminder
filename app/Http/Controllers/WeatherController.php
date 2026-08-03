<?php

namespace App\Http\Controllers;

use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class WeatherController extends Controller
{
    public function requestWeatherData(Request $request)
    {
        return $this->fetchWeatherData($request->input('position'));
    }

    public function fetchWeatherData($position)
    {
        // Set the request headers
        $requestHeaders = [
            'User-Agent' => 'daily-weather-reminder', // removed my email
        ];

        try {
            // Step 1: Retrieve Metadata
            $metadataResponse = Http::withHeaders($requestHeaders)->get("https://api.weather.gov/points/{$position['lat']},{$position['lng']}");

            if ($metadataResponse->failed()) {
                return response()->json(['error' => 'Error fetching weather metadata'], 500);
            }

            $metadata = $metadataResponse->json();
            $forecast12HourURL = $metadata['properties']['forecast'];
            $forecastDailyURL = $metadata['properties']['forecastGridData'];

            // Initialize forecast data array
            $forecastData = array();
        } catch (Exception $e) {
            return [null, "There was an error fetching the weather metadata: $e"];
        }

        try {
            // Step 2: Make a request for 12 hour forecast
            $forecast12HourResponse = Http::withHeaders($requestHeaders)->get($forecast12HourURL);

            if ($forecast12HourResponse->successful()) {
                $data = $forecast12HourResponse->json();
                $periods = $data['properties']['periods'];

                $forecastData['period1'] = $periods[0] ?? null;
                $forecastData['period2'] = $periods[1] ?? null;
            }
        } catch (Exception $e) {
            return [null, "There was an error fetching the 12 hour forecast: $e"];
        }

        try {
            // Step 3: Make a request for raw 24-hour forecast (min/max temperatures)
            $forecastDailyResponse = Http::withHeaders($requestHeaders)->get($forecastDailyURL);

            if ($forecastDailyResponse->successful()) {
                $data = $forecastDailyResponse->json();
                $props = $data['properties'];

                $min = $this->convertTemperature($props['minTemperature']['values'][0]['value']);
                $max = $this->convertTemperature($props['maxTemperature']['values'][0]['value']);

                $forecastData['temperatureRange'] = ['min' => $min, 'max' => $max];
            }
        } catch (Exception $e) {
            return [null, "There was an error fetching the 24 hour forecast: $e"];
        }

        Log::info(response()->json($forecastData));

        return [response()->json($forecastData), null];
    }

    private function convertTemperature($value, $formula = "C-F")
    {
        if ($formula === "C-F") return ($value * 9) / 5 + 32;
        if ($formula === "F-C") return (($value - 32) * 5) / 9;
    }
}
