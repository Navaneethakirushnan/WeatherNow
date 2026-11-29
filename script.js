
// ========================================
// 1. GET HTML ELEMENTS
// ========================================

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const unitToggle = document.getElementById("unitToggle");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const weatherIcon = document.getElementById("weatherIcon");

const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const pressure = document.getElementById("pressure");
const visibility = document.getElementById("visibility");

const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");

const currentDate = document.getElementById("currentDate");
const weatherDate = document.getElementById("weatherDate");

const loading = document.getElementById("loading");
const error = document.getElementById("error");

const weatherInfo = document.getElementById("weatherInfo");
const recentSearches = document.getElementById("recentSearches");


// ========================================
// 2. APPLICATION VARIABLES
// ========================================

let currentTemperature = 0;
let currentFeelsLike = 0;
let isFahrenheit = false;

let recentCities = [];


// ========================================
// 3. DISPLAY CURRENT DATE
// ========================================

function displayDate() {

    const today = new Date();

    currentDate.textContent = today.toLocaleDateString("en-US", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric"
    });

}

displayDate();


// ========================================
// 4. WEATHER CONDITION DETAILS
// ========================================

function getWeatherDetails(code) {

    if (code === 0) {
        return {
            condition: "Clear Sky",
            icon: "☀️",
            theme: "sunny"
        };
    }

    else if ([1, 2, 3].includes(code)) {
        return {
            condition: "Partly Cloudy",
            icon: "⛅",
            theme: "cloudy"
        };
    }

    else if ([45, 48].includes(code)) {
        return {
            condition: "Foggy",
            icon: "🌫️",
            theme: "foggy"
        };
    }

    else if ([51, 53, 55, 56, 57].includes(code)) {
        return {
            condition: "Drizzle",
            icon: "🌦️",
            theme: "rainy"
        };
    }

    else if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
        return {
            condition: "Rainy",
            icon: "🌧️",
            theme: "rainy"
        };
    }

    else if ([71, 73, 75, 77, 85, 86].includes(code)) {
        return {
            condition: "Snowy",
            icon: "❄️",
            theme: "snowy"
        };
    }

    else if ([95, 96, 99].includes(code)) {
        return {
            condition: "Thunderstorm",
            icon: "⛈️",
            theme: "stormy"
        };
    }

    else {
        return {
            condition: "Unknown",
            icon: "🌤️",
            theme: "cloudy"
        };
    }

}


// ========================================
// 5. CHANGE WEBSITE THEME
// ========================================

function changeTheme(theme) {

    document.body.className = theme;

}


// ========================================
// 6. TEMPERATURE CONVERSION
// ========================================

function displayTemperature() {

    let temp = currentTemperature;
    let feels = currentFeelsLike;

    if (isFahrenheit) {

        temp = (temp * 9 / 5) + 32;
        feels = (feels * 9 / 5) + 32;

    }

    temperature.textContent = `${Math.round(temp)}°${isFahrenheit ? "F" : "C"}`;

    feelsLike.textContent = `Feels like ${Math.round(feels)}°${isFahrenheit ? "F" : "C"}`;

}


// ========================================
// 7. DISPLAY WEATHER INFORMATION
// ========================================

function displayWeather(location, data) {

    const current = data.current;
    const daily = data.daily;

    // Store temperatures in Celsius
    currentTemperature = current.temperature_2m;
    currentFeelsLike = current.apparent_temperature;

    // City information
    cityName.textContent = `${location.name}, ${location.country}`;

    // Weather condition
    const weather = getWeatherDetails(current.weather_code);

    condition.textContent = weather.condition;
    weatherIcon.textContent = weather.icon;

    // Dynamic background
    changeTheme(weather.theme);

    // Temperature
    displayTemperature();

    // Other weather information
    humidity.textContent = `${current.relative_humidity_2m}%`;

    wind.textContent = `${current.wind_speed_10m} km/h`;

    pressure.textContent = `${Math.round(current.surface_pressure)} hPa`;

    visibility.textContent = `${(current.visibility / 1000).toFixed(1)} km`;

    // Sunrise and sunset
    sunrise.textContent = daily.sunrise[0].split("T")[1];

    sunset.textContent = daily.sunset[0].split("T")[1];

    // Weather date from API
    weatherDate.textContent = `Current Weather • ${current.time.split("T")[0]}`;

    // Display dashboard
    weatherInfo.style.display = "block";

}


