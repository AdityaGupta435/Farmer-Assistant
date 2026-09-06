import "./WeatherCard.css";
const WeatherCard = ({
  weather,
  weatherLoading,
  weatherError,
  selectedFarm,
}) => {
  return (
    <section className="weather-section">
      <div className="section-title">
        <h2>🌤️ आज का मौसम</h2>

        <p>
          {selectedFarm
            ? `${selectedFarm.farmName} के खेत का मौसम`
            : "खेत का मौसम"}
        </p>
      </div>

      {weatherLoading ? (
        <div className="weather-card">
          <div className="weather-loading">
            🌤️ मौसम की जानकारी लोड हो रही है...
          </div>
        </div>
      ) : weatherError ? (
        <div className="weather-card weather-error">
          <div className="weather-icon">⚠️</div>

          <div>
            <strong>मौसम की जानकारी उपलब्ध नहीं है</strong>

            <p>{weatherError}</p>
          </div>
        </div>
      ) : weather ? (
        <div className="weather-card">
          <div className="weather-main">
            <div className="weather-icon">🌤️</div>

            <div>
              <span className="weather-label">तापमान</span>

              <strong className="weather-temperature">
                {weather.weather.temperature}°C
              </strong>
            </div>
          </div>

          <div className="weather-details">
            <div>
              <span>💧</span>
              <small>Humidity</small>
              <strong>{weather.weather.humidity}%</strong>
            </div>

            <div>
              <span>🌧️</span>
              <small>Rain</small>
              <strong>{weather.weather.rain} mm</strong>
            </div>

            <div>
              <span>💨</span>
              <small>Wind</small>
              <strong>{weather.weather.windSpeed} km/h</strong>
            </div>
          </div>

          <div className="weather-footer">
            <span>
              📍 {weather.location.latitude}, {weather.location.longitude}
            </span>

            <span>{weather.offline ? "📴 Offline" : "🟢 Live"}</span>
          </div>
        </div>
      ) : null}
    </section>
  );
};

export default WeatherCard;
