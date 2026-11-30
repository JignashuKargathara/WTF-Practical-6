
// Function to get weather information

async function getWeather() {

    let city = document.getElementById("city").value;

    if (city == "") {
        alert("Please enter a city name!");
        return;
    }

    document.getElementById("message").innerText =
        "Loading weather information...";

    try {

        // Get city coordinates using Geocoding API

        let cityResponse = await fetch(
            "https://geocoding-api.open-meteo.com/v1/search?name="
            + encodeURIComponent(city) + "&count=1"
        );

        let cityData = await cityResponse.json();

        if (!cityData.results) {
            throw new Error("City not found!");
        }

        let latitude = cityData.results[0].latitude;
        let longitude = cityData.results[0].longitude;

        let cityName = cityData.results[0].name;

        // Get current weather using Weather API

        let weatherResponse = await fetch(
            "https://api.open-meteo.com/v1/forecast?latitude="
            + latitude + "&longitude=" + longitude
            + "&current=temperature_2m,relative_humidity_2m,"
            + "wind_speed_10m,weather_code"
        );

        let weatherData = await weatherResponse.json();

        let current = weatherData.current;

        // Display weather information

        document.getElementById("cityName").innerText = cityName;

        document.getElementById("temperature").innerText =
            current.temperature_2m + " °C";

        document.getElementById("humidity").innerText =
            current.relative_humidity_2m + " %";

        document.getElementById("wind").innerText =
            current.wind_speed_10m + " km/h";

        document.getElementById("condition").innerText =
            getCondition(current.weather_code);

        document.getElementById("message").innerText =
            "Weather information loaded successfully!";

    }

    catch (error) {

        document.getElementById("message").innerText =
            error.message;

    }
}


// Function to convert weather code into condition

function getCondition(code) {

    if (code == 0) {
        return "Clear Sky";
    }
    else if (code == 1 || code == 2 || code == 3) {
        return "Partly Cloudy";
    }
    else if (code >= 45 && code <= 48) {
        return "Foggy";
    }
    else if (code >= 51 && code <= 67) {
        return "Drizzle / Rain";
    }
    else if (code >= 71 && code <= 77) {
        return "Snowfall";
    }
    else if (code >= 80 && code <= 82) {
        return "Rain Showers";
    }
    else if (code >= 95) {
        return "Thunderstorm";
    }
    else {
        return "Cloudy";
    }

}


// Function to save preferred city in Local Storage

function saveCity() {

    let city = document.getElementById("city").value;

    if (city == "") {
        alert("Please enter a city name!");
        return;
    }

    localStorage.setItem("preferredCity", city);

    alert("Preferred city saved successfully!");

}


// Load saved city when webpage opens

window.onload = function() {

    let savedCity = localStorage.getItem("preferredCity");

    if (savedCity) {

        document.getElementById("city").value = savedCity;

        getWeather();

    }

};
