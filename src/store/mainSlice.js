import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  userId : 123,
  email : 'admin@gmail.com',
  profile : {
    avatar: null
  }
}

const counterSlice = createSlice({
  name: 'main',
  initialState,
  reducers: {
    increment: state => state + 1,
    decrement: state => state - 1,
  },
});

export const { increment, decrement } = counterSlice.actions;

export default counterSlice.reducer;