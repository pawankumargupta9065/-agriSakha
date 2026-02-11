// backend/routes/weather.js
import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();
const router = express.Router();

// ✅ Support: /api/weather?lat=28.61&lon=77.23&lang=en
// ✅ Support: /api/weather?city=Delhi&lang=en
router.get("/", async (req, res) => {
  try {
    const { lat, lon, city, lang = "en" } = req.query;
    const apiKey = process.env.WEATHER_API_KEY; // ✅ fixed

    let latitude, longitude, cityName;

    if (city) {
      // ✅ Get coordinates from city name
      const geoRes = await fetch(
        `http://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${apiKey}`
      );
      const geoData = await geoRes.json();

      if (!geoData.length) {
        return res.json({ error: "City not found" });
      }

      latitude = geoData[0].lat;
      longitude = geoData[0].lon;
      cityName = geoData[0].name;
    } else if (lat && lon) {
      // ✅ Reverse lookup for city name
      const geoRes = await fetch(
        `http://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${apiKey}`
      );
      const geoData = await geoRes.json();

      latitude = lat;
      longitude = lon;
      cityName = geoData[0]?.name || "Unknown Location";
    } else {
      return res.status(400).json({ error: "Provide either city or lat/lon" });
    }

    // 🌤️ Fetch weather data
    const weatherRes = await fetch(
      `https://api.openweathermap.org/data/2.5/onecall?lat=${latitude}&lon=${longitude}&units=metric&lang=${lang}&appid=${apiKey}`
    );
    const data = await weatherRes.json();

    if (!data || !data.current) {
      console.error("❌ Weather API raw response:", data);
      return res.status(500).json({ error: "Invalid weather data" });
    }

    // ✅ Cleaned response
    const cleaned = {
      city: cityName,
      condition: data.current.weather[0].description,
      temp: `${Math.round(data.current.temp)}°C`,
      feels_like: `${Math.round(data.current.feels_like)}°C`,
      humidity: `${data.current.humidity}%`,
      wind: `${data.current.wind_speed} km/h`,
      icon: `https://openweathermap.org/img/wn/${data.current.weather[0].icon}@4x.png`,
      min: `${Math.round(data.daily[0].temp.min)}°C`,
      max: `${Math.round(data.daily[0].temp.max)}°C`,
      rain: data.daily[0].pop ? `${Math.round(data.daily[0].pop * 100)}%` : "0%",
      updatedAt: new Date(),
    };

    res.json(cleaned);
  } catch (error) {
    console.error("Weather fetch error:", error.message);
    res.status(500).json({ error: "Failed to fetch weather" });
  }
});

export default router;
