import { StyleSheet, Text, View } from 'react-native';
import React, { useRef, useState } from 'react';
import { Button, PremiumText } from '../../../../common/input';
import Wrapper from '../../../Wrapper';
import { Number_Input } from '../../../../common/Number_Input';
import axios from 'axios';
import { userToken } from '../../../../utils/userToken';
import { API } from '@env';

const InvestmentInput = ({ navigation }) => {
  const [name, setName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [errorDob, setErrorDob] = useState('');
  const [errorName, setErrorName] = useState('');
  const [loading, setLoading] = useState(false);
  const dobRef = useRef(null);
  const nameRef = useRef(null);

  const validateFullName = (value, min = 2, max = 100) => {
    const regex = new RegExp(`^[a-zA-Z\\s]{${min},${max}}$`);
    return regex.test(value.trim());
  };


  const getData = async () => {
    if (loading) return;
    console.log('---- VALIDATION START ----');
    
    setErrorName('');
    setErrorDob('');
    

    // STEP 1: Validate mobile

    //  if (!name || !name.trim()) {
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
      setLoading(true);
      const headers = await userToken();
      console.log('🔑 TOKEN HEADERS:', headers);

      const response = await axios.post(`${API}financial/investment`, payload, {
        headers,
      });

      console.log('📥 API RESPONSE:', response.data);

      if (response.data?.success) {
        // CLEAR FIELDS AFTER SUCCESS
        setName('');
        setDateOfBirth('');
        setErrorDob('');
        setErrorName('');

        dobRef.current?.blur();
        nameRef.current?.blur();

        navigation.navigate('InvestmentResult', {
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
      <PremiumText text="Enter your details to analyze the best investment timing for this year based on numerological insights." />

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

      <Number_Input
        ref={dobRef}
        label="Date of Birth"
        placeholder="DD-MM-YYYY"
        type="dob"
        importent={true}
        max={true}
        error={errorDob}
        onChangeNumber={setDateOfBirth}
        value={dateOfBirth}
      />

      <Button text="Analyze Investment" onPress={getData} loading={loading} disabled={loading} />
    </Wrapper>
  );
};

export default InvestmentInput;
