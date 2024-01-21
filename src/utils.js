import axios from "axios"
import { API_URL } from "./api"
import SweetAlert from 'sweetalert2'

export const getPositionFromPostcode = async (postcode) => {
  try {
    return (await axios.post(`${API_URL}/api/teachers/postcode`, { postcode })).data
  } catch (error) {
    return { ok: -1 }
  }
}
export const showErrorMessage = ( message ) => {
  SweetAlert.fire({
    imageUrl: '/assets/error-icon.png',
    imageHeight: '100px',
    title: 'Oops...',
    text: message,
    confirmButtonColor: '#0099FF',
  });
}
