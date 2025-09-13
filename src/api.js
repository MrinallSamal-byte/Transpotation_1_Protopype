import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests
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

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle different types of errors with specific messages
    if (error.response?.status === 401) {
      // Only remove token if it's actually an auth error, not a login attempt
      if (!error.config?.url?.includes('/login') && !error.config?.url?.includes('/signup')) {
        localStorage.removeItem('token');
      }
      error.message = 'Your session has expired. Please log in again.';
    } else if (error.response?.status === 403) {
      error.message = 'You do not have permission to access this resource.';
    } else if (error.response?.status === 404) {
      error.message = 'The requested resource was not found.';
    } else if (error.response?.status === 400) {
      // Use server error message if available, otherwise generic message
      error.message = error.response?.data?.error || 'Invalid request. Please check your input.';
    } else if (error.response?.status >= 500) {
      error.message = 'Server error. Please try again later.';
    } else if (!error.response) {
      // Network error - no response from server
      if (error.code === 'ECONNREFUSED' || error.code === 'ERR_NETWORK') {
        error.message = 'Unable to connect to server. Please check your internet connection and try again.';
      } else {
        error.message = 'Network error. Please check your connection and try again.';
      }
    }
    
    return Promise.reject(error);
  }
);

export const auth = {
  login: (email, password) => {
    // Client-side validation
    if (!email || !password) {
      return Promise.reject(new Error('Email and password are required'));
    }
    if (!email.includes('@')) {
      return Promise.reject(new Error('Please enter a valid email address'));
    }
    if (password.length < 3) {
      return Promise.reject(new Error('Password is too short'));
    }
    return api.post('/login', { email: email.trim().toLowerCase(), password });
  },
  signup: (name, email, password) => {
    // Client-side validation
    if (!name || !email || !password) {
      return Promise.reject(new Error('All fields are required'));
    }
    if (name.trim().length < 2) {
      return Promise.reject(new Error('Name must be at least 2 characters long'));
    }
    if (!email.includes('@') || !email.includes('.')) {
      return Promise.reject(new Error('Please enter a valid email address'));
    }
    if (password.length < 6) {
      return Promise.reject(new Error('Password must be at least 6 characters long'));
    }
    return api.post('/signup', { name: name.trim(), email: email.trim().toLowerCase(), password });
  },
};

export const vehicles = {
  getById: (id) => api.get(`/vehicles/${id}`),
  getAll: () => api.get('/vehicles'),
};

export const transactions = {
  getByVehicle: (vehicleId) => api.get(`/transactions/${vehicleId}`),
  create: (data) => api.post('/transactions', data),
};

export const admin = {
  getIncidents: () => api.get('/admin/incidents'),
  updateIncident: (id, data) => api.put(`/admin/incidents/${id}`, data),
  getStats: () => api.get('/admin/stats'),
  getViolations: () => api.get('/admin/violations'),
  getTraffic: () => api.get('/admin/traffic'),
  getRevenue: () => api.get('/admin/revenue'),
  getUsers: () => api.get('/admin/users'),
};

export const user = {
  getDashboard: () => api.get('/user/dashboard'),
  updateProfile: (data) => api.put('/user/profile', data),
};

export default api;