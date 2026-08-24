import "./InfoBox.css";

export default function InfoBox({ info }) {
  return (
    <div className="panel">
      <div className="weather-card" id="weatherCard">
        <div className="city" id="cityName">
          {info.city} | {info.country}
        </div>
        <div className="date" id="dateText">
          Sunrise: {new Date(info.sunrise * 1000).toLocaleTimeString()} |
          Sunset: {new Date(info.sunset * 1000).toLocaleTimeString()}
        </div>
        <div className="weather-icon" id="weatherIcon">
          <img
            src={`https://openweathermap.org/img/wn/${info.icon}@2x.png`}
            alt={info.description}
          />
        </div>
        <div className="temp" id="temp">
          {info.temp}
        </div>
        <div className="condition" id="condition">
          {info.description}
        </div>
        <div className="details">
          <div>
            <span className="label">Humidity</span>
            <span className="value" id="humidity">
              {info.humidity}
            </span>
          </div>
          <div>
            <span className="label">Pressure</span>
            <span className="value" id="pressure">
              {info.pressure}
            </span>
          </div>
          <div>
            <span className="label">Feels like</span>
            <span className="value" id="feelsLike">
              {info.feelsLike}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
