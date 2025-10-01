// src/services/authService.js
import axios from "axios";

const API_URL = "http://localhost:5000/api/auth";

const extractUser = (data) => {
  // data عادة بيبقى: { _id, name, email, role, token }
  // نرجّع كل الحقول ما عدا token
  const { token, ...rest } = data;
  return rest;
};

const register = async (userData) => {
  const res = await axios.post(`${API_URL}/register`, userData);
  const data = res.data;
  if (data && data.token) {
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(extractUser(data)));
  }
  return data;
};

const login = async (credentials) => {
  const res = await axios.post(`${API_URL}/login`, credentials);
  const data = res.data;
  if (data && data.token) {
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(extractUser(data)));
  }
  return data;
};

const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

export default { register, login, logout };
