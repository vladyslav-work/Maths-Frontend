import axios from "axios"
import { API_URL } from "./api"

export const getPositionFromPostcode = async (postcode) => {
  try {
    return (await axios.post(`${API_URL}/api/teachers/postcode`, { postcode })).data
  } catch (error) {
    return { ok: -1 }
  }
}