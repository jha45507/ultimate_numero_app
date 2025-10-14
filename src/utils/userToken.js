import AsyncStorage from "@react-native-async-storage/async-storage";

export const userToken = async () => {
    const token = await AsyncStorage.getItem('token');
    const headers = {
        authorization: `Bearer ${token}`,
    };
    return headers; // optional — if you plan to use headers later
};