const API_BASE = import.meta.env.VITE_API_URL || "";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.detail || `API error: ${response.status}`);
  }

  if (response.status === 204) return null;
  return response.json();
}

export const api = {
  getHealth: () => request("/api/health"),
  getContacts: (search = "") => {
    const query = search ? `?search=${encodeURIComponent(search)}` : "";
    return request(`/api/contacts${query}`);
  },
  createContact: (data) =>
    request("/api/contacts", { method: "POST", body: JSON.stringify(data) }),
  updateContact: (id, data) =>
    request(`/api/contacts/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteContact: (id) => request(`/api/contacts/${id}`, { method: "DELETE" }),
};
