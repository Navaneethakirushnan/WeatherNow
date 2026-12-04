
import './HourlyForecast.css';

function HourlyForecast({ hourly, unit }) {
  const convertTemp = (temp) => {
    if (unit === 'F') {
      return Math.round((temp * 9) / 5 + 32);
    }

    return Math.round(temp);
  };

  const getWeatherIcon = (code) => {
    if (code === 0) return '☀️';
    if (code <= 2) return '🌤️';
    if (code === 3) return '☁️';
    if (code <= 48) return '🌫️';
    if (code <= 67) return '🌧️';
    if (code <= 77) return '❄️';
    if (code <= 82) return '🌦️';
    return '⛈️';
  };

  if (!hourly || hourly.length === 0) {
    return null;
  }

  return (
    <section className="hourly-section" id="forecast">
      <div className="section-heading">
        <div>
          <p className="section-subtitle">NEXT 24 HOURS</p>
          <h2>Hourly Forecast</h2>
        </div>
      </div>

      <div className="hourly-container">
        {hourly.map((item, index) => (
          <div className="hourly-card" key={item.time}>
            <p>
              {index === 0
                ? 'Now'
                : new Date(item.time).toLocaleTimeString('en-IN', {
                    hour: 'numeric',
                    hour12: true
                  })}
            </p>

            <span className="hourly-icon">
              {getWeatherIcon(item.code)}
            </span>

            <h3>{convertTemp(item.temperature)}°</h3>

            <span className="rain-chance">
              💧 {item.rain}%
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HourlyForecast;
