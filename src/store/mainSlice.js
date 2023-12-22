import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  userId : 123,
  email : 'admin@gmail.com'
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