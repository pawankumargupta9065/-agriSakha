// src/pages/Setting.jsx
import { useState } from "react";

export default function Setting() {
  const [profile, setProfile] = useState({
    name: "John Doe",
    email: "johndoe@example.com",
  });
  const [editing, setEditing] = useState(false);

  const [location, setLocation] = useState("New Delhi, India");
  const [sound, setSound] = useState(true);
  const [push, setPush] = useState(true);
  const [language, setLanguage] = useState("Hindi");

  // Logout function
  const handleLogout = () => {
    alert("You have been logged out!");
    // here you can clear auth tokens, localStorage, navigate to login page, etc.
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-8">
      <h1 className="text-2xl font-bold text-green-700 flex items-center gap-2">
        <span className="text-3xl">⚙️</span> Setting
      </h1>

      <div className="mt-6 w-full max-w-xl space-y-4">
        {/* Profile Information */}
        <div className="bg-white shadow rounded-xl p-4">
          <div className="flex justify-between items-center">
            <span className="flex items-center gap-2 text-lg font-medium">
              👤 Profile Information
            </span>
            <button
              onClick={() => setEditing(!editing)}
              className="px-4 py-1 bg-green-100 text-green-700 font-semibold rounded-full hover:bg-green-200"
            >
              {editing ? "Save" : "Edit"}
            </button>
          </div>

          {editing ? (
            <div className="mt-3 space-y-3">
              <input
                type="text"
                value={profile.name}
                onChange={(e) =>
                  setProfile({ ...profile, name: e.target.value })
                }
                className="w-full border rounded-lg px-3 py-2"
              />
              <input
                type="email"
                value={profile.email}
                onChange={(e) =>
                  setProfile({ ...profile, email: e.target.value })
                }
                className="w-full border rounded-lg px-3 py-2"
              />
            </div>
          ) : (
            <div className="mt-3">
              <p className="text-gray-700">Name: {profile.name}</p>
              <p className="text-gray-700">Email: {profile.email}</p>
            </div>
          )}
        </div>

        {/* Location */}
        <div className="bg-white shadow rounded-xl p-4">
          <div className="flex justify-between items-center">
            <span className="flex items-center gap-2 text-lg font-medium">
              📍 Location
            </span>
          </div>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="mt-3 w-full border rounded-lg px-3 py-2"
          />
        </div>

        {/* Sound notifications */}
        <div className="flex justify-between items-center bg-white shadow rounded-xl p-4">
          <span className="flex items-center gap-2 text-lg font-medium">
            🔊 Sound notifications
          </span>
          <label className="inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="sr-only"
              checked={sound}
              onChange={() => setSound(!sound)}
            />
            <div
              className={`w-12 h-6 rounded-full ${
                sound ? "bg-green-500" : "bg-gray-300"
              } relative transition`}
            >
              <div
                className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow transition ${
                  sound ? "translate-x-6" : ""
                }`}
              />
            </div>
          </label>
        </div>

        {/* Push Notifications */}
        <div className="flex justify-between items-center bg-white shadow rounded-xl p-4">
          <span className="flex items-center gap-2 text-lg font-medium">
            🔔 Push Notifications
          </span>
          <label className="inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="sr-only"
              checked={push}
              onChange={() => setPush(!push)}
            />
            <div
              className={`w-12 h-6 rounded-full ${
                push ? "bg-green-500" : "bg-gray-300"
              } relative transition`}
            >
              <div
                className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow transition ${
                  push ? "translate-x-6" : ""
                }`}
              />
            </div>
          </label>
        </div>

        {/* Language */}
        <div className="flex justify-between items-center bg-white shadow rounded-xl p-4">
          <span className="flex items-center gap-2 text-lg font-medium">
            🌐 Language: {language}
          </span>
          <button
            onClick={() =>
              setLanguage(language === "Hindi" ? "English" : "Hindi")
            }
            className="px-4 py-1 bg-green-100 text-green-700 font-semibold rounded-full hover:bg-green-200"
          >
            Change
          </button>
        </div>

        {/* Logout */}
        <div className="bg-white shadow rounded-xl p-4 flex justify-center">
          <button
            onClick={handleLogout}
            className="px-6 py-2 bg-red-500 text-white font-semibold rounded-xl hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
