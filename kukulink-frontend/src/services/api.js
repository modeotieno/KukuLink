// KukuLink Frontend API Client
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

/**
 * Universal fetch wrapper with automatic JWT header inclusion
 */
async function request(endpoint, options = {}) {
  const token = localStorage.getItem('kukulink_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || data.message || `Request failed with status ${response.status}`);
    }
    return data;
  } catch (err) {
    console.warn(`[KukuLink API Warning] ${endpoint}:`, err.message);
    throw err;
  }
}

export const api = {
  // System Health
  getHealth: () => request('/health'),

  // Breeds & Categories
  getCategories: () => request('/categories'),
  getBreeds: (category = '', search = '') => {
    const params = new URLSearchParams();
    if (category && category !== 'all') params.append('category', category);
    if (search) params.append('search', search);
    return request(`/breeds?${params.toString()}`);
  },
  getBreedById: (id) => request(`/breeds/${id}`),

  // Marketplace Products
  getProducts: (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.category && filters.category !== 'all') params.append('category', filters.category);
    if (filters.search) params.append('search', filters.search);
    if (filters.location && filters.location !== 'all') params.append('location', filters.location);
    if (filters.minPrice) params.append('min_price', filters.minPrice);
    if (filters.maxPrice) params.append('max_price', filters.maxPrice);
    return request(`/products?${params.toString()}`);
  },
  getProductById: (id) => request(`/products/${id}`),
  createProduct: (productData) => request('/products', { method: 'POST', body: JSON.stringify(productData) }),

  // Inquiries / Orders
  submitInquiry: (inquiryData) => request('/inquiries', { method: 'POST', body: JSON.stringify(inquiryData) }),

  // Contact & Emergency Vet Form
  submitContact: (contactData) => request('/contact', { method: 'POST', body: JSON.stringify(contactData) }),

  // Authentication
  register: async (registerData) => {
    const res = await request('/auth/register', { method: 'POST', body: JSON.stringify(registerData) });
    if (res.data?.token) {
      localStorage.setItem('kukulink_token', res.data.token);
      localStorage.setItem('kukulink_user', JSON.stringify(res.data.user));
    }
    return res;
  },
  login: async (loginIdentifier, password) => {
    const res = await request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ loginIdentifier, password }),
    });
    if (res.data?.token) {
      localStorage.setItem('kukulink_token', res.data.token);
      localStorage.setItem('kukulink_user', JSON.stringify(res.data.user));
    }
    return res;
  },
  logout: () => {
    localStorage.removeItem('kukulink_token');
    localStorage.removeItem('kukulink_user');
  },
  getCurrentUser: () => {
    const user = localStorage.getItem('kukulink_user');
    return user ? JSON.parse(user) : null;
  },
  getProfile: () => request('/auth/profile'),

  // Flocks & Daily Records
  getFlocks: () => request('/flocks'),
  createFlock: (flockData) => request('/flocks', { method: 'POST', body: JSON.stringify(flockData) }),
  addFlockDailyLog: (flockId, logData) => request(`/flocks/${flockId}/logs`, { method: 'POST', body: JSON.stringify(logData) }),
  getFlockDailyLogs: (flockId) => request(`/flocks/${flockId}/logs`),
};

export default api;

