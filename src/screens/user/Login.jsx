// Login.js - Optimized with refresh functionality and better state management
import React, { useContext, useEffect, useState, useCallback } from 'react';
import {
  Text,
  TouchableOpacity,
  Alert,
  RefreshControl,
  BackHandler,
  View,
} from 'react-native';
import { Button, LinkText, Loading } from '../../common/input';
import Phone_Number from '../../common/Phone_Number';
import Wrap from '../Wrap';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { OtpInput } from 'react-native-otp-entry';
import { Colors } from '../../common/color';
import axios from 'axios';
import { API } from '@env';
import { useDispatch } from 'react-redux';
import { setToken, setUser } from '../../store/userSlice';
import { AuthContext } from '../../functions/AuthContext';
import { Styles } from '../../styles/styles';
import { fs } from '../../common/fontSize';
import { Number_Input } from '../../common/Number_Input';

const RESEND_TIMEOUT = 60; // 60 seconds

export default function Login({ navigation }) {
  const dispatch = useDispatch();
  const { logedin } = useContext(AuthContext);

  //Identity
  const [title, setTitle] = useState('Login');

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

  // Validation states
  const [phoneError, setPhoneError] = useState('');
  const [otpError, setOtpError] = useState('');
  const [userType, setUserType] = useState('');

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
        setUserType(response.data.type);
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

  const authenticate = useCallback(async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      if (!token) return;

      const { data } = await axios.post(`${API}user/auth`, { token });
      if (data?.success) {
        // console.log(data.user)
        dispatch(setUser(data.user));
        dispatch(setToken(token));
      }
    } catch (error) {
      console.log('Authentication failed:', error);
      await AsyncStorage.removeItem('token');
    }
  }, [dispatch]);

  // Submit Function
  const submit = useCallback(async () => {
    if (!validatePhoneNumber(phoneNumber)) return;
    if (!countryCode) {
      Alert.alert('Error', 'Please select a country code');
      return;
    }
    if (!otp || otp.length !== 6) {
      setOtpError('Please enter valid 6-digit OTP');
      return;
    }

    setLoading(true);
    setError('');
    setOtpError('');

    if (userType === 'login') {
      try {
        const response = await axios.post(`${API}user/login-phone`, {
          countryCode: countryCode.replace('+', ''),
          phone: phoneNumber,
          otp: otp,
        });
        if (response.data.success) {
          await logedin(response.data.token);
          dispatch(setToken(response.data.token));
          dispatch(setUser(response.data.user));
        } else {
          setLoading(false);
          return Alert.alert(response.data.message);
          // return Alert.alert('Something Went wrong');
        }
      } catch (error) {
        setLoading(false);
        return Alert.alert('Something Went wrong');
        // return Alert.alert(error.response.data.message);
      }
    }
    else {
      // Signup Function
      if (!fullName || !email || !dob)
        return Alert.alert('All Fields Are Required');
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
          setLoading(false);
          return Alert.alert('Something Went wrong');
        }
      } catch (error) {
        setLoading(false);
        return Alert.alert(error.response.data.message);
      }
    }
  }, [phoneNumber, countryCode, otp, validatePhoneNumber, logedin, dispatch]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    setError('');
    setPhoneError('');
    setOtpError('');

    // Reset form
    setOtpSent(false);
    setOtp('');
    setSeconds(0);

    // Re-authenticate
    await authenticate();

    setRefreshing(false);
  }, [authenticate]);

  // Timer effect
  useEffect(() => {
    let timer;
    if (seconds > 0) {
      timer = setInterval(() => {
        setSeconds(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [seconds]);

  // Initial authentication
  useEffect(() => {
    authenticate();
  }, [authenticate]);

  // Back handler for Android
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        if (otpSent) {
          setOtpSent(false);
          setOtp('');
          setSeconds(0);
          setError('');
          setOtpError('');
          return true;
        }
        return false;
      },
    );

    return () => backHandler.remove();
  }, [otpSent]);

  const buttonDisabled = seconds > 0;

  return (
    <Wrap
      heading={title}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {otpSent && (
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'flex-end',
            alignItems: 'center',
          }}
        >
          <Text style={{ color: 'green', fontWeight: 500, fontSize: fs.s }}>
            OTP Sent{'   '}
          </Text>
          <TouchableOpacity
            onPress={() => (setOtpSent(false), setOtp(''))}
            style={{}}
          >
            <Text
              style={{
                color: Colors.primary,
                fontSize: fs.s,
                fontWeight: 500,
              }}
            >
              Edit Number
            </Text>
          </TouchableOpacity>
        </View>
      )}

      <Phone_Number
        country={setCountryCode}
        onChangeNumber={setPhoneNumber}
        value={phoneNumber}
        error={phoneError}
        disabled={otpSent ? false : true}
      />

      {otpSent && (
        <>
          <OtpInput
            numberOfDigits={6}
            focusColor={Colors.primary}
            onTextChange={text => {
              setOtp(text);
              setOtpError('');
            }}
            onFilled={setOtp}
            theme={{
              containerStyle: Styles.otpContainer,
              pinCodeContainerStyle: Styles.otpPinContainer,
              focusedPinCodeContainerStyle: Styles.otpFocusedContainer,
            }}
          />

          {otpError && <Text style={Styles.errorText}>{otpError}</Text>}

          <TouchableOpacity
            onPress={handleSendOtp}
            disabled={buttonDisabled}
            style={Styles.resendButton}
            activeOpacity={0.7}
          >
            <Text
              style={[
                Styles.resendText,
                { color: buttonDisabled ? Colors.secondary : Colors.primary },
              ]}
            >
              {buttonDisabled ? `RESEND OTP (${seconds}s)` : 'RESEND OTP'}
            </Text>
          </TouchableOpacity>

          {userType === 'register' && (
            <>
              <Number_Input
                onChangeNumber={setFullName}
                placeholder="Enter Your Full Name"
                value={fullName}
                label="Full Name"
              />
              <Number_Input
                onChangeNumber={setEmail}
                placeholder="Enter Your Email"
                value={email}
                type="email"
                label="Email Address"
              />

              <Number_Input
                placeholder="Enter Your Real Date Of Birth"
                type="dob"
                label="Date Of Birth"
                value={dob.displayDate}
                onChangeNumber={setDob}
              />
            </>
          )}
        </>
      )}

      {error && <Text style={Styles.errorText}>{error}</Text>}

      {loading ? (
        <Loading />
      ) : otpSent ? (
        <Button text="LOGIN" onPress={submit} disabled={otp.length !== 6} />
      ) : (
        <Button
          text="SEND OTP"
          disabled={phoneNumber.length < 7 || phoneNumber.length > 15}
          onPress={handleSendOtp}
        />
      )}

      {title === 'Login' ? (
        <LinkText
          text="New here?"
          text1="Create Account"
          onPress={() => setTitle('Create Account')}
        />
      ) : (
        <LinkText
          text="Already have an account?"
          text1="Login"
          onPress={() => setTitle('Login')}
        />
      )}
    </Wrap>
  );
}
