import axios from "axios";

// Create an axios instance with the base URL from environment variables
const axiosServices = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL,
});

export const Axios = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL,
});

// Request interceptor to add the authorization token to headers
axiosServices.interceptors.request.use(
  (config) => {
    try {
      const accessToken = localStorage.getItem("token");
      if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
      }
      return config;
    } catch (error) {
      return Promise.reject(error);
    }
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle errors
axiosServices.interceptors.response.use(
  (response) => response,
  (error) => {
    try {
      if (
        error.response?.status === 401 &&
        !window.location.href.includes("/auth/login")
      ) {
        window.location.pathname = "/auth/login";
      }
      return Promise.reject(
        error.response?.data || "Unexpected error occurred"
      );
    } catch (err) {
      return Promise.reject("Unexpected error occurred");
    }
  }
);

export default axiosServices;
