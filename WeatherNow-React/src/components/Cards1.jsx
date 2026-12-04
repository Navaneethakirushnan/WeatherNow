
import './Cards1.css';
import HourlyForecast from './HourlyForecast';
import WeeklyForecast from './WeeklyForecast';

function Cards1({
  city,
  country,
  temperature,
  feelsLike,
  condition,
  humidity,
  wind,
  pressure,
  cloudCover,
  sunrise,
  sunset,
  uvIndex,
  maxTemp,
  minTemp,
  isDay,
  hourly,
  daily,
  unit,
  setUnit
}) {
  const formatTime = (time) => {
    return new Date(time).toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const convertTemp = (temp) => {
    if (unit === 'F') {
      return Math.round((temp * 9) / 5 + 32);
    }

    return Math.round(temp);
  };

  const weatherIcons = {
    'Clear Sky': '☀️',
    'Mainly Clear': '🌤️',
    'Partly Cloudy': '⛅',
    'Overcast': '☁️',
    'Fog': '🌫️',
    'Depositing Rime Fog': '🌫️',
    'Light Drizzle': '🌦️',
    'Moderate Drizzle': '🌧️',
    'Dense Drizzle': '🌧️',
    'Slight Rain': '🌦️',
    'Moderate Rain': '🌧️',
    'Heavy Rain': '🌧️',
    'Slight Snow': '🌨️',
    'Moderate Snow': '❄️',
    'Heavy Snow': '❄️',
    'Rain Showers': '🌦️',
    'Moderate Rain Showers': '🌧️',
    'Heavy Rain Showers': '🌧️',
    'Thunderstorm': '⛈️',
    'Thunderstorm with Hail': '⛈️',
    'Heavy Thunderstorm': '⛈️'
  };

  const details = [
    { icon: '💧', label: 'Humidity', value: `${humidity}%` },
    { icon: '💨', label: 'Wind Speed', value: `${wind} km/h` },
    { icon: '🌡️', label: 'Pressure', value: `${pressure} hPa` },
    { icon: '☁️', label: 'Cloud Cover', value: `${cloudCover}%` },
    { icon: '🌞', label: 'UV Index', value: uvIndex },
    {
      icon: '🌡️',
      label: 'Feels Like',
      value: `${convertTemp(feelsLike)}°${unit}`
    }
  ];

  return (
    <div className="weather-dashboard">

      <section className="current-weather-card">

        <div className="unit-toggle">
          <button
            className={unit === 'C' ? 'selected' : ''}
            onClick={() => setUnit('C')}
          >
            °C
          </button>

          <button
            className={unit === 'F' ? 'selected' : ''}
            onClick={() => setUnit('F')}
          >
            °F
          </button>
        </div>

        <div className="weather-card-top">
          <div>
            <p className="weather-label">CURRENT WEATHER</p>
            <h2>{city}, {country}</h2>
            <p className="weather-date">
              {new Date().toLocaleDateString('en-IN', {
                weekday: 'long',
                day: 'numeric',
                month: 'long'
              })}
            </p>
          </div>

          <span className="weather-status">
            <span></span> Live
          </span>
        </div>

        <div className="weather-main">
          <div>
            <h1>{convertTemp(temperature)}°</h1>
            <p>{condition}</p>
            <span className="feels-like">
              Feels like {convertTemp(feelsLike)}°{unit}
            </span>
          </div>

          <div className="weather-illustration">
            {weatherIcons[condition] || (isDay ? '🌤️' : '🌙')}
          </div>
        </div>

        <div className="temperature-range">
          <span>↑ {convertTemp(maxTemp)}° High</span>
          <span>↓ {convertTemp(minTemp)}° Low</span>
        </div>

      </section>

      <section className="details-section" id="details">
        <div className="section-heading">
          <div>
            <p className="section-subtitle">WEATHER CONDITIONS</p>
            <h2>Today's Highlights</h2>
          </div>
        </div>

        <div className="weather-details-grid">
          {details.map((item) => (
            <div className="detail-card" key={item.label}>
              <div className="detail-card-heading">
                <span>{item.icon}</span>
                <p>{item.label}</p>
              </div>

              <h3>{item.value}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="sun-section">
        <div className="sun-card">
          <span>🌅</span>
          <div>
            <p>Sunrise</p>
            <h3>{formatTime(sunrise)}</h3>
          </div>
        </div>

        <div className="sun-card">
          <span>🌇</span>
          <div>
            <p>Sunset</p>
            <h3>{formatTime(sunset)}</h3>
          </div>
        </div>
      </section>

      <HourlyForecast hourly={hourly} unit={unit} />
      <WeeklyForecast daily={daily} unit={unit} />

    </div>
  );
}

export default Cards1;
