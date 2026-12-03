import { useState, useEffect } from 'react';
import './App.css';

import Search from './components/Search';
import Cards1 from './components/Cards1';

function App() {
  const [city, setCity] = useState('Chennai');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchWeather() {
      setLoading(true);
      setError('');
      setWeather(null);

      try {
        // Step 1: Find the city's coordinates
        const geoResponse = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
        );

        if (!geoResponse.ok) {
          throw new Error('Unable to find city.');
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
          throw new Error('City not found. Try another city.');
        }

        const { latitude, longitude, name } = geoData.results[0];

        // Step 2: Fetch current weather
        const weatherResponse = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto`
        );

        if (!weatherResponse.ok) {
          throw new Error('Unable to fetch weather information.');
        }

        const weatherData = await weatherResponse.json();
        const current = weatherData.current;

        // Step 3: Convert weather codes into descriptions
        const weatherConditions = {
          0: 'Clear Sky',
          1: 'Mainly Clear',
          2: 'Partly Cloudy',
          3: 'Overcast',
          45: 'Fog',
          48: 'Depositing Rime Fog',
          51: 'Light Drizzle',
          53: 'Moderate Drizzle',
          55: 'Dense Drizzle',
          61: 'Slight Rain',
          63: 'Moderate Rain',
          65: 'Heavy Rain',
          71: 'Slight Snow',
          73: 'Moderate Snow',
          75: 'Heavy Snow',
          80: 'Rain Showers',
          81: 'Moderate Rain Showers',
          82: 'Heavy Rain Showers',
          95: 'Thunderstorm',
        };

        // Step 4: Store weather data
        setWeather({
          city: name,
          temperature: current.temperature_2m,
          humidity: current.relative_humidity_2m,
          wind: current.wind_speed_10m,
          condition:
            weatherConditions[current.weather_code] || 'Unknown',
        });
      } catch (err) {
        setError(err.message || 'Something went wrong.');
      } finally {
        setLoading(false);
      }
    }

    fetchWeather();
  }, [city]);

  return (
    <main className="app">
      <header className="app-header">
        <h1>WeatherNow</h1>
        <p>Your personal weather application</p>
      </header>

      <Search setCity={setCity} />

      {loading && (
        <p className="loading-message">Loading weather...</p>
      )}

      {error && (
        <p className="error-message">{error}</p>
      )}

      {weather && !loading && !error && (
        <Cards1
          city={weather.city}
          temperature={weather.temperature}
          condition={weather.condition}
          humidity={weather.humidity}
          wind={weather.wind}
        />
      )}
    </main>
  );
}

export default App;
