import axios from 'axios';

export const apiClient = axios.create({
  baseURL: 'http://localhost:3000',
});

// Interceptor untuk menyisipkan token otomatis
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      // TypeScript kadang meminta kita memastikan headers tidak undefined
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);