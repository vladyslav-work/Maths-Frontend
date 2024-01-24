import axios from 'axios';
import { getToken } from '../utils';

export const API_URL = process.env.REACT_APP_SERVER;

export const createAxiosInstance = () => {
  const token = getToken();
  if (token) return axios.create({
    baseURL: API_URL, // Replace with your API base URL
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
  return axios.create({
    baseURL: API_URL, // Replace with your API base URL
  })
};
// export const API_URL = "http://localhost:8800"