import { StyleSheet, Text, View } from 'react-native';
import React, { useRef, useState } from 'react';
import { Button, PremiumText } from '../../../../common/input';
import Wrapper from '../../../Wrapper';
import { Number_Input } from '../../../../common/Number_Input';
import axios from 'axios';
import { userToken } from '../../../../utils/userToken';
import { API } from '@env';

const BankAccountInput = ({ navigation }) => {
  const [name, setName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [phoneNumber,setPhoneNumber] = useState('');
  const [errorDob, setErrorDob] = useState('');
  const [errorName, setErrorName] = useState('');
  const [errorPhone,setErrorPhone] = useState('')
  const dobRef = useRef(null);
  const nameRef = useRef(null);
  const phoneRef = useRef(null);

  const getData = async () => {
    console.log('---- VALIDATION START ----');
    
    setErrorName('');
    setErrorDob('');
    

    // STEP 1: Validate mobile

     if (!name || !name.trim()) {
      setErrorName('Full Name is required');
      console.log('Validation Failed: Full Name missing');
      return;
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
    }
  };

  return (
    <Wrapper>
        <PremiumText text="Discover how compatible your bank account number is with your numerological profile" />
      <PremiumText text="Enter your details below to analyze your bank account number compatibility" />

      <Number_Input
        ref={nameRef}
        label="Full Name"
        type="text"
        placeholder="Enter Your full name"
        onChangeNumber={setName}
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

      <Number_Input
              ref={phoneRef}
              label="Bank Account Number"
              type="number"
              placeholder="Enter your bank account number"
              onChangeNumber={setPhoneNumber}
              value={phoneNumber}
              error={errorPhone}
              importent={true}
              max={10}
            />

      <Button text="Analyze investment" onPress={getData} />
    </Wrapper>
  );
};

export default BankAccountInput;

const styles = StyleSheet.create({});
