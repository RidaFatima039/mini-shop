// In dev, Vite proxies `/api` to the Django server.
// In production, nginx should proxy `/api` to Django as well.
const API_BASE = "/api";

export async function fetchProducts() {
  const response = await fetch(`${API_BASE}/products/`);
  if (!response.ok) throw new Error("Failed to load products");
  return response.json();
}

export async function createOrder(payload) {
  const response = await fetch(`${API_BASE}/orders/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  if (!response.ok) throw new Error("Failed to create order");
  return response.json();
}
