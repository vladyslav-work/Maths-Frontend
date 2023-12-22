import { configureStore } from '@reduxjs/toolkit';
import rootReducer from './mainSlice'; // Import your root reducer
import profileReducer from './profile';
import searchReducer from './search'
import tutorViewReducer from './tutorView';

const store = configureStore({
  reducer: { main: rootReducer, profile: profileReducer, search: searchReducer, tutorView: tutorViewReducer },
});

export default store;