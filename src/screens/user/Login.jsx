import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { scale, verticalScale } from 'react-native-size-matters';
import { Button, LinkText, Loading } from '../../common/input';
import Phone_Number from '../../common/Phone_Number';
import Wrap from '../Wrap';
import { useSelector } from 'react-redux'
import { selectIsAuthenticated } from '../../store/userSlice'
import api from '../../utils/api';

export default function Login({ navigation }) {
    const isAuthenticated = useSelector(selectIsAuthenticated);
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
        } catch (error) {
            setLoading(false)
            console.log(error)
        }
    };

    useEffect(() => {
        if (isAuthenticated) {
            navigate('HomeScreen');
        }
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