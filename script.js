
// Getting HTML elements
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");

const loading = document.getElementById("loading");
const error = document.getElementById("error");
const weatherInfo = document.getElementById("weatherInfo");


// Weather condition based on weather code
function getWeatherCondition(code) {

    if (code === 0) {
        return "Clear Sky";
    }
    else if ([1, 2, 3].includes(code)) {
        return "Partly Cloudy";
    }
    else if ([45, 48].includes(code)) {
        return "Foggy";
    }
    else if ([51, 53, 55, 56, 57].includes(code)) {
        return "Drizzle";
    }
    else if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
        return "Rainy";
    }
    else if ([71, 73, 75, 77, 85, 86].includes(code)) {
        return "Snowy";
    }
    else if ([95, 96, 99].includes(code)) {
        return "Thunderstorm";
    }
    else {
        return "Unknown";
    }
}


// Main weather function
async function getWeather() {

    const city = cityInput.value.trim();

    // Check empty input
    if (city === "") {
        error.textContent = "Please enter a city name";
        weatherInfo.style.display = "none";
        return;
    }

    // Loading state
    loading.textContent = "Loading weather data...";
    error.textContent = "";
    weatherInfo.style.display = "none";
    searchBtn.disabled = true;

    try {

        // Step 1: Get city coordinates
        const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        const geoResponse = await fetch(geoURL);

        if (!geoResponse.ok) {
            throw new Error("Unable to find city");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found. Please try another city.");
        }

        const location = geoData.results[0];

        const latitude = location.latitude;
        const longitude = location.longitude;

        // Step 2: Get weather information
        const weatherURL = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`;

        const weatherResponse = await fetch(weatherURL);

        if (!weatherResponse.ok) {
            throw new Error("Unable to fetch weather data");
        }

        const weatherData = await weatherResponse.json();

        const current = weatherData.current;

        // Step 3: Display weather information
        cityName.textContent = `${location.name}, ${location.country}`;

        temperature.textContent = `${current.temperature_2m} °C`;

        condition.textContent = getWeatherCondition(current.weather_code);

        humidity.textContent = current.relative_humidity_2m;

        wind.textContent = current.wind_speed_10m;

        weatherInfo.style.display = "block";

    }

    catch (err) {

        error.textContent = err.message;

    }

    finally {

        loading.textContent = "";
        searchBtn.disabled = false;

    }

}


// Search button click event
searchBtn.addEventListener("click", getWeather);


// Enter key event
cityInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        getWeather();
    }

});
