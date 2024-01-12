import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import mainAPI from './mainAPI';

const initialState = {
  userId: null,
  email: null,
  billedAt: null,
  firstName: null,
  lastName: null,
  gender: null,
  levelNames: ['7+/11+', 'Primary', 'Secondary', 'GCSE', 'A-level', 'Degree/Adult'],
  signup: {
    waiting: false,
    success: 0,
    message: ''
  },
  login: {
    waiting: false,
    success: 0,
    message: ''
  }
}

// const initialState = {
//   userId: 123,
//   email: 'admin@gmail.com',
//   avatar: null,
//   firstName: 'vladyslav',
//   lastName: 'm',
//   gender: 1,
//   levelNames : ['7+/11+', 'Primary', 'Secondary', 'GCSE', 'A-level', 'Degree/Adult']
// }


export const login = createAsyncThunk('main/login', async (params, { rejectWithValue }) => {
  try {
    const response = await mainAPI.login(params)
    return response.data
  } catch (error) {
    console.error(error);
    return rejectWithValue(error?.response?.data);
  }
})

export const getCurrentUser = createAsyncThunk('main/getCurrentUser', async (_, { rejectWithValue }) => {
  try {
    const response = await mainAPI.getCurrentUser()
    return response.data
  } catch (error) {
    console.error(error);
    return rejectWithValue(error?.response?.data);
  }
})

export const signup = createAsyncThunk('main/signup', async (params, { rejectWithValue }) => {
  try {
    const response = await mainAPI.signup(params)
    return response.data
  } catch (error) {
    console.error(error);
    return rejectWithValue(error?.response?.data);
  }
})

export const logout = createAsyncThunk('main/logout', async () => {
  const response = await mainAPI.logout()
  return response.data
})

const mainSlice = createSlice({
  name: 'main',
  initialState,
  reducers: {
    initSignup: (state) => ({
      ...state, signup: {
        waiting: false,
        success: 0,
        message: ''
      }
    }),
    initLogin: (state) => ({
      ...state, login: {
        waiting: false,
        success: 0,
        message: ''
      }
    }),
    setUser: (state, action) => {
      return {...state, ...action.payload}
    },
    setBilledAt : (state, action) => {
      state.billedAt = action.payload
    }
  },
  extraReducers: (builder) => builder
    .addCase(signup.pending, (state) => ({ ...state, signup: { success: 0, waiting: true, message: '' } }))
    .addCase(signup.fulfilled, (state) => ({
      ...state,
      signup: { success: 1, waiting: false, message: '' }
    }))
    .addCase(signup.rejected, (state, action) => {
      console.log(action);
      return {
        ...state,
        signup: { success: -1, waiting: false, message: action.payload?.message }
      }
    })
    .addCase(login.pending, (state) => ({ ...state, login: { success: 0, waiting: true, message: '' } }))
    .addCase(login.fulfilled, (state, action) => ({
      ...state,
      ...action.payload,
      userId: action.payload._id,
      login: { success: 1, waiting: false, message: '' }
    }))
    .addCase(login.rejected, (state, action) => ({
      ...state,
      login: { success: -1, waiting: false, message: action.payload?.message }
    }))
    .addCase(logout.pending, () => initialState)
    .addCase(getCurrentUser.fulfilled, (state, action) => ({
      ...state,
      ...action.payload,
      userId: action.payload._id
    }))
});

export const { initLogin, initSignup, setUser, setBilledAt } = mainSlice.actions;

export default mainSlice.reducer;