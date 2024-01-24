import { createAxiosInstance } from "../../api"

export const getProfile = async () => {
  return createAxiosInstance().get(`/api/teachers/`)
}

export const getMyMessages = async () => {
  return createAxiosInstance().get(`/api/messages/`)
}

export const saveProfile = async (profile) => {
  return createAxiosInstance().post(`/api/teachers/draft`, profile)
}

export const submitProfile = async (profile) => {
  return createAxiosInstance().post(`/api/teachers/`, profile)
}

export const readMessages = async () => {
  return createAxiosInstance().post(`/api/messages/read`)
}


const profileAPI = {
  getProfile,
  saveProfile,
  submitProfile,
  getMyMessages,
  readMessages
}

export default profileAPI