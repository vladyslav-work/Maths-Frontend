import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import mainAPI from './mainAPI';

const initialState = {
  userId: 123,
  email: 'admin@gmail.com',
  avatar: null,
  firstName: 'vladyslav',
  lastName: 'm',
  gender: 1,
  levelNames : ['7+/11+', 'Primary', 'Secondary', 'GCSE', 'A-level', 'Degree/Adult']
}

// const initialState = {
//   userId: null,
//   email: null,
//   avatar: null,
//   firstName: '',
//   lastName: ''
// }


export const login = createAsyncThunk('main/login', async (params) => {
  const response = await mainAPI.login(params)
  return response.data
})

export const signup = createAsyncThunk('main/signup', async (params) => {
  const response = await mainAPI.signup(params)
  return response.data
})

export const logout = createAsyncThunk('main/logout', async () => {
  const response = await mainAPI.logout()
  return response.data
})

const mainSlice = createSlice({
  name: 'main',
  initialState,
  reducers: {  },
});

export const { deleteUser, decrement } = mainSlice.actions;

export default mainSlice.reducer;