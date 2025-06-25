import React, { useContext, useState } from 'react';
import { View, Text, Alert, StyleSheet } from 'react-native';
import { moderateVerticalScale, scale, verticalScale } from 'react-native-size-matters';
import { Button, Loading } from '../../common/input';
import { Colors } from '../../common/color';
import { OtpInput } from "react-native-otp-entry";
import Wrap from '../Wrap';
import api from '../../utils/api';
import { useDispatch } from 'react-redux'
import { setToken, setUser } from '../../store/userSlice'
import { AuthContext } from '../../functions/AuthContext';

export default function Otp({ route, navigation }) {
    const dispatch = useDispatch()
    const type = route.params.type
    const countryCode = route.params.countryCode
    const phone = route.params.phone
    const { logedin } = useContext(AuthContext);

    const [loading, setLoading] = useState(false);
    const [otp, setOtp] = useState('');
    const [error, setError] = useState('');

    // setLoading(false)
    const handleLogin = async () => {
        if (otp.length < 6) {
            setError('Please enter a valid 6-digit OTP');
            return setLoading(false)
        }

        try {
            if (type === "login") {
                let login = await api.post('user/login-phone', { countryCode, phone, otp })
                if (login.data.success === true) {
                    await logedin(login.data.token)
                    dispatch(setToken(login.data.token))
                    dispatch(setUser(login.data.user))
                }
            }
            else {
                Alert.alert("Create user is not ready")
            }
        } catch (error) {
            console.log(error)
        }
    };

    // const handleSignup = async () => {
    //     if (!phoneNumber || !fullName || !email || !otp || !dob) {
    //         setError('Please fill in all required fields');
    //         return;
    //     }

    //     setLoading(true);
    //     setError('');

    //     try {
    //         const response = await api.post('/user/register', {
    //             fullName,
    //             email,
    //             countryCode,
    //             phone: phoneNumber,
    //             password,
    //             otp,
    //             dob,
    //         });

    //         if (response.data.token) {
    //             dispatch(setToken(response.data.token));
    //         }

    //         navigation.navigate('Home');
    //     } catch (err) {
    //         setError(err.response?.data?.message || 'Registration failed. Please try again.');
    //     } finally {
    //         setLoading(false);
    //     }
    // };

    return (
        <Wrap heading="Go Home Page">
            <View style={{ marginVertical: moderateVerticalScale(25) }}>
                <OtpInput
                    numberOfDigits={6}
                    focusColor={Colors.primary}
                    onTextChange={(text) => {
                        setOtp(text);
                        setError('');
                    }}
                    onFilled={(text) => setOtp(text)}
                />
                {error && <Text style={styles.errorText}>{error}</Text>}
                {loading ? <Loading /> : <Button text="LOGIN" onPress={handleLogin} />}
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