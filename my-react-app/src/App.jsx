import { useState } from "react";
import WeatherCard from "./components/WeatherCard";
import "./App.css";

const WEATHER_API =
  "https://api.open-meteo.com/v1/forecast?current_weather=true";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [bgClass, setBgClass] = useState("bg-default");
  const [unit, setUnit] = useState("c"); // celsius by default

  const getWeather = async () => {
    if (!city.trim()) return;

    try {
      setLoading(true);
      setError("");
      setWeather(null);

      // Step 1: Geocoding
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}`,
      );
      const geoData = await geoRes.json();
      if (!geoData.results || geoData.results.length === 0)
        throw new Error("City not found");

      const { latitude, longitude, name } = geoData.results[0];

      // Step 2: Fetch current weather only
      const weatherRes = await fetch(
        `${WEATHER_API}&latitude=${latitude}&longitude=${longitude}`,
      );
      const weatherData = await weatherRes.json();
      if (!weatherData.current_weather) throw new Error("Weather not found");

      setWeather({ ...weatherData.current_weather, city: name });

      // Dynamic background
      if (weatherData.current_weather.is_day) setBgClass("bg-day");
      else setBgClass("bg-night");
    } catch (err) {
      setError(err.message + " ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`app ${bgClass}`}>
      <div className="weather-container">
        <h1>🌍 PRO Worldwide Weather</h1>

        <input
          type="text"
          placeholder="Enter a city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && getWeather()}
        />

        <button onClick={getWeather}>Get Weather</button>

        {/* Temperature toggle */}
        {weather && (
          <div style={{ marginTop: "10px" }}>
            <button onClick={() => setUnit("c")} style={{ marginRight: "5px" }}>
              °C
            </button>
            <button onClick={() => setUnit("f")}>°F</button>
          </div>
        )}

        {loading && <p className="loading">Loading...</p>}
        {error && <p className="error">{error}</p>}
        {weather && <WeatherCard data={weather} unit={unit} />}
      </div>
    </div>
  );
}

export default App;
