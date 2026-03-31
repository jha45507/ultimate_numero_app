import { StyleSheet, Text, View } from 'react-native';
import React, { useRef, useState } from 'react';
import { Button, PremiumText } from '../../../../common/input';
import Wrapper from '../../../Wrapper';
import { Number_Input } from '../../../../common/Number_Input';
import { moderateScale, ms, scale } from 'react-native-size-matters';
import axios from 'axios';
import { Para } from '../../../../common/TestTag';
import { userToken } from '../../../../utils/userToken';
import { API } from '@env';

const MobileInput = ({ navigation }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [error, setError] = useState('');
  const [error1, setError1] = useState('');
  const dobRef = useRef(null);
  const phoneRef = useRef(null);
  const [loading, setLoading] = useState(false);

  const handlePhoneNumberChange = value => {
    const regex = /^\d{0,10}$/;
    if (regex.test(value)) {
      setPhoneNumber(value);
    }
  };

  const getData = async () => {
    if (loading) return;
    console.log('---- VALIDATION START ----');

   
    setError('');
    setError1('');

    // STEP 1: Validate mobile
    if (!dateOfBirth || !dateOfBirth.apiDate) {
      setError('Date of Birth is required');
      console.log('Validation Failed: DOB missing');
      return;
    }

    if (!phoneNumber) {
      setError1('Mobile number is required');
      console.log('Validation Failed: Mobile number missing');
      return;
    }

    if (phoneNumber.length !== 10) {
      setError1('Mobile number must be 10 digits');
      console.log('alidation Failed: Mobile number not 10 digits');
      return;
    }

    // STEP 2: Validate DOB

    console.log('✔ All validations passed');

    const payload = {
      mobileNumber: phoneNumber,
      dateOfBirth: dateOfBirth.apiDate, 
    };

    console.log('📤 SENDING PAYLOAD:', payload);

    try {
      setLoading(true);
      const headers = await userToken();
      console.log('🔑 TOKEN HEADERS:', headers);

      const response = await axios.post(
        `${API}mobileNumber/existing`,
        payload,
        { headers },
      );

      console.log('📥 API RESPONSE:', response.data);

      if (response.data?.success) {
        // CLEAR FIELDS AFTER SUCCESS
        setPhoneNumber('');
        setDateOfBirth('');
        setError('');
        setError1('');

        dobRef.current?.blur();
        phoneRef.current?.blur();

        navigation.navigate('MobileExistingNumberResult', {
          data: response.data.data,
        });

        console.log('NAVIGATING WITH DATA:', response.data.data);
      }
    } catch (err) {
      console.log('API ERROR:', err.response?.data || err.message);
    } finally {
      setLoading(false); // ✅ always stop loading
    }
  };

  return (
    <Wrapper>
      <PremiumText text="Enter your existing mobile number to check its compatibility with your numerological profile." />

      <Number_Input
        ref={dobRef}
        label="Date of Birth"
        placeholder="DD-MM-YYYY"
        type="dob"
        importent={true}
        max={true}
        error={error}
        onChangeNumber={setDateOfBirth}
        value={dateOfBirth}
      />

      <Number_Input
        ref={phoneRef}
        label="Mobile Number"
        type="number"
        placeholder="Enter 10-digit mobile number"
        onChangeNumber={handlePhoneNumberChange}
        value={phoneNumber}
        error={error1}
        importent={true}
        max={10}
      />

      <Para
        style={{ marginVertical: moderateScale(1), fontSize: scale(12) }}
        text="Enter your mobile number without country code"
      />

      <Button text="Analyze Number" onPress={getData} loading={loading} disabled={loading} />
    </Wrapper>
  );
};

export default MobileInput;