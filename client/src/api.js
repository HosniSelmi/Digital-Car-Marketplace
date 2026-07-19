const BASE_URL = import.meta.env.VITE_API_URL || '';

export async function getCars(params = {}) {
  const query = new URLSearchParams();
  if (params.search) query.append('search', params.search);
  if (params.max_price) query.append('max_price', params.max_price);
  const res = await fetch(`${BASE_URL}/api/cars?${query.toString()}`);
  if (!res.ok) throw new Error('Failed to fetch cars');
  return res.json();
}

export async function submitOffer(data) {
  const res = await fetch(`${BASE_URL}/api/offers`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Failed to submit offer');
  }
  return res.json();
}

export async function loginAdmin(username, password) {
  const res = await fetch(`${BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  if (!res.ok) throw new Error('Invalid credentials');
  return res.json();
}

export async function getOffers(token) {
  const res = await fetch(`${BASE_URL}/api/offers`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error('Unauthorized');
  return res.json();
}
