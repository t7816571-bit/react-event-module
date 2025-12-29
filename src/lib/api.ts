import axios from "axios";

const api = axios.create({
  baseURL: "https://nest-event-module.onrender.com", // 👈 backend URL
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor (for future auth tokens, etc.)
api.interceptors.request.use(
  (config) => {
    // Add auth token if available
    // const token = localStorage.getItem('token');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle common errors
    if (error.response) {
      // Server responded with error status
      const message = error.response.data?.message || error.response.data?.error || 'An error occurred';
      console.error('API Error:', {
        message,
        status: error.response.status,
        url: error.config?.url,
        data: error.response.data,
      });
    } else if (error.request) {
      // Request made but no response received (network error or CORS)
      const isCorsError = error.message?.includes('CORS') || error.code === 'ERR_NETWORK';
      const errorMessage = isCorsError
        ? 'CORS Error: Backend server may not be running or CORS is not configured properly. Please ensure the backend is running on http://localhost:5000'
        : 'Network Error: Unable to connect to the server. Please check if the backend is running.';
      
      console.error('Network Error:', {
        message: errorMessage,
        code: error.code,
        url: error.config?.url,
        baseURL: error.config?.baseURL,
      });
      
      // Enhance error object with helpful message
      error.userMessage = errorMessage;
    } else {
      // Something else happened
      console.error('Error:', error.message);
      error.userMessage = error.message || 'An unexpected error occurred';
    }
    return Promise.reject(error);
  }
);

export default api;
