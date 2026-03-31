import { StyleSheet, Text, View } from 'react-native';
import React, { useState, useRef } from 'react';
import axios from 'axios';
import { API } from '@env';
import Wrapper from '../../Wrapper';
import { PremiumForm, PremiumText } from '../../../common/input';

const NameCorrectionInput = ({ navigation }) => {
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState();
  const [dob, setDob] = useState();
  const [errorDob, setErrorDob] = useState('');
  const [errorName, setErrorName] = useState('');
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
    if (!dob || !dob.apiDate) {
      setErrorDob('Date of Birth is required');
      console.log('Validation Failed: DOB missing');
      return;
    }

    // if (!name || !name.trim()) {
    //   setErrorName('Full Name is required');
    //   console.log('Validation Failed: Full Name missing');
    //   return;
    // }


    // ===== FULL NAME VALIDATION =====
    if (!name || !name.trim()) {
      setErrorName('Full Name is required');
      console.log('Validation Failed: Full Name missing');
      return;
    }

    if (!validateFullName(name)) {
      setErrorName('Name must contain only letters and spaces (2-100 characters)');
      console.log('Validation Failed: Invalid name format');
      return;
    }


    // STEP 2: Validate DOB

    console.log('✔ All validations passed');

    const payload = {
      fullName: name.replace(/\s+/g, ' ').trim(),
      dateOfBirth: dob.apiDate,
    };

    console.log('📤 SENDING PAYLOAD:', payload);

    try {
      setLoading(true);
      const response = await axios.post(API + 'name/correction', payload);
      console.log('📥 API RESPONSE:', response.data);
      if (response.data?.success) {
        setName('');
        setDob('');
        setErrorDob('');
        setErrorName('');

        dobRef.current?.blur();
        nameRef.current?.blur();
        navigation.navigate('NameCorrectionResult', {
          data: response.data.data,
          name: payload.fullName,
          dob: payload.dateOfBirth,
        });
      }
    } catch (error) {
      console.log(error);
    } finally {     
       setLoading(false);
    }
  };

  return (
    <Wrapper>
      <PremiumText
        text={`Discover if your current name is in harmony with your date of birth. By analyzing the numerological vibrations of your name, we can determine whether it supports your life path and destiny numbers—or if a minor adjustment could unlock greater success and balance.\n\nEnter your details below to see if your name resonates positively with your birth date, and receive personalized suggestions if corrections are needed.`}
      />

      <PremiumForm
        data={[
          {
            label: 'Date of Birth',
            placeholder: 'DD-MM-YYYY',
            value: dob,
            type: 'dob',
            state: setDob,
            error: errorDob,
            max: true,
            importent: true,
            ref: dobRef,
          },
          {
            label: 'Current Name',
            placeholder: 'Enter Your Current Name',
            value: name,
            type: 'text',
            state: (v) => {
              const clean = v.replace(/[^a-zA-Z\s]/g, '');
              setName(clean);
            },
            //state: setName,
            error: errorName,
            importent: true,
            ref: nameRef,
          },
        ]}
        onPress={getData}
        buttonText='Check Name Compatibility'
        process={loading}
      />
    </Wrapper>
  );
};

export default NameCorrectionInput;