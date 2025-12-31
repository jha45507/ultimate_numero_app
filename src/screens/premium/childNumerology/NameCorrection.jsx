// import { StyleSheet, Text, View } from 'react-native'
// import React, { useState } from 'react'
// import Wrapper from '../../Wrapper'
// import { PremiumForm, PremiumText } from '../../../common/input'
// import axios from 'axios'
// import { API } from '@env'

// const NameCorrection = ({ navigation }) => {
//     const [loading, setLoading] = useState(false);
//     const [name, setName] = useState();
//     const [dob, setDob] = useState();
//     const [error, setError] = useState();
//     const [error1, setError1] = useState();

//     const getData = async () => {
//         if (!dob) return setError("date of birth is required")
//         if (!name) return setError1("Name is required")

//         try {
//             const { data } = await axios.post(API + 'name/correction', { dateOfBirth: dob.apiDate, fullName: name })
//             if (data.success) {
//                 navigation.navigate('ResultOfNameCorrection', { data: data.data })
//             }
//         } catch (error) {
//             console.log(error)
//         }
//     }

//     return (
//         <Wrapper>
//             <PremiumText text={`The current name might benefit from a small adjustment to enhance their potential.\n\nEnter the name and birth date to discover simple corrections that can improve luck, academic success, and overall well-being.`} />

//             <PremiumForm
//                 data={[
//                     { label: "Date of Birth", placeholder: "DD-MM-YYYY", value: dob?.apiDate, type: 'dob', state: setDob, error: error, max: true },
//                     { label: "Current Name", placeholder: "Enter Your Full Name", value: name, type: 'text', state: setName, error: error1 }
//                 ]}
//                 onPress={getData}
//                 process={loading}
//             />
//         </Wrapper>
//     )
// }

// export default NameCorrection

// const styles = StyleSheet.create({})

import { StyleSheet, Text, View } from 'react-native';
import React, { useState, useRef } from 'react';
import axios from 'axios';
import { API } from '@env';
import Wrapper from '../../Wrapper';
import { PremiumForm, PremiumText } from '../../../common/input';

const NameCorrection = ({ navigation }) => {
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState();
  const [dob, setDob] = useState();
  const [errorDob, setErrorDob] = useState('');
  const [errorName, setErrorName] = useState('');
  const dobRef = useRef(null);
  const nameRef = useRef(null);

  const getData = async () => {
    console.log('---- VALIDATION START ----');

    setErrorName('');
    setErrorDob('');

    // STEP 1: Validate mobile
    if (!dob || !dob.apiDate) {
      setErrorDob('Date of Birth is required');
      console.log('Validation Failed: DOB missing');
      return;
    }

    if (!name || !name.trim()) {
      setErrorName('Full Name is required');
      console.log('Validation Failed: Full Name missing');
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
    }
  };

  return (
    <Wrapper>
      <PremiumText
        text={`The current name might benefit from a small adjustment to enhance their potential.\n\nEnter the name and birth date to discover simple corrections that can improve luck, academic success, and overall well-being.`}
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
            state: setName,
            error: errorName,
            importent: true,
            ref: nameRef,
          },
        ]}
        buttonText='Check Name Compatibilty'
        onPress={getData}
        process={loading}
      />
    </Wrapper>
  );
};

export default NameCorrection;

const styles = StyleSheet.create({});
