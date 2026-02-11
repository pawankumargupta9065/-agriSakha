const API_BASE = "http://localhost:5000/api/qa";

// 🟢 Text Question
export const askTextQuestion = async (payload) => {
  const res = await fetch(`${API_BASE}/ask`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return res.json();
};

// 🟢 Image Question
export const askImageQuestion = async (file) => {
  const formData = new FormData();
  formData.append("image", file);

  const res = await fetch(`${API_BASE}/ask-image`, {
    method: "POST",
    body: formData,
  });
  return res.json();
};

// 🟢 History
export const getHistory = async () => {
  const res = await fetch(`${API_BASE}/history`);
  return res.json();
};

