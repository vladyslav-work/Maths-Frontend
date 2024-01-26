import { jwtDecode } from "jwt-decode"
import { createAxiosInstance } from "./api"
import SweetAlert from 'sweetalert2'

export const getPositionFromPostcode = async (postcode) => {
  try {
    return (await createAxiosInstance().post(`/api/teachers/postcode`, { postcode })).data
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

export const setToken = (value) => {
  localStorage.setItem('mathsAuthToken', value)
}

export const getToken = () => {
  const token =  localStorage.getItem('mathsAuthToken')
  if(!token) return null
  try {
    const decoded = jwtDecode(token)
    if(decoded.exp < Date.now() / 1000){
      removeToken()
      return null
    } else return token
  } catch (error) {
    console.log(error);
    return null
  }
   
  
}

export const isAuthenticated = () => {
  const token = getToken()
  return !!token;
}

export const removeToken = () => {
  localStorage.removeItem('mathsAuthToken')
}