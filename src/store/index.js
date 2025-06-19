import { configureStore } from '@reduxjs/toolkit';
import profileReducer from './profileSlice';
import userReducer from './userSlice';
import numeroInsightsReducer from './numeroInsightsSlice';
import numeroDataReducer from './numeroDataSlice';

export const store = configureStore({
  reducer: {
    profile: profileReducer,
    user: userReducer,
    numeroInsights: numeroInsightsReducer,
    numeroData: numeroDataReducer
    // Add more reducers here as needed
  },
});

export default store;