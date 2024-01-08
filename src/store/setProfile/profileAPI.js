import { API_URL } from "../../api";
import axios from "axios";

export const getProfile = async () => {
  return axios.get(`${API_URL}/api/teachers/`)
}

export const getMyMessages = async () => {
  return axios.get(`${API_URL}/api/messages/`)
}

export const saveProfile = async (profile) => {
  return axios.post(`${API_URL}/api/teachers/draft`, profile)
}

export const submitProfile = async (profile) => {
  return axios.post(`${API_URL}/api/teachers/`, profile)
}

export const readMessages = async () => {
  return axios.post(`${API_URL}/api/messages/read`)
}


const profileAPI = {
  getProfile,
  saveProfile,
  submitProfile,
  getMyMessages,
  readMessages
}

export default profileAPI