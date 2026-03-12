const API_BASE = '/api'

function getToken() {
  return localStorage.getItem('tp_token') || ''
}

async function request(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`
  const token = getToken()
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
    ...options,
  }
  const res = await fetch(url, config)
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: res.statusText }))
    throw new Error(err.message || err.error || 'Request failed')
  }
  return res.json()
}

export const itineraryApi = {
  generate: (body) =>
    request('/itinerary/generate', {
      method: 'POST',
      body: JSON.stringify(body),
    }),

  save: (itineraryId) =>
    request('/itinerary/save', {
      method: 'POST',
      body: JSON.stringify({ itineraryId }),
    }),

  getSaved: () => request('/itinerary/saved'),

  getAll: () => request('/itinerary'),

  getById: (id) => request(`/itinerary/${id}`),

  delete: (id) =>
    request(`/itinerary/${id}`, { method: 'DELETE' }),
}

export const searchApi = {
  search: (destination) =>
    request(`/search?destination=${encodeURIComponent(destination)}`),
  suggestions: (q) =>
    request(`/search/suggestions?q=${encodeURIComponent(q)}`),
}

export const authApi = {
  register: (body) =>
    request('/auth/register', { method: 'POST', body: JSON.stringify(body) }),
  login: (body) =>
    request('/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  setToken: (token) => localStorage.setItem('tp_token', token),
  clearToken: () => localStorage.removeItem('tp_token'),
  getToken,
}

export const tripsApi = {
  save: (itineraryId) =>
    request('/trips/save', {
      method: 'POST',
      body: JSON.stringify({ itineraryId }),
    }),
  getSaved: () => request('/trips/saved'),
  delete: (id) => request(`/trips/${id}`, { method: 'DELETE' }),
}

export const paymentApi = {
  createOrder: (productId) =>
    request('/payment/create-order', {
      method: 'POST',
      body: JSON.stringify({ productId }),
    }),
  verify: (body) =>
    request('/payment/verify', {
      method: 'POST',
      body: JSON.stringify(body),
    }),
  createCustomOrder: (amount) =>
    request('/payment/create-custom-order', {
      method: 'POST',
      body: JSON.stringify({ amount }),
    }),
}

export const productApi = {
  getAll: ({ q, category } = {}) => {
    const params = new URLSearchParams()
    if (q) params.set('q', q)
    if (category) params.set('category', category)
    const qs = params.toString()
    return request(`/products${qs ? `?${qs}` : ''}`)
  },
  getById: (id) => request(`/products/${id}`),
}
