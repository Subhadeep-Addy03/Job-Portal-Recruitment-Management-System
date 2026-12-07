import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Automatically attach Bearer token if present
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('jobportal_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Catch unauthorized expired tokens
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // If token expired, clear invalid auth
      if (localStorage.getItem('jobportal_token')) {
        console.warn('Session expired. Logging out.');
        localStorage.removeItem('jobportal_token');
        localStorage.removeItem('jobportal_user');
      }
    }
    return Promise.reject(error);
  }
);

export default api;
