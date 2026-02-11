import API from "../api";

// Register new user
export const register = async (formData) => {
  const { data } = await API.post("/auth/register", formData);
  if (data.token) localStorage.setItem("token", data.token);
  return data;
};

// Login user
export const login = async (formData) => {
  const { data } = await API.post("/auth/login", formData);
  if (data.token) localStorage.setItem("token", data.token);
  return data;
};

// Get current user
export const getMe = async () => {
  const { data } = await API.get("/auth/me");
  return data;
};

// Logout
export const logout = () => {
  localStorage.removeItem("token");
};
