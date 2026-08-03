<?php

use Illuminate\Support\Facades\Route;

use App\Http\Controllers\EmailController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\WeatherController;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "web" middleware group. Make something great!
|
*/

// Route::get('/', function () {
//     return view('welcome');
// });

Route::get('/{any}', function () {
    return view('app');
})->where('any', '.*');


Route::post('/send-email', [EmailController::class, 'sendForecastEmail']);
Route::post('/get-weather', [WeatherController::class, 'requestWeatherData']);
Route::post('/add-contact', [ContactController::class, 'addContact']);
Route::post('/check-verification-code', [ContactController::class, 'requestVerificationCodeCheck']);
Route::post('/assign-verification-code', [ContactController::class, 'requestVerificationCode']);
