// src/services/zikrApi.js
import axios from "axios";

const BASE_URL = "http://localhost:8000/api/zikr"; // Updated to match backend

// Create axios instance with auth interceptor
const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add auth interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    console.log("Request interceptor - token:", token);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log("Authorization header set:", config.headers.Authorization);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor for error handling
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export const zikrApi = {
  getZikrs: async () => {
    try {
      const { data } = await axiosInstance.get("/get");
      return data;
    } catch (error) {
      console.error("Error fetching zikrs:", error);
      throw error;
    }
  },

  addZikr: async (name) => {
    try {
      const { data } = await axiosInstance.post("/add", { name });
      return data;
    } catch (error) {
      console.error("Error adding zikr:", error);
      throw error;
    }
  },

  incrementZikr: async (id) => {
    try {
      const { data } = await axiosInstance.put(`/increment/${id}`);
      return data;
    } catch (error) {
      console.error("Error incrementing zikr:", error);
      throw error;
    }
  },

  decrementZikr: async (id) => {
    try {
      const { data } = await axiosInstance.put(`/decrement/${id}`);
      return data;
    } catch (error) {
      console.error("Error decrementing zikr:", error);
      throw error;
    }
  },

  resetZikr: async (id) => {
    try {
      const { data } = await axiosInstance.put(`/reset/${id}`);
      return data;
    } catch (error) {
      console.error("Error resetting zikr:", error);
      throw error;
    }
  },

  saveZikr: async (id) => {
    try {
      const { data } = await axiosInstance.put(`/save/${id}`);
      return data;
    } catch (error) {
      console.error("Error saving zikr:", error);
      throw error;
    }
  },

  deleteZikr: async (id) => {
    try {
      const { data } = await axiosInstance.delete(`/delete/${id}`);
      return data;
    } catch (error) {
      console.error("Error deleting zikr:", error);
      throw error;
    }
  },

  getTotalToday: async () => {
    try {
      const { data } = await axiosInstance.get("/total/today");
      return data;
    } catch (error) {
      console.error("Error getting total today:", error);
      throw error;
    }
  },
};
