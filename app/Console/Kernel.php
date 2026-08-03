<?php

namespace App\Console;

use App\Http\Controllers\ContactController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\WeatherController;
use Illuminate\Console\Scheduling\Schedule;
use Illuminate\Support\Facades\Log;
use Illuminate\Foundation\Console\Kernel as ConsoleKernel;

class Kernel extends ConsoleKernel
{
    /**
     * Define the application's command schedule.
     */
    protected function schedule(Schedule $schedule): void
    {
        $schedule->call(function () {
            // get contact stuff
            $userController = new UserController();
            $users = $userController->getAllUsers();

            foreach ($users as $user) {
                // fetch weather
                $weatherController = new WeatherController();
                $forecastData = $weatherController->fetchWeatherData(['lat' => $user->position_lat, 'lng' => $user->position_lng]);

                $contactController = new ContactController();
                $userInfo = $contactController->getContact($user->email)[0];
                Log::info($userInfo);
                $desiredTemp = $userInfo['desiredTemp'];

                $updateResponse = $contactController->updateContact(['email' => $user->email, 'forecastData' => $forecastData, 'desiredTemp' => $desiredTemp]);
                Log::info($updateResponse);
            }
        })->daily();
    }

    /**
     * Register the commands for the application.
     */
    protected function commands(): void
    {
        $this->load(__DIR__ . '/Commands');

        require base_path('routes/console.php');
    }
}
