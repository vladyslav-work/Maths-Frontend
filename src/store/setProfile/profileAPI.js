import { API_URL } from "../../api";
import axios from "axios";

export const getProfile = async () => {
  return axios.get(`${API_URL}/api/teachers/`)
}

export const saveProfile = async (profile) => {
  return axios.post(`${API_URL}/api/teachers/draft`, profile)
}

export const submitProfile = async (profile) => {
  return axios.post(`${API_URL}/api/teachers/`, profile)
}

const profileAPI = {
  getProfile,
  saveProfile,
  submitProfile
}

export default profileAPI