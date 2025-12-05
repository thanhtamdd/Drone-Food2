const API_URL = "http://localhost:3000"; // đổi port nếu backend khác

// ===== AUTH =====
export async function login(email: string, password: string) {
  const res = await fetch(`${API_URL}/api/users/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  return res.json();
}

export async function register(name: string, email: string, password: string) {
  const res = await fetch(`${API_URL}/api/users/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });
  return res.json();
}

export async function getProfile(token: string) {
  const res = await fetch(`${API_URL}/api/users/profile`, {
    headers: { "Authorization": `Bearer ${token}` },
  });
  return res.json();
}

// ===== RESTAURANTS =====
export async function getRestaurants() {
  const res = await fetch(`${API_URL}/api/restaurants`);
  return res.json();
}

export async function getMenu(restaurantId: string) {
  const res = await fetch(`${API_URL}/api/restaurants/${restaurantId}/menu`);
  return res.json();
}

// ===== ORDERS / CART =====
export async function getCart(token: string) {
  const res = await fetch(`${API_URL}/api/orders/cart`, {
    headers: { "Authorization": `Bearer ${token}` },
  });
  return res.json();
}

export async function addToCart(token: string, itemId: string, quantity: number) {
  const res = await fetch(`${API_URL}/api/orders/cart`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify({ itemId, quantity }),
  });
  return res.json();
}

export async function checkoutCart(token: string) {
  const res = await fetch(`${API_URL}/api/payments`, {
    method: "POST",
    headers: { "Authorization": `Bearer ${token}` },
  });
  return res.json();
}

// ===== ORDER STATUS =====
export async function getOrderStatus(token: string, orderId: string) {
  const res = await fetch(`${API_URL}/api/orders/${orderId}/status`, {
    headers: { "Authorization": `Bearer ${token}` },
  });
  return res.json();
}

// ===== NOTIFICATIONS =====
export async function getNotifications(token: string) {
  const res = await fetch(`${API_URL}/api/notifications`, {
    headers: { "Authorization": `Bearer ${token}` },
  });
  return res.json();
}
