import React, { createContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [isLoggedIn, setIsLoggedIn] = useState(null); // null = loading

    const checkToken = async () => {
        const token = await AsyncStorage.getItem('token');
        setIsLoggedIn(!!token);
    };

    useEffect(() => {
        checkToken();
    }, []);

    const logedin = async (token) => {
        await AsyncStorage.setItem('token', token);
        setIsLoggedIn(true);
    };

    const mobile_number = async (storedNumber) => {
        await AsyncStorage.setItem('number', storedNumber);
    };

    const logout = async () => {
        await AsyncStorage.removeItem('token');
        await AsyncStorage.removeItem('number');
        setIsLoggedIn(false);
    };

    return (
        <AuthContext.Provider value={{ isLoggedIn, logedin, logout, mobile_number }}>
            {children}
        </AuthContext.Provider>
    );
}; 