import { configureStore } from '@reduxjs/toolkit';
import rootReducer from './mainSlice'; // Import your root reducer
import setProfileReducer from './setProfile';
import userProfileReducer from './userProfile';
import searchReducer from './search'
import tutorViewReducer from './tutorView';

const store = configureStore({
  reducer: { main: rootReducer, profile: setProfileReducer, search: searchReducer, tutorView: tutorViewReducer, userProfile: userProfileReducer },
});

export default store;