// ========================================
// 8. SAVE RECENT SEARCHES
// ========================================

function saveRecentCity(city) {

    recentCities = recentCities.filter(
        item => item.toLowerCase() !== city.toLowerCase()
    );

    recentCities.unshift(city);

    // Keep only five cities
    recentCities = recentCities.slice(0, 5);

    localStorage.setItem(
        "weatherRecentCities",
        JSON.stringify(recentCities)
    );

    displayRecentCities();

}


// ========================================
// 9. DISPLAY RECENT SEARCHES
// ========================================

function displayRecentCities() {

    recentSearches.innerHTML = "";

    if (recentCities.length === 0) {

        const message = document.createElement("p");

        message.textContent = "No recent searches";

        recentSearches.appendChild(message);

        return;

    }

    recentCities.forEach(city => {

        const button = document.createElement("button");

        button.textContent = city;

        button.addEventListener("click", function() {

            cityInput.value = city;

            getWeather();

        });

        recentSearches.appendChild(button);

    });

}


// ========================================
// 10. LOAD SAVED CITIES
// ========================================

function loadRecentCities() {

    try {

        const savedCities = localStorage.getItem("weatherRecentCities");

        recentCities = savedCities ? JSON.parse(savedCities) : [];

        if (!Array.isArray(recentCities)) {
            recentCities = [];
        }

    }

    catch (err) {

        recentCities = [];

    }

    displayRecentCities();

}

loadRecentCities();


// ========================================
// 11. MAIN WEATHER FUNCTION
// ========================================

async function getWeather() {

    const city = cityInput.value.trim();

    // Empty input validation
    if (city === "") {

        error.textContent = "Please enter a city name.";

        weatherInfo.style.display = "none";

        loading.textContent = "";

        return;

    }

    // Loading state
    loading.textContent = "Fetching weather information...";

    error.textContent = "";

    weatherInfo.style.display = "none";

    searchBtn.disabled = true;

    try {

        // STEP 1: GEOCODING API

        const geoURL =
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        const geoResponse = await fetch(geoURL);

        if (!geoResponse.ok) {

            throw new Error("Unable to find the requested city.");

        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {

            throw new Error("City not found. Please try another city.");

        }

        const location = geoData.results[0];

        const latitude = location.latitude;

        const longitude = location.longitude;


        // STEP 2: WEATHER API

        const weatherURL =
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,surface_pressure,visibility&daily=sunrise,sunset&timezone=auto&forecast_days=1`;

        const weatherResponse = await fetch(weatherURL);

        if (!weatherResponse.ok) {

            throw new Error("Unable to fetch weather information.");

        }

        const weatherData = await weatherResponse.json();


        // STEP 3: DISPLAY RESULTS

        displayWeather(location, weatherData);


        // STEP 4: SAVE SEARCH

        saveRecentCity(location.name);

    }

    catch (err) {

        error.textContent = err.message;

    }

    finally {

        loading.textContent = "";

        searchBtn.disabled = false;

    }

}


// ========================================
// 12. SEARCH BUTTON EVENT
// ========================================

searchBtn.addEventListener("click", getWeather);


// ========================================
// 13. ENTER KEY EVENT
// ========================================

cityInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {

        getWeather();

    }

});


// ========================================
// 14. CELSIUS / FAHRENHEIT TOGGLE
// ========================================

unitToggle.addEventListener("click", function() {

    if (!weatherInfo.style.display || weatherInfo.style.display === "none") {
        return;
    }

    isFahrenheit = !isFahrenheit;

    displayTemperature();

    unitToggle.textContent = isFahrenheit ? "Switch to °C" : "Switch to °F";

});

