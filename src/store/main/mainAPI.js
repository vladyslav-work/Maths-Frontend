import { API_URL } from "../../api";
import axios from "axios";

export const login = async (data) => {
  return axios.post(`${API_URL}/api/auth/login`, data)
}

export const logout = async () => {
  return axios.post(`${API_URL}/api/auth/logout`)
}

export const signup = async (data) => {
  return axios.post(`${API_URL}/api/signup`, data)
}

const mainAPI = {
  login,
  logout,
  signup
}

export default mainAPI