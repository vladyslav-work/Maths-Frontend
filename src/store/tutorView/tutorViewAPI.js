import { API_URL } from "../../api";
import axios from "axios";

export const uploadAvatar = async (avatarFile) => {
  let formData = new FormData()
  formData.append('avatarFile', avatarFile)
  return null
  // return await axios.put(`${API_URL}/api/profile/uploadAvatar`, formData)
}

export const getProfile = async () => {
  return await axios.get(`${API_URL}/api/profile`)
}

export const updateProfile = async (profile) => {
  return await axios.post(`${API_URL}/api/profile`, profile)
}

const profileAPI = {
  getProfile,
  updateProfile,
  uploadAvatar
}

export default profileAPI