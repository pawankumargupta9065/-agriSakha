import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-green-700 mb-4">Dashboard</h1>

      {user ? (
        <div className="bg-white shadow-md rounded-lg p-6 max-w-md">
          <p className="text-lg">
            👋 Welcome, <span className="font-semibold">{user.name}</span>!
          </p>
          <p className="text-gray-600 mt-2">Email: {user.email}</p>

          <button
            onClick={logout}
            className="mt-6 w-full bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      ) : (
        <p className="text-gray-600">Loading user info...</p>
      )}
    </div>
  );
}
