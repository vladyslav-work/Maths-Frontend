import { configureStore } from '@reduxjs/toolkit';
import rootReducer from './main'; // Import your root reducer
import setProfileReducer from './setProfile';
import searchReducer from './search'

const store = configureStore({
  reducer: { 
    main: rootReducer, 
    profile: setProfileReducer, 
    search: searchReducer},
});

export default store;