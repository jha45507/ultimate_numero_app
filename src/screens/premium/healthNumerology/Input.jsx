import { StyleSheet, Text, View } from 'react-native';
import React, { useRef, useState } from 'react';
import axios from 'axios';
import Wrapper from '../../Wrapper';
import { Number_Input } from '../../../common/Number_Input';
import { Button, PremiumText } from '../../../common/input';
import { userToken } from '../../../utils/userToken';
import { API } from '@env';
import { Para } from '../../../common/TestTag';
import { moderateScale, scale } from 'react-native-size-matters';
import { Warning } from '../../../common/UsingChaldeanSystemDisclaimer';
import { Colors } from '../../../common/color';

const HealthNumerologyInput = ({ navigation }) => {
  const [name, setName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [errorDob, setErrorDob] = useState('');
  const [errorName, setErrorName] = useState('');
  const dobRef = useRef(null);
  const nameRef = useRef(null);

  const handleInputChange = e => {
    const { name, value } = e.target;

    // Validate name input to allow only letters and spaces
    if (name === 'name') {
      const regex = /^[a-zA-Z\s]*$/;
      if (!regex.test(value)) {
        setError(
          'Please enter a valid name containing only letters and spaces.',
        );
        return;
      } else {
        setError('');
      }
    }

    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateFullName = (value, min = 2, max = 100) => {
    const regex = new RegExp(`^[a-zA-Z\\s]{${min},${max}}$`);
    return regex.test(value.trim());
  };


  const getData = async () => {
    console.log('---- VALIDATION START ----');

    setErrorName('');
    setErrorDob('');

    // STEP 1: Validate mobile

    // if (!name || !name.trim()) {
    //   setErrorName('Full Name is required');
    //   console.log('Validation Failed: Full Name missing');
    //   return;
    // }

    // ✅ Validate name
      if (!name || !name.trim()) {
          return setErrorName('Full Name is required');
      }

      if (!validateFullName(name)) {
          return setErrorName('Name must contain only letters and spaces (2-100 characters)');
      }

    if (!dateOfBirth || !dateOfBirth.apiDate) {
      setErrorDob('Date of Birth is required');
      console.log('Validation Failed: DOB missing');
      return;
    }

    // STEP 2: Validate DOB

    console.log('✔ All validations passed');

    const payload = {
      name: name.replace(/\s+/g, ' ').trim(),
      dateOfBirth: dateOfBirth.apiDate,
    };

    console.log('📤 SENDING PAYLOAD:', payload);

    try {

      const headers = await userToken();
      console.log('🔑 TOKEN HEADERS:', headers);

      const response = await axios.post(`${API}health`, payload, {
        headers,
      });

      console.log('📥 API RESPONSE:', response.data);

      if (response?.data.success) {
        // CLEAR FIELDS AFTER SUCCESS
        setName('');
        setDateOfBirth('');
        setErrorDob('');
        setErrorName('');

        dobRef.current?.blur();
        nameRef.current?.blur();

        navigation.navigate('HealthNumerologyResult', {
          data: response.data.data,
          
        });

        console.log('NAVIGATING WITH DATA:', response.data.data);
      }
    } catch (err) {
      console.log('API ERROR:', err.response?.data || err.message);
    }
  };

  return (
    <Wrapper>
      <PremiumText
        text={`Discover potential health challenges and remedies based on your name and birth date. Numerology can provide insights into your body's natural tendencies and suggest preventive measures for maintaining optimal health.`}
      />

      <Warning
        title="Health Analysis:"
        text={` We'll analyze your numerological profile to identify potential health patterns and provide personalized wellness recommendations.`}
        backgroundColor={Colors.bgBlue50}
        borderColor={Colors.borderBlue300}
        titleColor={Colors.textBlue800}
        textColor={Colors.textBlue600}
        iconColor={Colors.textBlue600}
      />

      <Number_Input
        ref={nameRef}
        label="Full Name"
        type="text"
        placeholder="Enter your full name"
        onChangeNumber={(v) => {
          const clean = v.replace(/[^a-zA-Z\s]/g, '');
          setName(clean);
        }}
        //onChangeNumber={setName}
        value={name}
        error={errorName}
        importent={true}
      />

      <Para
        style={{ marginVertical: moderateScale(1), fontSize: scale(12) }}
        text="Enter your complete bank account number (9-18 digits)"
      />

      <Number_Input
        ref={dobRef}
        label="Date of Birth"
        placeholder="YYYY-MM-DD"
        type="dob"
        importent={true}
        max={true}
        error={errorDob}
        onChangeNumber={setDateOfBirth}
        value={dateOfBirth}
      />

      <Para
        style={{ marginVertical: moderateScale(1), fontSize: scale(12) }}
        text="Select your birth date for accurate numerological analysis"
      />

      <Button text="Get Health Analysis" onPress={getData} />

      <Warning
        title="Disclaimer:"
        text=" This analysis is for informational purposes only and should not replace 
                  professional medical advice. Always consult healthcare professionals 
                  for medical concerns."
        iconName="warning-outline"
        iconType="Ionicons"
      />
    </Wrapper>
  );
};

export default HealthNumerologyInput;