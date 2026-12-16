// KukuLink Frontend API Client
const configuredApiUrl = import.meta.env.VITE_API_BASE_URL;
const API_BASE_URL = (() => {
  if (!configuredApiUrl) return 'http://localhost:8080/api';
  const origin = configuredApiUrl.startsWith('http') ? configuredApiUrl : `https://${configuredApiUrl}`;
  return `${origin.replace(/\/+$/, '').replace(/\/api$/i, '')}/api`;
})();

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

function persistAuth(data) {
  if (data?.token) {
    localStorage.setItem('kukulink_token', data.token);
    localStorage.setItem('kukulink_user', JSON.stringify(data.user));
  }
}

export const api = {
  // System Health
  getHealth: () => request('/health'),

  // Ecosystem Connect: Directory (Customers, Sellers, Farmers, Producers, Vets) & Demand Board
  getDirectory: (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.role && filters.role !== 'all') params.append('role', filters.role);
    if (filters.location && filters.location !== 'all') params.append('location', filters.location);
    if (filters.search) params.append('search', filters.search);
    return request(`/directory?${params.toString()}`);
  },
  getBuyerRequests: (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.lookingFor && filters.lookingFor !== 'all') params.append('lookingFor', filters.lookingFor);
    if (filters.location && filters.location !== 'all') params.append('location', filters.location);
    if (filters.search) params.append('search', filters.search);
    return request(`/requests?${params.toString()}`);
  },
  createBuyerRequest: (reqData) => request('/requests', { method: 'POST', body: JSON.stringify(reqData) }),
  createConnection: (connData) => request('/connections', { method: 'POST', body: JSON.stringify(connData) }),
  getConnections: () => request('/connections'),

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
  deleteProduct: (id) => request(`/products/${id}`, { method: 'DELETE' }),

  // Inquiries / Orders
  submitInquiry: (inquiryData) => request('/inquiries', { method: 'POST', body: JSON.stringify(inquiryData) }),
  getInquiries: () => request('/inquiries'),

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
    try {
      const user = localStorage.getItem('kukulink_user');
      return user ? JSON.parse(user) : null;
    } catch {
      return null;
    }
  },
  getProfile: () => request('/auth/profile'),

  // Flocks & Daily Records
  getFlocks: () => request('/flocks'),
  createFlock: (flockData) => request('/flocks', { method: 'POST', body: JSON.stringify(flockData) }),
  addFlockDailyLog: (flockId, logData) => request(`/flocks/${flockId}/logs`, { method: 'POST', body: JSON.stringify(logData) }),
  getFlockDailyLogs: (flockId) => request(`/flocks/${flockId}/logs`),
};

export default api;
