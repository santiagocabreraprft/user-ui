import axios from "axios";

const API_BASE_URL = "http://localhost:8080/api/users";

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
    "Cache-Control": "no-cache",
  },
});

const userService = {
  getAllUsers: async () => {
    try {
      const response = await axiosInstance.get("");
      return response.data;
    } catch (error) {
      console.error("Error getting all users:", error);
      throw error;
    }
  },

  getUserById: async (id) => {
    try {
      const response = await axiosInstance.get(`/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error getting user by ID ${id}:`, error);
      throw error;
    }
  },

  createUser: async (userData) => {
    try {
      const response = await axiosInstance.post("", userData);
      return response.data;
    } catch (error) {
      console.error("Error creating user:", error);
      throw error;
    }
  },

  updateUser: async (id, userData) => {
    try {
      const response = await axiosInstance.put(`/${id}`, userData);
      return response.data;
    } catch (error) {
      console.error(`Error updating user by ID ${id}:`, error);
      throw error;
    }
  },

  deleteUser: async (id) => {
    try {
      const response = await axiosInstance.delete(`/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error deleting user by ID ${id}:`, error);
      throw error;
    }
  },
};

export default userService;
