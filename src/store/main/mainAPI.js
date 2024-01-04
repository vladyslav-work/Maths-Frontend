import { API_URL } from "../../api";
import axios from "axios";

export const login = async (data) => {
  return axios.post(`${API_URL}/api/auth/login`, data)
}

export const getCurrentUser = async () => {
  return axios.get(`${API_URL}/api/auth/`)
}

export const logout = async () => {
  return axios.post(`${API_URL}/api/auth/logout`)
}

export const signup = async (data) => {
  return axios.post(`${API_URL}/api/auth/register`, data)
}

const mainAPI = {
  login,
  logout,
  signup,
  getCurrentUser
}

export default mainAPI