// Login.js - Corrected and Optimized with proper state management and validation
import React, { useContext, useEffect, useState, useCallback, useMemo } from 'react';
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
import dayjs from 'dayjs';
import { ms } from 'react-native-size-matters';

const VALIDATION_PATTERNS = {
  fullName: {
    pattern: /^[a-zA-Z\s]{2,100}$/,
    message: 'Name must contain only letters and spaces (2-50 characters)'
  },
  email: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: 'Please enter a valid email address'
  },
};

const RESEND_TIMEOUT = 60; // 60 seconds

export default function Login({ navigation }) {
  const dispatch = useDispatch();
  const { logedin } = useContext(AuthContext);

  // Identity
  const [title] = useState('Login or Register Here!');

  // Form states
  const [phoneNumber, setPhoneNumber] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [otp, setOtp] = useState('');

  // Registration form data state
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    dob: null,
  });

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
  const [fieldErrors, setFieldErrors] = useState({});

  // Check if field is required
  const isRequiredField = useCallback((fieldName) => {
    const required = ['fullName', 'email', 'dob'];
    return required.includes(fieldName);
  }, []);

  // Get field label for error messages
  const getFieldLabel = useCallback((fieldName) => {
    const labels = {
      fullName: 'Full Name',
      email: 'Email Address',
      dob: 'Date of Birth',
    };
    return labels[fieldName] || fieldName;
  }, []);

  // Validate individual field
  const validateField = useCallback((fieldName, value) => {
    if (!value && isRequiredField(fieldName)) {
      return `${getFieldLabel(fieldName)} is required`;
    }

    if (value && VALIDATION_PATTERNS[fieldName]) {
      const { pattern, message } = VALIDATION_PATTERNS[fieldName];
      if (!pattern.test(value.toString().trim())) {
        return message;
      }
    }

    // Date validations
    if (fieldName === 'dob' && value) {
      const birthDate = dayjs(value);
      const today = dayjs();
      const age = today.diff(birthDate, 'year');

      if (birthDate.isAfter(today)) {
        return 'Date of birth cannot be in the future';
      }
      if (age > 120) {
        return 'Please enter a valid date of birth';
      }
      // if (age < 18) {
      //   return 'You must be at least 13 years old to register';
      // }
    }
    return null;
  }, [isRequiredField, getFieldLabel]);

  // Validate all fields
  const validateAllFields = useCallback(() => {
    if (userType !== 'register') return true;

    const errors = {};

    Object.keys(formData).forEach(fieldName => {
      const error = validateField(fieldName, formData[fieldName]);
      if (error) {
        errors[fieldName] = error;
      }
    });

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }, [formData, validateField, userType]);

  // Handle field change with validation
  const handleFieldChange = useCallback((fieldName, value) => {
    setFormData(prev => ({ ...prev, [fieldName]: value }));

    // Clear error for this field and validate
    const error = validateField(fieldName, value);
    setFieldErrors(prev => ({
      ...prev,
      [fieldName]: error
    }));
  }, [validateField]);

  // Validation functions
  const validatePhoneNumber = useCallback((phone) => {
    if (!phone || phone.length < 7) {
      setPhoneError('Phone number must be at least 7 digits');
      return false;
    }
    if (phone.length > 15) {
      setPhoneError('Phone number cannot exceed 15 digits');
      return false;
    }
    // Additional validation for Indian mobile numbers if country code is +91
    if (countryCode === '+91' && (!/^[6-9]\d{9}$/.test(phone))) {
      setPhoneError('Please enter a valid Indian mobile number');
      return false;
    }
    setPhoneError('');
    return true;
  }, [countryCode]);

  // API functions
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
        setUserType(response.data.type || 'login');
        setOtpSent(true);
        setSeconds(RESEND_TIMEOUT);
        Alert.alert('Success', 'OTP sent successfully!');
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
      console.log(data)
      if (data?.success) {
        dispatch(setUser(data.user));
        dispatch(setToken(token));
      }
    } catch (error) {
      console.log('Authentication failed:', error);
      await AsyncStorage.removeItem('token');
    }
  }, [dispatch]);

  const handleLogin = useCallback(async () => {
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
        Alert.alert('Success', 'Login successful!');
        return true;
      } else {
        Alert.alert('Error', response.data.message || 'Login failed');
        return false;
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Something went wrong';
      Alert.alert('Error', errorMessage);
      return false;
    }
  }, [countryCode, phoneNumber, otp, logedin, dispatch]);

  const handleRegister = useCallback(async () => {
    if (!validateAllFields()) {
      Alert.alert('Validation Error', 'Please fix all field errors before submitting.');
      return false;
    }

    try {
      const response = await axios.post(`${API}user/register`, {
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        countryCode,
        phone: phoneNumber,
        otp,
        dob: formData.dob?.apiDate,
        //dob: formData.dob?.apiDate || formData.dob,
      });
      console.log("Check register-payload",response);

      if (response.data.success) {
        await logedin(response.data.token);
        dispatch(setToken(response.data.token));
        dispatch(setUser(response.data.user));
        Alert.alert('Success', 'Registration successful!');
        return true;
      } else {
        Alert.alert('Error', response.data.message || 'Registration failed');
        return false;
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Something went wrong';
      Alert.alert('Error', errorMessage);
      return false;
    }
  }, [formData, phoneNumber, otp, countryCode, logedin, dispatch, validateAllFields]);

  // Main submit function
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

    let success = false;

    if (userType === 'login') {
      success = await handleLogin();
    } else if (userType === 'register') {
      success = await handleRegister();
    }

    setLoading(false);
  }, [phoneNumber, countryCode, otp, userType, validatePhoneNumber, handleLogin, handleRegister]);

  // Utility functions
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    setError('');
    setPhoneError('');
    setOtpError('');
    setOtpSent(false);
    setOtp('');
    setSeconds(0);
    setFormData({
      fullName: '',
      email: '',
      dob: null,
    });
    setFieldErrors({});
    setUserType('');

    await authenticate();
    setRefreshing(false);
  }, [authenticate]);

  const handleEditNumber = useCallback(() => {
    setOtpSent(false);
    setOtp('');
    setSeconds(0);
    setError('');
    setOtpError('');
    setFormData({
      fullName: '',
      email: '',
      dob: null,
    });
    setFieldErrors({});
    setUserType('');
  }, []);

  const handleOtpChange = useCallback((text) => {
    setOtp(text);
    if (otpError) setOtpError('');
  }, [otpError]);

  const handlePhoneChange = useCallback((phone) => {
    setPhoneNumber(phone);
    if (phoneError) setPhoneError('');
  }, [phoneError]);

  const handleCountryCodeChange = useCallback((code) => {
    setCountryCode(code);
    if (phoneError) setPhoneError('');
  }, [phoneError]);

  // Computed values
  const buttonDisabled = useMemo(() => seconds > 0, [seconds]);
  const isSubmitDisabled = useMemo(() => {
    if (otp.length !== 6) return true;
    if (userType === 'register') {
      return !formData.fullName || !formData.email || !formData.dob;
    }
    return false;
  }, [otp, userType, formData]);

  const isSendOtpDisabled = useMemo(() =>
    phoneNumber.length < 7 || phoneNumber.length > 15 || loading,
    [phoneNumber, loading]
  );

  // Effects
  useEffect(() => {
    let timer;
    if (seconds > 0) {
      timer = setInterval(() => {
        setSeconds(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [seconds]);

  useEffect(() => {
    authenticate();
  }, [authenticate]);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        if (otpSent) {
          handleEditNumber();
          return true;
        }
        return false;
      },
    );

    return () => backHandler.remove();
  }, [otpSent, handleEditNumber]);

  // Clear success message after some time
  useEffect(() => {
    let timer;
    if (error && !error.toLowerCase().includes('error')) {
      timer = setTimeout(() => {
        setError('');
      }, 3000);
    }
    return () => clearTimeout(timer);
  }, [error]);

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
            marginBottom: 10,
          }}
        >
          <Text style={{ color: 'green', fontWeight: '500', fontSize: fs.s }}>
            OTP Sent{'   '}
          </Text>
          <TouchableOpacity onPress={handleEditNumber} activeOpacity={0.7}>
            <Text
              style={{
                color: Colors.primary,
                fontSize: fs.s,
                fontWeight: '500',
              }}
            >
              Edit Number
            </Text>
          </TouchableOpacity>
        </View>
      )}

      <Phone_Number
        country={handleCountryCodeChange}
        onChangeNumber={handlePhoneChange}
        value={phoneNumber}
        error={phoneError}
        disabled={otpSent ? false : true}
      />

      {otpSent && (
        <>
          <OtpInput
            numberOfDigits={6}
            focusColor={Colors.primary}
            onTextChange={handleOtpChange}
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
            style={[
              Styles.resendButton,
              {
                opacity: buttonDisabled ? 0.5 : 1,
              }
            ]}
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
                onChangeNumber={(value) => handleFieldChange('fullName', value)}
                placeholder="Enter Your Full Name"
                value={formData.fullName}
                label="Full Name"
                importent={true}
                error={fieldErrors.fullName}
                type="text"
              />
              <Number_Input
                onChangeNumber={(value) => handleFieldChange('email', value)}
                placeholder="Enter Your Email"
                value={formData.email}
                type="email"
                label="Email Address"
                importent={true}
                error={fieldErrors.email}
              />
              <Number_Input
                placeholder="Enter Your Real Date Of Birth"
                type="dob"
                label="Date Of Birth"
                //value={formData.dob}
                // value={formData.dob ? dayjs(formData.dob.apiDate || formData.dob).format("DD-MM-YYYY") : ''}
                // onChangeNumber={(value) => handleFieldChange('dob', value)}
                value={formData.dob}
                onChangeNumber={(date) => handleFieldChange('dob', date)}
                importent={true}
                error={fieldErrors.dob}
                max={true}
              />
            </>
          )}
        </>
      )}

      {error && (
        <Text style={[
          Styles.errorText,
          {
            textAlign: 'center',
            marginVertical: 10,
          }
        ]}>
          {error}
        </Text>
      )}

      {loading ? (
        <Loading />
      ) : otpSent ? (
        <Button
          text={userType === 'register' ? 'REGISTER' : 'LOGIN'}
          onPress={submit}
          disabled={isSubmitDisabled}
        />
      ) : (
        <Button
          text="SEND OTP"
          disabled={isSendOtpDisabled}
          onPress={handleSendOtp}
          containerStyle={{marginTop: ms(15),}}
        />
      )}
    </Wrap>
  );
}