import axios from "axios";

const BASE_URL = "http://localhost:8000/api"; // Make sure this matches your backend port

const authApi = axios.create({
  baseURL: `${BASE_URL}/auth`,
  headers: {
    "Content-Type": "application/json",
  },
});

export const signupUser = async (formData) => {
  try {
    const { data } = await authApi.post("/register", formData);
    return data;
  } catch (error) {
    console.error("Signup error:", error);
    throw new Error(error.response?.data?.message || "Signup failed");
  }
};

export const loginUser = async (formData) => {
  try {
    const { data } = await authApi.post("/login", formData);
    console.log("Login response:", data);
    return data;
  } catch (error) {
    console.error("Login error:", error);
    throw new Error(error.response?.data?.message || "Login failed");
  }
};