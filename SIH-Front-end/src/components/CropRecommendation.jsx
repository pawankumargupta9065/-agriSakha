/* eslint-disable no-unused-vars */
import React, { useState } from "react";

export default function CropRecommendation() {
  const [formData, setFormData] = useState({
    N: 90,
    P: 42,
    K: 43,
    temperature: 20.5,
    humidity: 82.1,
    ph: 6.1,
    rainfall: 202.3,
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const cropIcons = {
    Rice: "🌾",
    Maize: "🌽",
    Jute: "🌿",
    Cotton: "☁️",
    Coconut: "🥥",
    Papaya: "🥭",
    Orange: "🍊",
    Apple: "🍎",
    Muskmelon: "🍈",
    Watermelon: "🍉",
    Grapes: "🍇",
    Mango: "🥭",
    Banana: "🍌",
    Pomegranate: "🍅",
    Lentil: "🥣",
    Blackgram: "⚫",
    Mungbean: "🟢",
    Mothbeans: "🟤",
    Pigeonpeas: "🟤",
    Kidneybeans: "🔴",
    Chickpea: "🟡",
    Coffee: "☕",
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: parseFloat(value) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("http://127.0.0.1:3000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setResult({
        crop: data.predicted_crop,
        message: data.recommendation_message,
      });
    } catch (err) {
      setError(
        "Could not connect to the prediction service. Please ensure the backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  const sliders = [
    { id: "N", label: "Nitrogen (N)", min: 0, max: 140, step: 1 },
    { id: "P", label: "Phosphorous (P)", min: 5, max: 145, step: 1 },
    { id: "K", label: "Potassium (K)", min: 5, max: 205, step: 1 },
    { id: "temperature", label: "Temperature (°C)", min: 8, max: 44, step: 0.1 },
    { id: "humidity", label: "Humidity (%)", min: 14, max: 100, step: 0.1 },
    { id: "ph", label: "pH Level", min: 3.5, max: 10, step: 0.1 },
    { id: "rainfall", label: "Rainfall (mm)", min: 20, max: 300, step: 0.1 },
  ];

  return (
    <div
      className="bg-gray-100 flex items-center justify-center min-h-screen p-4"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1597982854233-0c4c478d35de?q=80&w=2070&auto=format&fit=crop')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="w-full max-w-4xl mx-auto">
        <div className="form-container rounded-2xl shadow-xl p-6 md:p-10 bg-white/80 backdrop-blur-md border border-white/20">
          <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-2">
            Crop Recommendation Engine
          </h1>
          <p className="text-center text-gray-700 mb-8">
            Adjust the sliders to match the environmental conditions for the best
            crop recommendation.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              {sliders.map(({ id, label, min, max, step }) => (
                <div key={id} className="space-y-2">
                  <label className="flex items-center text-sm font-medium text-gray-700">
                    {label}: <span className="ml-2 font-semibold">{formData[id]}</span>
                  </label>
                  <input
                    type="range"
                    id={id}
                    name={id}
                    min={min}
                    max={max}
                    step={step}
                    value={formData[id]}
                    onChange={handleChange}
                    className="w-full"
                  />
                </div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <button
                type="submit"
                className="inline-flex items-center justify-center w-full md:w-auto px-10 py-3 border border-transparent text-base font-medium rounded-lg shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-transform transform hover:scale-105 duration-200"
              >
                Recommend Crop
              </button>
            </div>
          </form>

          {loading && (
            <div className="mt-8 flex justify-center">
              <div className="loader border-4 border-gray-200 border-t-4 border-t-blue-600 rounded-full w-8 h-8 animate-spin"></div>
            </div>
          )}

          {result && (
            <div className="mt-8 result-card border border-blue-200 rounded-xl p-6 text-center bg-blue-50/80">
              <p className="text-lg text-gray-700 mb-2">
                The Recommended Crop is:
              </p>
              <div className="flex items-center justify-center">
                <span className="text-5xl mr-4">
                  {cropIcons[result.crop] || "🌱"}
                </span>
                <h2 className="text-4xl font-bold text-blue-800">
                  {result.crop}
                </h2>
              </div>
              <p className="text-md text-gray-600 mt-3">{result.message}</p>
            </div>
          )}

          {error && (
            <div className="mt-8 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
              <strong className="font-bold">Error!</strong> {error}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
