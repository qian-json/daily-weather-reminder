<?php

$tempFormat = $period1['temperatureUnit'] . '°';
$desiredTempMet = $userInfo['desiredTemp'] >= $temperatureRange['min'] && $userInfo['desiredTemp'] <= $temperatureRange['max'];

?>

<!DOCTYPE html>
<html>

<head>
    <title>{{ $subject }}</title>
</head>

<body>
    <h1>{{ $subject }}</h1>
    {{-- <p>{{ $message['period1']['name'] }}:<br/>Average temperature: {{ $message['period1']['temperature'] }}{{ $message['period1']['temperatureUnit'] }}°</p> --}}
    <p>Temperature Range: {{ $temperatureRange['min'] . $tempFormat }} - {{ $temperatureRange['max'] . $tempFormat }}
        (Your desired temperature, {{ $userInfo['desiredTemp'] . $tempFormat }} will {{ $desiredTempMet ? '' : 'not' }}
        be met)</p>

    <div>
        <h2>{{ $period1['name'] }}:</h2>
    </div>
    <p>{{ $period1['detailedForecast'] }}</p>
    <p>Average temperature: {{ $period1['temperature'] . $tempFormat }}</p>

    <div>
        <h2>{{ $period2['name'] }}:</h2>
    </div>
    <p>{{ $period2['detailedForecast'] }}</p>
    <p>Average temperature: {{ $period2['temperature'] . $tempFormat }}</p>



</body>

</html>
