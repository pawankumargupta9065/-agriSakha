/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";

export default function WeatherCard() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const API_URL = "http://localhost:3000/api/weather";

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Location not supported");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;

          const res = await fetch(
            `${API_URL}?lat=${latitude}&lon=${longitude}`
          );

          if (!res.ok) throw new Error("API failed");

          const data = await res.json();
          setWeather(data);
        } catch (err) {
          setError("Unable to fetch weather data");
        } finally {
          setLoading(false);
        }
      },
      () => {
        setError("Location permission denied");
        setLoading(false);
      }
    );
  }, []);

  return (
    <div className="bg-white p-4 rounded-xl shadow w-full max-w-sm">
      <h2 className="text-xl font-bold text-green-700 mb-2">
        🌦 Weather
      </h2>

      {loading && <p>Detecting location...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {weather && (
        <>
          <p>📍 {weather.location}</p>
          <p>🌡 {weather.temperature}°C</p>
          <p className="capitalize">🌤 {weather.weather}</p>
          <p>💧 Humidity: {weather.humidity}%</p>
        </>
      )}
    </div>
  );
}
