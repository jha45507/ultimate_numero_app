import { StyleSheet, Text, View } from 'react-native';
import React, { useState, useRef } from 'react';
import axios from 'axios';
import { API } from '@env';
import Wrapper from '../../Wrapper';
import { PremiumForm, PremiumText } from '../../../common/input';


const CareerGuidanceInput = ({ navigation }) => {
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

    if (!dob || !dob.apiDate) {
      setErrorDob('Date of Birth is required');
      console.log('Validation Failed: DOB missing');
      return;
    }

    console.log('✔ All validations passed');

    const payload = {
      fullName: name.replace(/\s+/g, ' ').trim(),
      dob: dob.apiDate,
    };

    console.log('📤 SENDING PAYLOAD:', payload);

    
    try {
      setLoading(true);
      const { data } = await axios.get(API + 'careers/dob/' + dob?.apiDate);
      if (data?.success) {
        setName('');
        setDob('');
        setErrorDob('');
        setErrorName('');

        dobRef.current?.blur();
        nameRef.current?.blur();
        navigation.navigate('CareerGuidanceResult', { data: data?.data,name: payload.fullName,dob: payload.dob, });
        console.log("Check-data",data.data)
      }
    } catch (error) {
      console.log(error.response);
    } finally {     
       setLoading(false);
    }
  };

  return (
    <Wrapper>
      <PremiumText
        text={`Discover your natural strengths and suitable career paths based on your date of birth.Enter your birth date to identify where you are most likely to excel and find lasting success.\n\nGet personalized insights into the subjects and fields that align with your destiny number.`}
      />

      <PremiumForm
        data={[
          {
            label: 'Full Name',
            placeholder: 'Enter Your Full Name',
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
          {
            label: 'Your Date of Birth',
            placeholder: 'DD-MM-YYYY',
            value: dob,
            type: 'dob',
            state: setDob,
            error: errorDob,
            max: true,
            importent: true,
            ref: dobRef,
          },
        ]}
        onPress={getData}
        buttonText='Get Career Guidance'
        process={loading}
      />
    </Wrapper>
  );
};

export default CareerGuidanceInput;
