// Login.js - Corrected and Optimized with proper state management and validation
import React, { useContext, useEffect, useState, useCallback, useMemo,useRef, } from 'react';
import {
  Text,
  TouchableOpacity,
  Alert,
  RefreshControl,
  BackHandler,
  View,
  Linking,
  StyleSheet,
  PermissionsAndroid, Platform 
} from 'react-native';
import { Button, Loading, LoginButton } from '../../common/input';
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
import { moderateScale, ms, verticalScale } from 'react-native-size-matters';
import CommonButton from '../../common/commonBtn';
import { validatePhoneNumberIntl } from '../../utils/phoneValidator';
import DropDownPicker from 'react-native-dropdown-picker';
import messaging from '@react-native-firebase/messaging';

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

const ResendOtpButton = ({ onResend }) => {
  const [seconds, setSeconds] = useState(RESEND_TIMEOUT);
  const [timerStarted, setTimerStarted] = useState(false);

  useEffect(() => {
    if (!timerStarted) {
      setTimerStarted(true);
    }

    let interval;
    if (seconds > 0) {
      interval = setInterval(() => {
        setSeconds((prev) => prev - 1);
      }, 1000);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [seconds, timerStarted]);

  const buttonDisabled = seconds > 0;

  return (
    <TouchableOpacity
      onPress={onResend}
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
  );
};

export default function Login({ navigation }) {
  const dispatch = useDispatch();
  const { logedin } = useContext(AuthContext);
  const otpRef = useRef(null);
  // Identity
  const [title] = useState('Login or Register Here!');

  // Form states
  const [phoneNumber, setPhoneNumber] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [otp, setOtp] = useState('');

  // const [heardAbout, setHeardAbout] = useState(null);
  const [openHeardAbout, setOpenHeardAbout] = useState(false);

  const [heardAboutItems, setHeardAboutItems] = useState([
    { label: 'Google', value: 'google' },
    { label: 'Customer Support', value: 'customer-support' },
    { label: 'Social Media', value: 'social-media' },
    { label: 'Friend', value: 'friend' },
    { label: 'Family', value: 'family' },
    { label: 'Other', value: 'other' },
  ]);

  // Registration form data state
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    dob: '',
    password: '',
    hearAboutUs: '',
  });

  // UI states
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [loginMode, setLoginMode] = useState('otp'); // 'otp' | 'password'
  const [timerKey, setTimerKey] = useState(0);


  // Validation states
  const [phoneError, setPhoneError] = useState('');
  const [otpError, setOtpError] = useState('');
  const [userType, setUserType] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  
 useEffect(() => {
    requestUserPermission();
  }, []);
  const requestUserPermission = async () => {
    try {
      if (Platform.OS === 'android') {
        // Android 13+ (API 33+)
        if (Platform.Version >= 33) {
          const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
            {
              title: 'Notification Permission',
              message: 'Allow JC Numero App to send you notifications?',
              buttonPositive: 'Allow',
              buttonNegative: 'Deny',
            }
          );
  
          console.log('Android permission result:', granted);
  
          if (granted === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
            // User ne permanently deny kiya — settings mein bhejna padega
            Linking.openSettings();
          }
        }
  
        // Firebase ke liye bhi request karo
        await messaging().requestPermission();
  
      } else if (Platform.OS === 'ios') {
        // iOS permission
        const authStatus = await messaging().requestPermission({
          alert: true,       // Notification banner
          badge: true,       // App icon badge
          sound: true,       // Sound
          announcement: false,
          carPlay: false,
          criticalAlert: false,
          provisional: false, // true karo agar silently allow chahiye pehle
        });
  
        console.log('iOS permission status:', authStatus);

        const enabled =
          authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
          authStatus === messaging.AuthorizationStatus.PROVISIONAL;

        if (!enabled) {
          console.warn('Permission denied');
          Linking.openSettings();
        }
  
        // if (authStatus === messaging.AuthorizationStatus.DENIED) {
        //   // iOS pe deny ke baad settings mein bhejna padega
        //   Linking.openSettings();
        // }
      }
  
    } catch (error) {
      console.error('Permission error:', error);
    }
  };


  const handleForgotPassword = useCallback(() => {
    const url = 'https://www.jcchaudhry.com/numerology/updatepassword';

    Linking.canOpenURL(url).then((supported) => {
      if (supported) {
        Linking.openURL(url);
      } else {
        Alert.alert('Error', 'Cannot open this link');
      }
    });
  }, []);

  const isPasswordValid = useMemo(() => {
  if (!formData.password) return false;
  if (formData.password.startsWith(' ')) return false;
  if (formData.password.length < 6) return false;
  if (formData.password.length > 25) return false;
  if (phoneError) return false;
  if (!phoneNumber) return false;

  return true;
}, [formData.password, phoneNumber, phoneError]);




  const handlePasswordLogin = useCallback(async () => {
  // if (!validatePhoneNumber(phoneNumber)) return false;
    if (!validatePhoneNumber(phoneNumber)) {
    return false;
  }

  if (!formData.password) {
    setFieldErrors(prev => ({
      ...prev,
      password: 'Password is required'
    }));
    return false;
  }

  try {
    const response = await axios.post(`${API}user/login-password`, {
      countryCode: countryCode.replace('+', ''),
      phone: phoneNumber,
      password: formData.password,
    });

    if (response.data.success) {
      await logedin(response.data.token);
      // navigation.replace('Drawer');
      dispatch(setToken(response.data.token));
      dispatch(setUser(response.data.user));
      navigation.replace('Drawer');
      Alert.alert('Success', 'Login successful!');
      return true;
    } else {
      Alert.alert('Error', response.data.message || 'Login failed');
      return false;
    }
  } catch (error) {
    const errorMessage =
      error?.response?.data?.message || 'Something went wrong';
    Alert.alert('Error', errorMessage);
    return false;
  }
}, [phoneNumber, formData.password, countryCode, logedin, dispatch, validatePhoneNumber]);


  // Check if field is required
  const isRequiredField = useCallback((fieldName) => {
    const required = ['fullName', 'email', 'dob', 'password','hearAboutUs'];
    return required.includes(fieldName);
  }, []);

  // Get field label for error messages
  const getFieldLabel = useCallback((fieldName) => {
    const labels = {
      fullName: 'Full Name',
      email: 'Email Address',
      dob: 'Date of Birth',
      password: 'Password',
      hearAboutUs: 'Where did you hear about us',
    };
    return labels[fieldName] || fieldName;
  }, []);

  // Validate individual field
  const validateField = useCallback((fieldName, value) => {
    if (!value && isRequiredField(fieldName)) {
      return `${getFieldLabel(fieldName)} is required`;
    }

    if (fieldName === 'hearAboutUs') {
  if (!value || value === '') return 'Please select where you heard about us';
}

     // 🔹 PASSWORD VALIDATION
  if (fieldName === 'password') {
    if (!value) return 'Password is required';

    if (value.startsWith(' ')) {
      return 'Password cannot start with space';
    }

// 🔹 Remove ALL spaces for length calculation
  const trimmedEndValue = value.replace(/\s/g, '');

    if (trimmedEndValue.length > 25) {
      return 'Password cannot exceed 25 characters';
    }

    if (trimmedEndValue.length < 6) {
      return 'Password must be at least 6 characters (excluding spaces)';
    }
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

  const result = validatePhoneNumberIntl(
    countryCode,
    phone
  );

  if (!result.isValid) {

    setPhoneError(
      result.error ||
      `Invalid phone number`
    );

    return false;
  }

  setPhoneError("");

  return true;

}, [countryCode]);
  // const validatePhoneNumber = useCallback((phone) => {
  //   const result = validatePhoneNumberIntl(
  //     countryCode,
  //         phone
  //       );

  //       if (!result.isValid) {

  //         setPhoneError(
  //           result.error ||
  //           `Invalid phone number`
  //         );

  //         return false;
  //       }

  //       setPhoneError("");

  //       return true;

  // }, [countryCode]);
  // const validatePhoneNumber = useCallback((phone) => {
  //   if (!phone || phone.length < 7) {
  //     setPhoneError('Phone number must be at least 7 digits');
  //     return false;
  //   }
  //   if (phone.length > 15) {
  //     setPhoneError('Phone number cannot exceed 15 digits');
  //     return false;
  //   }
  //   // Additional validation for Indian mobile numbers if country code is +91
  //   if (countryCode === '+91' && (!/^[6-9]\d{9}$/.test(phone))) {
  //     setPhoneError('Please enter a valid Indian mobile number');
  //     return false;
  //   }
  //   setPhoneError('');
  //   return true;
  // }, [countryCode]);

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
        setTimerKey(prev => prev + 1);   // Reset timer
        //setSeconds(RESEND_TIMEOUT);
        Alert.alert('Success', 'OTP sent successfully!');
      } else {
        throw new Error(response.data.message || 'Failed to send OTP');
      }
    } catch (error) {
      const errorMessage =
        error?.response?.data?.message ||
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
        // navigation.replace('Drawer');  
        dispatch(setToken(response.data.token));
        dispatch(setUser(response.data.user));
        navigation.replace('Drawer');  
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
      const url = `${API}user/register`;
      console.log("Check register-url",url);
      const response = await axios.post(url, {
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        countryCode,
        phone: phoneNumber,
        otp,
        dob: formData.dob?.apiDate,
        password: formData.password,
        hearAboutUs: formData.hearAboutUs, 
        //dob: formData.dob?.apiDate || formData.dob,
      });
      console.log("Check register-payload",response);

      if (response.data.success) {
        await logedin(response.data.token);
        dispatch(setToken(response.data.token));
        dispatch(setUser(response.data.user));
        navigation.replace('Drawer');
      //  Alert.alert(
      //   'Success',
      //   'Registration successful!',
      //   [
      //     {
      //       text: 'OK',
      //       onPress: () => {
      //         navigation.replace('Drawer'); // ✅ navigates to main app after registration
      //       },
      //     },
      //   ],
      //   { cancelable: false }
      // );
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
  // const submit = useCallback(async () => {
  //   if (!validatePhoneNumber(phoneNumber)) return;
  //   if (!countryCode) {
  //     Alert.alert('Error', 'Please select a country code');
  //     return;
  //   }
  //   if (!otp || otp.length !== 6) {
  //     setOtpError('Please enter valid 6-digit OTP');
  //     return;
  //   }

  //   setLoading(true);
  //   setError('');
  //   setOtpError('');

  //   let success = false;

  //   if (userType === 'login') {
  //     success = await handleLogin();
  //   } else if (userType === 'register') {
  //     success = await handleRegister();
  //   }

  //   setLoading(false);
  // }, [phoneNumber, countryCode, otp, userType, validatePhoneNumber, handleLogin, handleRegister]);
  const submit = useCallback(async () => {
  if (!validatePhoneNumber(phoneNumber)) return;

  if (!countryCode) {
    Alert.alert('Error', 'Please select a country code');
    return;
  }

  setLoading(true);
  setError('');
  setOtpError('');

  let success = false;

  // 🔹 PASSWORD LOGIN FLOW
  if (loginMode === 'password') {

    if (!formData.password) {
      setFieldErrors(prev => ({
        ...prev,
        password: 'Password is required'
      }));
      setLoading(false);
      return;
    }

    success = await handlePasswordLogin();
  }

  // 🔹 OTP LOGIN / REGISTER FLOW (YOUR ORIGINAL LOGIC)
  else {

    if (!otp || otp.length !== 6) {
      setOtpError('Please enter valid 6-digit OTP');
      setLoading(false);
      return;
    }

    if (userType === 'login') {
      success = await handleLogin();
    } 
    else if (userType === 'register') {
      success = await handleRegister();
    }
  }

  setLoading(false);

}, [
  loginMode,
  phoneNumber,
  countryCode,
  otp,
  userType,
  formData.password,
  validatePhoneNumber,
  handleLogin,
  handleRegister,
  handlePasswordLogin,
]);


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
      password: '',
      hearAboutUs: '',
    });
    setFieldErrors({});
    setUserType('');
    setTimerKey(0);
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
      password: '',
    });
    setFieldErrors({});
    setUserType('');
    setTimerKey(0);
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
      return (
      !formData.fullName ||
      !formData.email ||
      !formData.dob ||
      !formData.password ||
      !formData.hearAboutUs  // ← ADD THIS
    );
      //return !formData.fullName || !formData.email || !formData.dob;
    }
    return false;
  }, [otp, userType, formData]);

  const isSendOtpDisabled = useMemo(() =>
    phoneNumber.length < 7 || phoneNumber.length > 15 || loading,
    [phoneNumber, loading]
  );

  // Effects
  // useEffect(() => {
  //   let timer;
  //   if (seconds > 0) {
  //     timer = setInterval(() => {
  //       setSeconds(prev => prev - 1);
  //     }, 1000);
  //   }
  //   return () => clearInterval(timer);
  // }, [seconds]);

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
      {/* {otpSent && ( */}
      {otpSent && loginMode === 'otp' && (
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'flex-end',
            alignItems: 'center',
            marginBottom: 10,
          }}
        >
          <Text style={{ color: 'green', fontWeight: '500', fontSize: fs.s }}>
            {/* OTP Sent{'   '} */}
            {`OTP Sent   `}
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

      {/* <Phone_Number
        country={handleCountryCodeChange}
        onChangeNumber={handlePhoneChange}
        value={phoneNumber}
        error={phoneError}
        disabled={!otpSent}
        //disabled={otpSent ? false : true}
      /> */}
      <View>
        <Phone_Number
          country={handleCountryCodeChange}
          onChangeNumber={handlePhoneChange}
          value={phoneNumber}
          error={''} // prevent internal error shifting
          disabled={!otpSent}
        />

        {/* Fixed error space */}
        <View >
          {phoneError ? (
            <Text
              style={{
                color: 'red',
                fontSize: 12,
                marginLeft: 5,
              }}
            >
              {phoneError}
            </Text>
          ) : null}
        </View>
      </View>

      {loginMode === 'password' && (
      <>
        <Number_Input
          onChangeNumber={(value) =>
            handleFieldChange('password', value)
          }
          placeholder="Enter Your Password"
          value={formData.password}
          type="password"
          label="Password"
          importent={true}
          error={fieldErrors.password}
          maxLength={25}
          style={{marginVertical: verticalScale(0),}}
        />
         <TouchableOpacity
              onPress={handleForgotPassword}
              activeOpacity={0.7}
              style={{
                alignSelf: 'flex-end',
                marginTop: 10,
              }}
            >
              <Text
                style={{
                  color: Colors.primary,
                  fontSize: fs.s,
                  fontWeight: '500',
                }}
              >
                Forgot Password?
              </Text>
            </TouchableOpacity>

        {/* <TouchableOpacity
          onPress={() => {
            setLoginMode('otp');
            setFormData(prev => ({ ...prev, password: '' }));
          }}
          style={{ alignSelf: 'center', marginTop: 10 }}
        >
          <Text style={{ color: Colors.primary }}>
            Login with OTP instead
          </Text>
        </TouchableOpacity> */}
      </>
    )}

      {/* {otpSent && ( */}
      {loginMode === 'otp' && otpSent && (
        <>
          <OtpInput
            ref={otpRef}          //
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
          {/* <ResendOtpButton key={timerKey} onResend={handleSendOtp} /> */}
          <ResendOtpButton
            key={timerKey}
            onResend={() => {
              setOtp('');
              otpRef.current?.clear();   // ← visually clears the OTP boxes
              handleSendOtp();
            }}
          />

          {/* <TouchableOpacity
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
          </TouchableOpacity> */}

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

              <Number_Input
                onChangeNumber={(value) => handleFieldChange('password', value)}
                placeholder="Enter Your password"
                value={formData.password}
                type="password"
                label="Password"
                importent={true}
                maxLength={25}
                error={fieldErrors.password}
              />
              <Text style={[Styles.label,{marginBottom:0,marginTop:10}]}>Where did you hear about us?</Text>
              <View style={[styles.dropdownWrapper]}>
              <DropDownPicker
                open={openHeardAbout}
                value={formData.hearAboutUs}
                items={heardAboutItems}
                setOpen={setOpenHeardAbout}
                setValue={(callback) => {
                  const val = typeof callback === 'function'
                    ? callback(formData.hearAboutUs)
                    : callback;
                  handleFieldChange('hearAboutUs', val);
                }}
                setItems={setHeardAboutItems}
                placeholder="Select an option"
                style={[
                  styles.dropdown,
                  fieldErrors.hearAboutUs ? { borderColor: 'red' } : {},
                ]}
                dropDownContainerStyle={styles.dropDownContainer}
                textStyle={styles.text}
                listMode="SCROLLVIEW"
                dropDownDirection="TOP"
                zIndex={1000}
                zIndexInverse={3000}
                autoScroll={false}
                keyboardShouldPersistTaps="handled"
              />
              {fieldErrors.hearAboutUs ? (
            <Text style={{ color: 'red', fontSize: 12, marginLeft: 5, marginTop: 4 }}>
              {fieldErrors.hearAboutUs}
            </Text>
          ) : null}
            </View>
            </>
          )}
        </>
      )}

      {error ? (
        <Text style={[
          Styles.errorText,
          {
            textAlign: 'center',
            marginVertical: 10,
          }
        ]}>
          {error}
        </Text>
      ):null}

      {/* {loading ? (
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
      )} */}
      {loading ? (
      <Loading />
    ) : loginMode === 'password' ? (
      // <Button
      //   text="SUBMIT"
      //   onPress={submit}
      //   containerStyle={{ marginTop: ms(15) }}
      // />
      <>
    <Button
      text="SUBMIT"
      onPress={submit}
      disabled={!isPasswordValid}
      containerStyle={{ marginTop: ms(15) }}
    />

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginVertical: 15,
          }}
        >
          {/* Left Line */}
          <View
            style={{
              flex: 1,
              height: 1,
              backgroundColor: '#ccc',
            }}
          />

          {/* OR Text */}
          <Text
            style={{
              marginHorizontal: 10,
              fontWeight: '700',
              color: '#555',
            }}
          >
            OR
          </Text>

          {/* Right Line */}
          <View
            style={{
              flex: 1,
              height: 1,
              backgroundColor: '#ccc',
            }}
          />
        </View>

    {/* 🔹 Login with OTP Instead (Below Submit) */}
    <TouchableOpacity
      onPress={() => {
        setLoginMode('otp');
        setFormData(prev => ({ ...prev, password: '' }));
      }}
      activeOpacity={0.7}
      style={{
        alignSelf: 'center',
        //marginTop: 15,
      }}
    >
      <Text
        style={{
          color: Colors.primary,
          fontWeight: '600',
        }}
      >
        Login with OTP instead
      </Text>
    </TouchableOpacity>
  </>
    ) : otpSent ? (
      <Button
        text={userType === 'register' ? 'REGISTER' : 'LOGIN'}
        onPress={submit}
        disabled={isSubmitDisabled}
        containerStyle={{marginBottom:20}}
      />
    ) : (
      <>
        <Button
          text="SEND OTP"
          disabled={isSendOtpDisabled}
          onPress={handleSendOtp}
          containerStyle={{ marginTop: ms(15) }}
        />

        {/* 🔹 OR SECTION */}
        {/* <Text
          style={{
            textAlign: 'center',
            marginVertical: 15,
            fontWeight: '600',
          }}
        >
          OR
        </Text> */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginVertical: 15,
          }}
        >
          {/* Left Line */}
          <View
            style={{
              flex: 1,
              height: 1,
              backgroundColor: '#ccc',
            }}
          />

          {/* OR Text */}
          <Text
            style={{
              marginHorizontal: 10,
              fontWeight: '700',
              color: '#555',
            }}
          >
            OR
          </Text>

          {/* Right Line */}
          <View
            style={{
              flex: 1,
              height: 1,
              backgroundColor: '#ccc',
            }}
          />
        </View>


        <TouchableOpacity
          onPress={() => setLoginMode('password')}
          activeOpacity={0.7}
          style={{ alignSelf: 'center' }}
        >
          <Text
            style={{
              color: Colors.primary,
              fontWeight: '600',
            }}
          >
            Login with Password
          </Text>
        </TouchableOpacity>
        {/* <CommonButton
          title="Login with Password"
          onPress={() => setLoginMode('password')}
          style={{ marginTop: ms(0),marginBottom: 0, }}
        /> */}
      </>
    )}

    </Wrap>
  );
}

const styles = StyleSheet.create({
  dropdownWrapper: {
    width: '100%',
    marginTop: ms(12),
  },
  dropdown: {
    borderColor: '#D1D5DB', // gray-300
    borderRadius: 8,
    paddingHorizontal: 8,
    backgroundColor: '#fff',
    height: moderateScale(44),
  },
  dropDownContainer: {
    borderColor: '#D1D5DB',
    borderRadius: 8,
    backgroundColor: '#fff',
  },
 text: {
    fontSize: ms(14),
    color: Colors.text,
  },  
});