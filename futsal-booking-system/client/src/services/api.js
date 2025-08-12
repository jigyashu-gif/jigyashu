import axios from 'axios';

// Create axios instance
const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (userData) => api.put('/auth/profile', userData)
};

// Grounds API
export const groundsAPI = {
  getAll: (params = {}) => api.get('/grounds', { params }),
  getById: (id) => api.get(`/grounds/${id}`),
  create: (groundData) => api.post('/grounds', groundData),
  update: (id, groundData) => api.put(`/grounds/${id}`, groundData),
  delete: (id) => api.delete(`/grounds/${id}`)
};

// Bookings API
export const bookingsAPI = {
  create: (bookingData) => api.post('/bookings', bookingData),
  getUserBookings: (params = {}) => api.get('/bookings/my-bookings', { params }),
  getAll: (params = {}) => api.get('/bookings', { params }),
  getById: (id) => api.get(`/bookings/${id}`),
  update: (id, bookingData) => api.put(`/bookings/${id}`, bookingData),
  cancel: (id) => api.patch(`/bookings/${id}/cancel`),
  getAvailableSlots: (params) => api.get('/bookings/availability', { params })
};

// Analytics API
export const analyticsAPI = {
  getDashboardStats: () => api.get('/analytics/dashboard'),
  getAnalytics: (params = {}) => api.get('/analytics/analytics', { params }),
  getRevenueSummary: (params = {}) => api.get('/analytics/revenue', { params })
};

export default api;
