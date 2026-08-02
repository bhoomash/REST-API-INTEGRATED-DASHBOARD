import axios from 'axios';
import toast from 'react-hot-toast';
import { storage } from '../utils/storage';
import { mockApi } from './mockApi';

// Centralized Axios Instance
const api = axios.create({
  baseURL: '/',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor
api.interceptors.request.use(
  (config) => {
    const token = storage.get('hv_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor with global error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const { status, data } = error.response;
      const errorMessage = data?.message || 'An unexpected error occurred.';

      switch (status) {
        case 401:
          toast.error('Session expired or unauthorized. Please log in again.');
          storage.remove('hv_token');
          storage.remove('hv_user');
          if (window.location.pathname !== '/login') {
            window.location.href = '/login';
          }
          break;
        case 403:
          toast.error('Permission denied: You do not have access to this resource.');
          break;
        case 404:
          toast.error('Requested resource was not found.');
          break;
        case 500:
          toast.error('Internal server error. Please try again later.');
          break;
        default:
          toast.error(errorMessage);
          break;
      }
    } else if (error.request) {
      toast.error('Network Error: Unable to reach the server. Check your connection.');
    } else {
      toast.error(error.message || 'An unknown error occurred.');
    }

    return Promise.reject(error);
  }
);

// High-level API Abstraction delegating to Mock Engine
export const authApi = {
  login: (email, password) => mockApi.login(email, password),
  me: () => mockApi.getCurrentUser(),
};

export const userApi = {
  getAll: (params) => mockApi.getUsers(params),
  create: (data) => mockApi.createUser(data),
  update: (id, data) => mockApi.updateUser(id, data),
  delete: (id) => mockApi.deleteUser(id),
};

export const productApi = {
  getAll: (params) => mockApi.getProducts(params),
  create: (data) => mockApi.createProduct(data),
  update: (id, data) => mockApi.updateProduct(id, data),
  delete: (id) => mockApi.deleteProduct(id),
};

export const analyticsApi = {
  getOverview: () => mockApi.getAnalyticsOverview(),
};

export const reportApi = {
  generate: (type) => mockApi.generateReport(type),
};

export default api;
