import { StyleSheet, Text, View } from 'react-native';
import React, { useState, useRef } from 'react';
import axios from 'axios';
import { API } from '@env';
import Wrapper from '../../Wrapper';
import { PremiumForm, PremiumText } from '../../../common/input';

const CareerGuidance = ({ navigation }) => {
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


    if (!dob || !dob.apiDate) {
      setErrorDob('Date of Birth is required');
      console.log('Validation Failed: DOB missing');
      return;
    }

    console.log('✔ All validations passed');

    const payload = {
      fullName: name.replace(/\s+/g, ' ').trim(),
      dateOfBirth: dob.apiDate,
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
        navigation.navigate('ResultOfCareerGuidance', { data: data.data,name: payload.fullName,dob: payload.dateOfBirth, });
        // console.log(data.data)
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
        text={`Wondering what career your child might thrive in? Enter their name and birth date to identify their natural strengths and suitable career paths.\n\nGet insights into the subjects and fields where your child is most likely to excel and find lasting success.`}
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
        ]}
        onPress={getData}
        buttonText='Get Career Guidance'
        process={loading}
      />
    </Wrapper>
  );
};

export default CareerGuidance;
