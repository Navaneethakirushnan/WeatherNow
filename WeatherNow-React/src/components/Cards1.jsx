import './Cards1.css';

function Cards1({ city, temperature, condition, humidity, wind }) {
  return (
    <div className="weather-card">
      <h2>{city}</h2>

      <div className="temperature">
        {temperature}°C
      </div>

      <p className="condition">{condition}</p>

      <div className="weather-details">
        <div className="detail">
          <span className="detail-icon">💧</span>
          <p>Humidity</p>
          <h3>{humidity}%</h3>
        </div>

        <div className="detail">
          <span className="detail-icon">💨</span>
          <p>Wind Speed</p>
          <h3>{wind} km/h</h3>
        </div>
      </div>
    </div>
  );
}

export default Cards1;