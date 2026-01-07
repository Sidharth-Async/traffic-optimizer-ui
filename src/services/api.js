import axios from 'axios';

// 1. Create a centralized Axios instance
const api = axios.create({
    baseURL: 'http://localhost:8080/api', // Matches your Spring Boot
    headers: {
        'Content-Type': 'application/json',
    },
});

// 2. Request Interceptor: Auto-attach Token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// 3. Response Interceptor: Auto-Logout on 403/401
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && (error.response.status === 401 || error.response.status === 403)) {
            localStorage.removeItem('token');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default api;