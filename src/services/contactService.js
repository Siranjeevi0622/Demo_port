import { API_BASE } from "../utils/constants";

export async function sendContactMessage({ name, email, message }) {
  const res = await fetch(`${API_BASE}/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, message }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || "Failed to send message. Please try again.");
  }

  return res.json();
}
