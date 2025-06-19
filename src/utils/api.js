import axios from "axios";
import AsyncStorage from '@react-native-async-storage/async-storage';

const api = axios.create({
    baseURL: process.env.API,
});
export default api;

export const authApi = axios.create({
    baseURL: process.env.API,
});

authApi.interceptors.request.use(config => {
    config.headers['authorization'] = `Bearer ${AsyncStorage.getItem("token")}`
    return config
}, error => {
    return Promise.reject(error)
})