
import './WeeklyForecast.css';

function WeeklyForecast({ daily, unit }) {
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

  if (!daily || daily.length === 0) {
    return null;
  }

  return (
    <section className="weekly-section" id="weekly-forecast">
      <div className="section-heading">
        <div>
          <p className="section-subtitle">7-DAY OUTLOOK</p>
          <h2>Weekly Forecast</h2>
        </div>
      </div>

      <div className="weekly-container">
        {daily.map((item, index) => (
          <div className="weekly-card" key={item.date}>
            <p className="weekly-day">
              {index === 0
                ? 'Today'
                : new Date(`${item.date}T12:00:00`).toLocaleDateString(
                    'en-IN',
                    { weekday: 'short' }
                  )}
            </p>

            <span className="weekly-icon">
              {getWeatherIcon(item.code)}
            </span>

            <div className="weekly-temperatures">
              <strong>{convertTemp(item.maxTemp)}°</strong>
              <span>{convertTemp(item.minTemp)}°</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WeeklyForecast;
