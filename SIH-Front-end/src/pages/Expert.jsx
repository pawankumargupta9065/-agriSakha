import React, { useEffect, useState } from "react";
import api from "../api/axios"; // <-- apni axios instance import karo

export default function Expert() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [results, setResults] = useState([]);
  const [radius, setRadius] = useState(2000);

  // fetch doctors from backend
  async function fetchDoctors(lat, lon, radiusMeters = 2000) {
    const res = await api.get("/doctors", {
      params: { lat, lon, radius: radiusMeters },
    });
    return res.data;
  }

  // distance util
  function distanceBetween(lat1, lon1, lat2, lon2) {
    const R = 6371e3;
    const toRad = (d) => (d * Math.PI) / 180;
    const φ1 = toRad(lat1);
    const φ2 = toRad(lat2);
    const Δφ = toRad(lat2 - lat1);
    const Δλ = toRad(lon2 - lon1);
    const a =
      Math.sin(Δφ / 2) ** 2 +
      Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  // search handler
  async function handleSearch(e) {
    e && e.preventDefault();
    setError("");
    setResults([]);
    if (!query) return setError("Please enter a location");

    setLoading(true);
    try {
      // geocode location using backend
      const geoRes = await api.get("/geocode", {
        params: { q: query },
      });
      if (!geoRes.data || geoRes.data.length === 0)
        throw new Error("Location not found");

      const lat = parseFloat(geoRes.data[0].lat);
      const lon = parseFloat(geoRes.data[0].lon);

      const items = await fetchDoctors(lat, lon, radius);
      const withDist = items
        .map((it) => ({
          ...it,
          distance: it.lat
            ? distanceBetween(lat, lon, it.lat, it.lon)
            : Infinity,
        }))
        .sort((a, b) => a.distance - b.distance);

      setResults(withDist);
    } catch (err) {
      console.error(err);
      setError(err.message || String(err));
    } finally {
      setLoading(false);
    }
  }

  // use browser location
  async function useMyLocation() {
    setError("");
    setResults([]);
    if (!navigator.geolocation) return setError("Geolocation not supported");

    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const lat = pos.coords.latitude;
          const lon = pos.coords.longitude;
          const items = await fetchDoctors(lat, lon, radius);
          const withDist = items
            .map((it) => ({
              ...it,
              distance: it.lat
                ? distanceBetween(lat, lon, it.lat, it.lon)
                : Infinity,
            }))
            .sort((a, b) => a.distance - b.distance);
          setResults(withDist);
        } catch (err) {
          console.error(err);
          setError(err.message || String(err));
        } finally {
          setLoading(false);
        }
      },
      (err) => {
        setLoading(false);
        setError(err.message || "Failed to get location");
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6 flex items-start justify-center">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-md p-6">
        <header className="mb-4">
          <h1 className="text-2xl font-semibold">Doctor Finder (Expert Page)</h1>
          <p className="text-sm text-gray-500 mt-1">
            Enter a location — view nearby doctors with photos & ratings.
          </p>
        </header>

        {/* Search form */}
        <form className="flex gap-2 mb-4" onSubmit={handleSearch}>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type location (city, area, address)..."
            className="flex-1 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />
          <select
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
            className="border rounded-lg px-3 py-2"
          >
            <option value={500}>500m</option>
            <option value={1000}>1 km</option>
            <option value={2000}>2 km</option>
            <option value={5000}>5 km</option>
          </select>
          <button
            type="submit"
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
            disabled={loading}
          >
            Search
          </button>
          <button
            type="button"
            onClick={useMyLocation}
            className="ml-2 border px-3 py-2 rounded-lg"
            disabled={loading}
          >
            Use my location
          </button>
        </form>

        {/* State messages */}
        {error && <div className="text-red-600 mb-4">{error}</div>}
        {loading && (
          <div className="text-gray-600 mb-4">Searching — please wait...</div>
        )}

        {/* Results */}
        <section>
          <h2 className="text-lg font-medium mb-2">Results ({results.length})</h2>
          {results.length === 0 && !loading && (
            <div className="text-sm text-gray-500">
              No doctors found. Try a wider radius.
            </div>
          )}

          <ul className="grid grid-cols-1 gap-4 mt-3">
            {results.map((r) => (
              <DoctorCard key={r.id} doctor={r} />
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

// --- Doctor Card Component ---
function DoctorCard({ doctor }) {
  const [avgRating, setAvgRating] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [myRating, setMyRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchRatings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function fetchRatings() {
    try {
      const res = await api.get(`/reviews/${encodeURIComponent(doctor.id)}`);
      setReviews(res.data.reviews || []);
      setAvgRating(res.data.avg || null);
    } catch (err) {
      console.error(err);
    }
  }

  function avatarUrl() {
    if (doctor.image) return doctor.image;
    const safeName = encodeURIComponent((doctor.name || "Doctor").slice(0, 40));
    return `https://ui-avatars.com/api/?name=${safeName}&background=ecdff9&rounded=true&size=128`;
  }

  async function submitRating() {
    if (myRating < 1) return alert("Please choose a rating (1-5)");
    setSubmitting(true);
    try {
      const payload = {
        doctorId: doctor.id,
        doctorName: doctor.name,
        rating: myRating,
        comment: comment || "",
      };
      await api.post("/reviews", payload);
      setMyRating(0);
      setComment("");
      await fetchRatings();
      alert("Thanks — your rating was saved.");
    } catch (err) {
      console.error(err);
      alert("Could not save rating: " + (err.message || String(err)));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <li className="border rounded-2xl p-4 shadow-sm bg-white flex flex-col md:flex-row gap-4">
      <div className="w-28 flex-shrink-0">
        <img
          src={avatarUrl()}
          alt="doctor"
          className="w-28 h-28 rounded-xl object-cover"
        />
      </div>

      <div className="flex-1">
        <div className="flex justify-between items-start">
          <div>
            <div className="font-semibold text-gray-800">{doctor.name}</div>
            {doctor.address && (
              <div className="text-sm text-gray-500">{doctor.address}</div>
            )}
            {doctor.phone && (
              <a
                className="block text-sm text-indigo-600 mt-1"
                href={`tel:${doctor.phone}`}
              >
                {doctor.phone}
              </a>
            )}
          </div>

          <div className="text-right">
            <div className="text-sm text-gray-600">
              {isFinite(doctor.distance)
                ? `${Math.round(doctor.distance)} m`
                : "--"}
            </div>
            <div className="mt-2">
              <div className="text-sm">Avg rating:</div>
              <div className="text-lg font-semibold">
                {avgRating ? avgRating.toFixed(1) + " / 5" : "—"}
              </div>
            </div>
          </div>
        </div>

        {/* Rating UI */}
        <div className="mt-3 border-t pt-3">
          <div className="text-sm font-medium mb-2">Leave a rating</div>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                onClick={() => setMyRating(n)}
                className={`px-2 py-1 rounded-md ${
                  myRating >= n ? "bg-yellow-400" : "bg-gray-200"
                }`}
              >
                ★
              </button>
            ))}
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Optional comment"
              className="flex-1 border rounded-md px-2 py-1 text-sm"
              rows={2}
            />
            <button
              onClick={submitRating}
              disabled={submitting}
              className="ml-2 bg-indigo-600 text-white px-3 py-2 rounded-md"
            >
              Save
            </button>
          </div>

          {/* Reviews */}
          <div className="mt-3">
            <div className="text-sm font-medium">Recent reviews</div>
            <ul className="mt-2 space-y-2 max-h-40 overflow-auto">
              {reviews.length === 0 && (
                <li className="text-sm text-gray-400">No reviews yet</li>
              )}
              {reviews.map((r) => (
                <li
                  key={r._id}
                  className="text-sm border rounded-md p-2 bg-gray-50"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="font-semibold">{r.rating}★</span>
                      {r.comment && (
                        <span className="ml-2 text-gray-700">{r.comment}</span>
                      )}
                    </div>
                    <div className="text-xs text-gray-400">
                      {new Date(r.createdAt).toLocaleString()}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </li>
  );
}
