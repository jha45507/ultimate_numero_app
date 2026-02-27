// api.js
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API } from '@env'; // from .env file
import useSWR from "swr";
//const API =`https://staging.api.jcnumeroapp.org/api/v1/`
// Create base axios instance
const apiClient = axios.create({
  baseURL: API,
  timeout: 10000,
});

// ✅ Common function (no auth required)
export const api = async (method, url, data = {}, config = {}) => {
  try {
    const response = await apiClient({
      method,
      url,
      data,
      ...config,
    });
    return response.data;
  } catch (error) {
    console.log('API Error:', error?.response?.data || error.message);
    throw error;
  }
};

// ✅ Auth function (adds token automatically)
// export const authApi = async (method, url, data = {}, config = {}) => {
//   try {
//     const token = await AsyncStorage.getItem('token');
//     if (!token) {
//       throw new Error('No token found in storage');
//     }

//     const response = await apiClient({
//       method,
//       url,
//       data,
//       headers: {
//         Authorization: `Bearer ${token}`,
//         ...(config.headers || {}),
//       },
//       ...config,
//     });

//     return response.data;
//   } catch (error) {
//     console.log('Auth API Error:', error?.response?.data || error.message);
//     throw error;
//   }
// };

export const authApi = axios.create({
    baseURL: API,
});

export const authFetcher = async (url) => {
    const { data } = await authApi.get(url);
    return data;
}


export function useAuthApi(url) {
    const { data, error, isLoading } = useSWR(url, authFetcher)
    return {
        data,   
        isLoading,
        isError: error
    }
}