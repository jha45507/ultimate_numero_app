import { createSlice } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';

const initialState = {
  user: null,
  isAuthenticated: false,
  //token: AsyncStorage.getItem('token') || null,
  token: null, //Extract token from localStorage
  loading: false,
  error: null,
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
      //console.log('payload-data',action.payload);
      state.isAuthenticated = !!action.payload;
    },
    setToken: (state, action) => {
      state.token = action.payload;
      if (action.payload) {
        AsyncStorage.setItem('token', action.payload);
      }
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    logout: state => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      AsyncStorage.removeItem('token');
    },
  },
});

// Export actions
export const { setUser, setToken, setLoading, setError, logout } = userSlice.actions;

// Selectors
export const selectUser = state => state.user.user;
export const selectIsAuthenticated = state => state.user.isAuthenticated;
export const selectToken = state => state.user.token;

export default userSlice.reducer;
