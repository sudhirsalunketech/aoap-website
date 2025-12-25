import axios from "axios";

const axiosAPI = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:9292",
  timeout: 10000, // 10s timeout
});

export const bookingAPI = axios.create({
  baseURL:
    process.env.NEXT_PUBLIC_BOOKING_API_BASE_URL || "http://localhost:9191",
  timeout: 10000,
});

// Request interceptor → attach token if exists
axiosAPI.interceptors.request.use(
  (config) => {
    const token =
      typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor → unwrap data or handle errors globally
axiosAPI.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      console.error("Unauthorized — maybe redirect to login");
    }
    return Promise.reject(error);
  }
);


bookingAPI.interceptors.request.use(
  (config) => {
    const token =
      typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

bookingAPI.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      console.error("Unauthorized — maybe redirect to login");
    }
    return Promise.reject(error);
  }
);

export default axiosAPI;
