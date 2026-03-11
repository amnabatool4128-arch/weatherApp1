function WeatherCard({ data, unit }) {
  const temp =
    unit === "c" ? data.temperature : (data.temperature * 9) / 5 + 32;

  // Simple emoji mapping for weather
  const weatherIcons = {
    0: "☀️",
    1: "🌤️",
    2: "⛅",
    3: "☁️",
    45: "🌫️",
    48: "🌫️",
    51: "🌦️",
    53: "🌦️",
    55: "🌧️",
    61: "🌧️",
    63: "🌧️",
    65: "🌧️",
    80: "🌦️",
    81: "🌦️",
    82: "🌧️",
  };

  const icon = weatherIcons[data.weathercode] || "❓";

  return (
    <div className="weather-result">
      <h2>{data.city}</h2>
      <p style={{ fontSize: "50px" }}>{icon}</p>
      <p className="temp">
        {temp.toFixed(1)}°{unit.toUpperCase()}
      </p>
      <div className="meta">
        <p>Wind: {data.windspeed} km/h</p>
        <p>Time: {data.time}</p>
      </div>
    </div>
  );
}

export default WeatherCard;
