import { StyleSheet, Text, View } from 'react-native';
import React, { useState, useRef } from 'react';
import axios from 'axios';
import { API } from '@env';
import Wrapper from '../../Wrapper';
import { PremiumForm, PremiumText } from '../../../common/input';


const CareerGuidanceInput = ({ navigation }) => {
  const [loading, setLoading] = useState(false);
  const [dob, setDob] = useState();
  const [errorDob, setErrorDob] = useState('');
  const dobRef = useRef(null);

  const getData = async () => {
    console.log('---- VALIDATION START ----');
    setErrorDob('');

    if (!dob || !dob.apiDate) {
      setErrorDob('Date of Birth is required');
      console.log('Validation Failed: DOB missing');
      return;
    }

    console.log('✔ All validations passed');

    const payload = {
      dob: dob.apiDate,
    };

    console.log('📤 SENDING PAYLOAD:', payload);

    
    try {
      const { data } = await axios.get(API + 'careers/dob/' + dob?.apiDate);
      if (data?.success) {
        setDob('');
        setErrorDob('');

        dobRef.current?.blur();
        navigation.navigate('CareerGuidanceResult', { data: data?.data,dob: payload.dob, });
        console.log("Check-data",data.data)
      }
    } catch (error) {
      console.log(error.response);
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

const styles = StyleSheet.create({});
