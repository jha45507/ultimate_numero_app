import { combineReducers, configureStore } from '@reduxjs/toolkit';
import profileReducer from './profileSlice';
import userReducer from './userSlice';
import numeroInsightsReducer from './numeroInsightsSlice';
import numeroDataReducer from './numeroDataSlice';
import videoPlayerReducer from './videoPlayerSlice';


import AsyncStorage from '@react-native-async-storage/async-storage';
import { persistReducer, persistStore } from 'redux-persist';

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['videoPlayer'],
};

const rootReducer = combineReducers({
  profile: profileReducer,
  user: userReducer,
  numeroInsights: numeroInsightsReducer,
  numeroData: numeroDataReducer,
  videoPlayer: videoPlayerReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export const persistor = persistStore(store);

// export const store = configureStore({
//   reducer: {
//     profile: profileReducer,
//     user: userReducer,
//     numeroInsights: numeroInsightsReducer,
//     numeroData: numeroDataReducer
//     // Add more reducers here as needed
//   },
// });

export default store;