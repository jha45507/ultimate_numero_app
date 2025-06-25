import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { scale, verticalScale } from 'react-native-size-matters';
import { Button, LinkText, Loading } from '../../common/input';
import Phone_Number from '../../common/Phone_Number';
import Wrap from '../Wrap';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../../utils/api';
import { useDispatch } from 'react-redux'
import { setUser } from '../../store/userSlice'

export default function Login({ navigation }) {
    const dispatch = useDispatch()
    const [loading, setLoading] = useState(false);
    const [phoneNumber, setPhoneNumber] = useState('');
    const [countryCode, setCountryCode] = useState('+91');
    const [error, setError] = useState('');

    const validatePhone = () => phoneNumber.length === 10;

    const handleSendOtp = async () => {
        setLoading(true);
        if (!validatePhone()) {
            setError('Please enter a valid 10-digit phone number');
            return setLoading(false);
        }

        try {
            const login = await api.post('user/send-otp', { countryCode: countryCode, phone: phoneNumber, type: "login" })
            if (login.data.success === true) {
                setLoading(false)
                navigation.navigate('OTP', { type: "login", countryCode: countryCode, phone: phoneNumber, })
            }
            else {
                setError('User not found!');
                return setLoading(false)
            }
        } catch (error) {
            console.log(error)
            setLoading(false)
        }
    };

    const authenticate = async () => {
        let token = await AsyncStorage.getItem('token');
        if (!token) return navigation.navigate('Login')
        const ckeck = await api.post('user/auth', { token })
        if (ckeck.data.success === true) {
            dispatch(setUser(ckeck.data.user))
        }
    }

    useEffect(() => {
        authenticate()
    }, []);

    return (
        <Wrap heading="Login">
            <View style={styles.container}>
                <Phone_Number
                    country={setCountryCode}
                    onChangeNumber={setPhoneNumber}
                    value={phoneNumber}
                    setError={(err) => setError(err)}
                />

                {error && <Text style={styles.errorText}>{error}</Text>}
                {loading ? (
                    <Loading />
                ) : (
                    <Button text="SEND OTP" onPress={handleSendOtp} />
                )}

                <LinkText
                    text="New here?"
                    text1="Create Account"
                    onPress={() => navigation.navigate('Signup')}
                />
            </View>
        </Wrap>
    );
}

const styles = StyleSheet.create({
    errorText: {
        color: 'red',
        fontSize: scale(13),
        marginTop: verticalScale(-10),
    },
});