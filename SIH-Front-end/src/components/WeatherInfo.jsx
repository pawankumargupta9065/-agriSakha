import { useEffect, useState } from "react";

export default function WeatherCard() {
  const [form, setForm] = useState({
    state: "",
    district: "",
    season: "rabi",
    area: "",
    rainfall: ""
  });

  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  // 🌦 AUTO WEATHER FETCH
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;

          const res = await fetch(
            `http://localhost:5000/api/weather?lat=${latitude}&lon=${longitude}`
          );

          const data = await res.json();

          setForm((prev) => ({
            ...prev,
            rainfall: data.rainfall || ""
          }));
        } catch {
          setError("Weather fetch failed");
        }
      },
      () => setError("Location permission denied")
    );
  }, []);

  // Input handler
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Submit handler
  const handleSubmit = async () => {
    setError("");
    setResult(null);

    if (!form.state || !form.district || !form.area) {
      setError("Please fill all required fields");
      return;
    }

    const payload = {
      state: form.state.toLowerCase(),
      district: form.district.toLowerCase(),
      season: form.season.toLowerCase(),
      area: Number(form.area),
      rainfall: Number(form.rainfall)
    };

    console.log("Sending:", payload);

    try {
      const res = await fetch("http://localhost:5000/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      console.log("Response:", data);

      if (data.error) {
        setError(data.error);
        return;
      }

      setResult(data);
    } catch (err) {
      console.error(err);
      setError("Prediction failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-100">
      <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md">

        <h2 className="text-2xl font-bold text-green-700 mb-4">
          🌾 AI Crop Recommendation
        </h2>

        <input
          name="state"
          placeholder="State"
          value={form.state}
          onChange={handleChange}
          className="w-full mb-2 p-2 border rounded"
        />

        <input
          name="district"
          placeholder="District"
          value={form.district}
          onChange={handleChange}
          className="w-full mb-2 p-2 border rounded"
        />

        <select
          name="season"
          value={form.season}
          onChange={handleChange}
          className="w-full mb-2 p-2 border rounded"
        >
          <option value="rabi">Rabi</option>
          <option value="kharif">Kharif</option>
          <option value="zaid">Zaid</option>
        </select>

        <input
          name="area"
          placeholder="Area (hectare)"
          value={form.area}
          onChange={handleChange}
          className="w-full mb-2 p-2 border rounded"
        />

        <input
          value={form.rainfall}
          disabled
          className="w-full mb-3 p-2 border bg-gray-100 rounded"
        />

        <button
          type="button"
          onClick={handleSubmit}
          className="w-full bg-green-600 text-black p-2 rounded hover:bg-green-700"
        >
          Predict
        </button>

        {/* ERROR */}
        {error && (
          <p className="text-red-600 mt-3">{error}</p>
        )}

        {/* RESULT */}
        {result && (
          <div className="mt-4 p-3 border rounded bg-green-50">
            <p>🌱 Crop: <b>{result.crop}</b></p>
            <p>📦 Production: {result.production}</p>
            <p>🌾 Yield: {result.yield}</p>
            <p>💧 Irrigation: {result.irrigation}</p>
            <p>🧪 Fertilizer: {result.fertilizer}</p>
          </div>
        )}
      </div>
    </div>
  );
}
