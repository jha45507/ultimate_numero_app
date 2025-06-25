import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { scale, verticalScale, } from 'react-native-size-matters';
import { Number_Input } from '../../common/Number_Input';
import Phone_Number from '../../common/Phone_Number';
import { Button, LinkText, Loading } from '../../common/input';
import Wrap from '../Wrap';

export default function Signup({ navigation }) {
    const [phoneNumber, setPhoneNumber] = useState('');
    const [countryCode, setCountryCode] = useState('+91');
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [dob, setDob] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [otpSent, setOtpSent] = useState(false);

    const handleSendOtp = async () => {
        Alert.alert("Create user is not ready")
        // if (phoneNumber.length < 10) {
        //     setError('Please enter a valid phone number');
        //     return;
        // }

        // setLoading(true);
        // setError('');

        // try {
        //     const response = await api.post('/user/send-otp', {
        //         countryCode,
        //         phone: phoneNumber,
        //         type: 'register',
        //     });

        //     if (response.data.success) {
        //         setOtpSent(true);
        //     } else {
        //         setError(response.data.message || 'Failed to send OTP. Please try again.');
        //         setOtpSent(false);
        //     }
        // } catch (err) {
        //     setError(err.response?.data?.message || 'Failed to send OTP. Please try again.');
        // } finally {
        //     setLoading(false);
        // }
    };

    return (
        <Wrap heading="Create New Account">
            <View style={styles.container}>
                <Phone_Number
                    country={setCountryCode}
                    onChangeNumber={setPhoneNumber}
                    value={phoneNumber}
                    setError={(err) => setError(err)} // receives error string like 'Invalid phone number'
                />
                <Number_Input onChangeNumber={setFullName} placeholder='Enter Your Full Name' value={fullName} label="Full Name" />
                <Number_Input onChangeNumber={setEmail} placeholder="Enter Your Email" value={email} type='email' label="Email Address" />
                <Number_Input onChangeNumber={setDob} placeholder="Enter Your Real Date Of Birth" value={dob} type='dob' label="Date Of Birth" />

                {error && <Text style={styles.errorText}>{error}</Text>}
                {loading ? <Loading /> : <Button text="SEND OTP" onPress={handleSendOtp} />}

                <LinkText text="Already have an account?" text1="Login" onPress={() => navigation.navigate('Login')} />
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