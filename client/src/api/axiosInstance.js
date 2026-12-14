import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000/api"; // Ensure you're using 'env' and not 'VITE_API_BASE'

const api = axios.create({
    baseURL: API_BASE,
    timeout: 15000,
});

// Request interceptor to add the Authorization header
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config; // Always return the config to ensure the request proceeds
    },
    (err) => {
        console.error("Request Interceptor Error: ", err); // Log the error for debugging
        return Promise.reject(err); // Reject the error so it can be handled elsewhere
    }
);

export default api;
