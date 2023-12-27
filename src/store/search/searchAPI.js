import { API_URL } from "../../api";
import axios from "axios";

export const fetchTutors = async (params) => {
  return null
  // return await axios.put(`${API_URL}/api/profile/uploadAvatar`, formData)
}

export const fetchMoreTutors = async () => {
  return await axios.get(`${API_URL}/api/profile`)
}

export const updateProfile = async (profile) => {
  return await axios.post(`${API_URL}/api/profile`, profile)
}

const profileAPI = {
  fetchTutors,
  fetchMoreTutors
}

export default profileAPI