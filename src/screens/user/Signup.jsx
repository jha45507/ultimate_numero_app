import React, { useCallback, useContext, useEffect, useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, Alert } from 'react-native';
import { ms, scale, verticalScale } from 'react-native-size-matters';
import Phone_Number from '../../common/Phone_Number';
import { Button, LinkText, Loading } from '../../common/input';
import Wrap from '../Wrap';
import axios from 'axios';
import { API } from '@env';
import { OtpInput } from 'react-native-otp-entry';
import { Colors } from '../../common/color';
import { Number_Input } from '../../common/Number_Input';

import { useDispatch } from 'react-redux';
import { setToken, setUser } from '../../store/userSlice';
import { AuthContext } from '../../functions/AuthContext';
import { fs } from '../../common/fontSize';
import { Styles } from '../../styles/styles';

const RESEND_TIMEOUT = 60; // 60 seconds

export default function Signup({ navigation }) {
  const dispatch = useDispatch();
  const { logedin } = useContext(AuthContext);

  // Form states
  const [phoneNumber, setPhoneNumber] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [otp, setOtp] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');

  // UI states
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [seconds, setSeconds] = useState(0);

  // validates states
  const [phoneError, setPhoneError] = useState('');
  const [otpError, setOtpError] = useState('');

  const validatePhoneNumber = useCallback(phone => {
    if (!phone || phone.length < 7) {
      setPhoneError('Phone number must be at least 7 digits');
      return false;
    }
    if (phone.length > 15) {
      setPhoneError('Phone number cannot exceed 15 digits');
      return false;
    }
    setPhoneError('');
    return true;
  }, []);

  const handleSendOtp = useCallback(async () => {
    if (!validatePhoneNumber(phoneNumber)) return;
    if (!countryCode) {
      Alert.alert('Error', 'Please select a country code');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await axios.post(`${API}user/send-otp`, {
        countryCode: countryCode.replace('+', ''),
        phone: phoneNumber,
      });

      if (response.data.success) {
        setOtpSent(true);
        setSeconds(RESEND_TIMEOUT);
        // Alert.alert('Success', 'OTP sent successfully');
      } else {
        throw new Error(response.data.message || 'Failed to send OTP');
      }
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        'Something went wrong';
      setError(errorMessage);
      Alert.alert('Error', errorMessage);
    } finally {
      setLoading(false);
    }
  }, [phoneNumber, countryCode, validatePhoneNumber]);

  // const handleSendOtp = async () => {
  //   if (phoneNumber.length < 7 || phoneNumber.length > 15) {
  //     setError('Please enter a valid phone number');
  //     return;
  //   }
  //   setLoading(true);
  //   setError('');
  //   try {
  //     const response = await axios.post(API + 'user/send-otp', {
  //       countryCode,
  //       phone: phoneNumber,
  //     });
  //     if (response.data.success) {
  //       setOtpSent(true);
  //       setSeconds(60);
  //     } else {
  //       setError(
  //         response.data.message || 'Failed to send OTP. Please try again.',
  //       );
  //       setOtpSent(false);
  //     }
  //   } catch (err) {
  //     setError(
  //       err.response?.data?.message || 'Failed to send OTP. Please try again.',
  //     );
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const login = async () => {
    if (!phoneNumber || !countryCode || !fullName || !email || !dob || !otp)
      return Alert.alert('All Fields Are Required');

    setLoading(true);
    setError('');

    try {
      const res = await axios.post(API + 'user/register', {
        fullName,
        email,
        countryCode,
        phone: phoneNumber,
        otp,
        dob: dob.apiDate,
      });

      if (res?.data.success) {
        await logedin(res.data.token);
        dispatch(setToken(res.data.token));
        dispatch(setUser(res.data.user));
      } else {
        Alert.alert('Something Went wrong');
      }
    } catch (error) {
      Alert.alert(error.response.data.message);
    }
  };
}
