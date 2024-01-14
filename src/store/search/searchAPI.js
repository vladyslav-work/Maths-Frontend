import { API_URL } from "../../api";
import axios from "axios";

export const fetchTutors = async (params) => {
  // return null
  console.log(params);
  return await axios.get(`${API_URL}/api/teachers/search`, {params})
}

export const fetchMoreTutors = async () => {
  return axios.get(`${API_URL}/api/profile`)
}

export const updateProfile = async (profile) => {
  return axios.post(`${API_URL}/api/profile`, profile)
}

const profileAPI = {
  fetchTutors,
  fetchMoreTutors
}

export default profileAPI