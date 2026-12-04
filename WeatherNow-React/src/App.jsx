
import { useState, useEffect } from 'react';
import './App.css';

import Search from './components/Search';
import Cards1 from './components/Cards1';

function App() {
  const [city, setCity] = useState('Chennai');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [unit, setUnit] = useState('C');

  // Favourite cities saved in LocalStorage
  const [favourites, setFavourites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('weatherFavorites')) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('weatherFavorites', JSON.stringify(favourites));
  }, [favourites]);

  function addFavourite(cityName) {
    const trimmedCity = cityName.trim();

    if (!trimmedCity) return;

    const alreadyExists = favourites.some(
      (item) => item.toLowerCase() === trimmedCity.toLowerCase()
    );

    if (!alreadyExists) {
      setFavourites((previous) => [...previous, trimmedCity]);
    }
  }

  function removeFavourite(cityName) {
    setFavourites((previous) =>
      previous.filter(
        (item) => item.toLowerCase() !== cityName.toLowerCase()
      )
    );
  }

  useEffect(() => {
    async function fetchWeather() {
      setLoading(true);
      setError('');
      setWeather(null);

      try {
        const geoResponse = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
        );

        if (!geoResponse.ok) {
          throw new Error('Unable to find city.');
        }

        const geoData = await geoResponse.json();

        if (!geoData.results?.length) {
          throw new Error('City not found. Try another city.');
        }

        const { latitude, longitude, name, country } =
          geoData.results[0];

        const weatherResponse = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,wind_direction_10m,surface_pressure,cloud_cover&hourly=temperature_2m,precipitation_probability,weather_code&daily=sunrise,sunset,uv_index_max,temperature_2m_max,temperature_2m_min,weather_code&timezone=auto&forecast_days=7`
        );

        if (!weatherResponse.ok) {
          throw new Error('Unable to fetch weather information.');
        }

        const data = await weatherResponse.json();

        const conditions = {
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
          96: 'Thunderstorm with Hail',
          99: 'Heavy Thunderstorm'
        };

        const currentHourIndex = data.hourly.time.findIndex(
          (time) => time >= data.current.time.slice(0, 13) + ':00'
        );

        const hourlyStart = currentHourIndex === -1 ? 0 : currentHourIndex;

        setWeather({
          city: name,
          country,
          temperature: data.current.temperature_2m,
          feelsLike: data.current.apparent_temperature,
          humidity: data.current.relative_humidity_2m,
          wind: data.current.wind_speed_10m,
          windDirection: data.current.wind_direction_10m,
          pressure: data.current.surface_pressure,
          precipitation: data.current.precipitation,
          cloudCover: data.current.cloud_cover,
          isDay: data.current.is_day,

          condition:
            conditions[data.current.weather_code] || 'Unknown',

          sunrise: data.daily.sunrise[0],
          sunset: data.daily.sunset[0],
          uvIndex: data.daily.uv_index_max[0],
          maxTemp: data.daily.temperature_2m_max[0],
          minTemp: data.daily.temperature_2m_min[0],

          hourly: data.hourly.time
            .slice(hourlyStart, hourlyStart + 24)
            .map((time, index) => {
              const actualIndex = hourlyStart + index;

              return {
                time,
                temperature: data.hourly.temperature_2m[actualIndex],
                rain: data.hourly.precipitation_probability[actualIndex],
                code: data.hourly.weather_code[actualIndex]
              };
            }),

          daily: data.daily.time.map((date, index) => ({
            date,
            maxTemp: data.daily.temperature_2m_max[index],
            minTemp: data.daily.temperature_2m_min[index],
            code: data.daily.weather_code[index]
          }))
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
    <main className="dashboard">

      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">☀</span>
          <h2>WeatherNow</h2>
        </div>

        <p className="sidebar-label">MENU</p>

        <nav className="sidebar-nav">
          <a className="nav-item active" href="#dashboard">
            <span>⌂</span> Dashboard
          </a>

          <a className="nav-item" href="#forecast">
            <span>◷</span> Forecast
          </a>

          <a className="nav-item" href="#details">
            <span>☷</span> Weather Details
          </a>
        </nav>

        <div className="sidebar-footer">
          <span>WEATHER INTELLIGENCE</span>
          <p>Your weather, simplified.</p>
        </div>
      </aside>

      <section className="main-content" id="dashboard">

        <header className="topbar">
          <div>
            <p className="topbar-subtitle">WEATHER OVERVIEW</p>
            <h1>Dashboard</h1>
          </div>

          <div className="topbar-right">
            <span className="live-indicator"></span>
            <span>Live Weather</span>
          </div>
        </header>

        <div className="search-section">
          <Search
            setCity={setCity}
            favourites={favourites}
            addFavourite={addFavourite}
            removeFavourite={removeFavourite}
          />
        </div>

        {loading && (
          <p className="status-message">
            Loading weather information...
          </p>
        )}

        {error && (
          <p className="error-message">{error}</p>
        )}

        {weather && !loading && !error && (
          <Cards1
            {...weather}
            unit={unit}
            setUnit={setUnit}
          />
        )}

      </section>
    </main>
  );
}

export default App;
