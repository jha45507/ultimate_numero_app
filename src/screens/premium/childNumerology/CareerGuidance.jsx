// import { StyleSheet, Text, View } from 'react-native';
// import React, { useState } from 'react';
// import Wrapper from '../../Wrapper';
// import { PremiumForm, PremiumText } from '../../../common/input';
// import axios from 'axios';
// import { API } from '@env';

// const CareerGuidance = ({ navigation }) => {
//   const [loading, setLoading] = useState();
//   const [name, setName] = useState();
//   const [dob, setDob] = useState();
//   const [error, setError] = useState();
//   const [error1, setError1] = useState();

//   const getData = async () => {
//     if (!name) {
//       setError('name is required');
//     }

//     if (!dob) [setError1('Date of Birth is required')];

//     try {
//       const { data } = await axios.get(API + 'careers/dob/' + dob?.apiDate);
//       if (data.success) {
//         navigation.navigate('ResultOfCareerGuidance', { data: data.data });
//         // console.log(data.data)
//       }
//     } catch (error) {
//       console.log(error.response);
//     }
//   };

//   return (
//     <Wrapper>
//       <PremiumText
//         text={`Wondering what career your child might thrive in? Enter their name and birth date to identify their natural strengths and suitable career paths.\n\nGet insights into the subjects and fields where your child is most likely to excel and find lasting success.`}
//       />
//       <PremiumForm
//         data={[
//           {
//             type: 'text',
//             placeholder: 'Enter Your Full Name',
//             label: 'Full Name',
//             state: setName,
//             value: name,
//             error: error,
//           },
//           {
//             type: 'dob',
//             placeholder: 'DD-MM-YYYY',
//             label: 'Date Of Birth',
//             state: setDob,
//             value: dob,
//             max: new Date(),
//             error: error1,
//           },
//         ]}
//         onPress={getData}
//         process={loading}
//       />
//     </Wrapper>
//   );
// };

// export default CareerGuidance;

// const styles = StyleSheet.create({});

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

  const getData = async () => {
    console.log('---- VALIDATION START ----');

    setErrorName('');
    setErrorDob('');

    if (!name || !name.trim()) {
      setErrorName('Full Name is required');
      console.log('Validation Failed: Full Name missing');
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
            label: 'Full Name',
            placeholder: 'Enter Your Full Name',
            value: name,
            type: 'text',
            state: setName,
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

const styles = StyleSheet.create({});
