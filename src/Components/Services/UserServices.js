// src/services/userService.js

import API from "./API";

// Get all users
export const getUsers = async () => {
  const response = await API.get("/users");
  return response.data;
};

// Get user by ID
export const getUserById = async (id) => {
  const response = await API.get(`/users/${id}`);
  return response.data;
};

// Add new user
export const addUser = async (userData) => {
  const response = await API.post("/users", userData);
  return response.data;
};

// Update user
export const updateUser = async (id, userData) => {
  const response = await API.put(`/users/${id}`, userData);
  return response.data;
};

// Delete user
export const deleteUser = async (id) => {
  const response = await API.delete(`/users/${id}`);
  return response.data;
};

// Search users
export const searchUsers = async (searchText) => {
  const response = await API.get("/users", {
    params: {
      search: searchText,
    },
  });
  return response.data;
};

// Filter users
export const filterUsers = async (role, status) => {
  const response = await API.get("/users", {
    params: {
      role,
      status,
    },
  });
  return response.data;
};

// Export users
export const exportUsers = async () => {
  const response = await API.get("/users/export", {
    responseType: "blob",
  });
  return response.data;
};

// Import users
export const importUsers = async (formData) => {
  const response = await API.post("/users/import", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};