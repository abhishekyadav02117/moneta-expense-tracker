const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "http://localhost:5006/expenses").replace(/\/$/, "");

async function request(path = "", options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: { ...(options.body ? { "Content-Type": "application/json" } : {}), ...options.headers }
    });
  } catch {
    throw new Error("Unable to reach the API. Check that your backend is running and CORS is enabled.");
  }

  const text = await response.text();
  let payload = null;
  if (text) {
    try { payload = JSON.parse(text); }
    catch { payload = { message: text }; }
  }

  if (!response.ok) {
    throw new Error(payload?.message || payload?.error || `Request failed (${response.status})`);
  }
  return payload;
}

function unwrap(payload) {
  if (payload == null) return payload;
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload.data)) return payload.data;
  if (payload.data !== undefined) return payload.data;
  return payload;
}

export const expenseApi = {
  async getAll() {
    const result = unwrap(await request());
    if (Array.isArray(result)) return result;
    if (Array.isArray(result?.expenses)) return result.expenses;
    return [];
  },
  async getById(id) {
    return unwrap(await request(`/${encodeURIComponent(id)}`));
  },
  async create(expense) {
    return unwrap(await request("", {
      method: "POST",
      body: JSON.stringify({ ...expense, amount: Number(expense.amount) })
    }));
  },
  async update(id, updates) {
    const body = { ...updates };
    if (body.amount !== undefined) body.amount = Number(body.amount);
    return unwrap(await request(`/${encodeURIComponent(id)}`, {
      method: "PATCH", body: JSON.stringify(body)
    }));
  },
  async remove(id) {
    return unwrap(await request(`/${encodeURIComponent(id)}`, { method: "DELETE" }));
  }
};