import { API_URL } from "../../api";
import axios from "axios";

export const fetchTutors = async (params) => {
  // return null
  console.log(params);
  return await axios.get(`${API_URL}/api/teachers/search`, {params})
}

export const fetchMoreTutors = async (body) => {
  return axios.post(`${API_URL}/api/profile/more`, body)
}

const profileAPI = {
  fetchTutors,
  fetchMoreTutors
}

export default profileAPI