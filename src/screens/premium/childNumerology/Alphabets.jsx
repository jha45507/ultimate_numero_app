import { StyleSheet, Text, View } from 'react-native';
import React, { useRef, useState } from 'react';
import Wrapper from '../../Wrapper';
import { PremiumForm, PremiumText } from '../../../common/input';
import axios from 'axios';
import { API } from '@env';

const Alphabets = ({ navigation }) => {
  const [loading, setLoading] = useState(false);
  // const [fromDate, setFromDate] = useState();
  // const [error, setError] = useState()
  const [dob, setDob] = useState();
  const [errorDob, setErrorDob] = useState('');
  const dobRef = useRef(null);

  const getData = async () => {
    // if (!fromDate) setErrorDob("Select Date of Birth")
    if (loading) return;
    console.log('---- VALIDATION START ----');

    setErrorDob('');

    if (!dob || !dob.apiDate) {
      setErrorDob('Date of Birth is required');
      console.log('Validation Failed: DOB missing');
      return;
    }

    console.log('✔ All validations passed');
    const payload = {
      dateOfBirth: dob.apiDate,
    };
    try {
    setLoading(true);
    const { data } = await axios.post(API + 'name/lucky-letters', {
      dateOfBirth: dob?.apiDate,
    });
    if (data?.success) {
      setDob('');
      setErrorDob('');

      dobRef.current?.blur();
      navigation.navigate('ResultOfAlphabet', {
        data: data.data,
        dob: payload.dateOfBirth,
      });
      console.log(data.data);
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
        text={`Choose the luckiest starting letter for your baby's name.\n\nEnter your baby's birth date to find which first letters are considered most favorable for attracting wealth, success, and happiness.`}
      />

      <PremiumForm
        data={[
          {
            label: 'Date of Birth',
            placeholder: 'DD-MM-YYYY',
            type: 'dob',
            state: setDob,
            value: dob,
            error: errorDob,
            importent: true,
            ref: dobRef,
            max:true,
          },
        ]}
        process={loading}
        buttonText='Find Lucky Letters'
        onPress={getData}
      />
    </Wrapper>
  );
};

export default Alphabets;
