import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useCallback, useState } from 'react';
import { Button, PremiumText } from '../../../../common/input';
import Wrapper from '../../../Wrapper';
import { Number_Input } from '../../../../common/Number_Input';
import { moderateScale, ms, scale } from 'react-native-size-matters';
import { fs } from '../../../../common/fontSize';
import Icon from '../../../../common/icons';
import { userToken } from '../../../../utils/userToken';
import axios from 'axios';
import { API } from '@env';
import { Para } from '../../../../common/TestTag';
import CommonButton from '../../../../common/commonBtn';
import GradientButton from '../../../../common/gradientBtn';

const MobileInput1 = ({ navigation }) => {
  //   const [dob, setDob] = useState('');

  const [dateOfBirth, setDateOfBirth] = useState('');
  const [numbers, setNumbers] = useState(['']);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [error1, setError1] = useState('');
  const [numberErrors, setNumberErrors] = useState(['']);

  // const handlePhoneNumberChange = (index, value) => {
  //   // Allow only digits and limit to 10 digits
  //   const regex = /^\d{0,10}$/;
  //   if (regex.test(value)) {
  //     //setNumbers(value);
  //     const updated = [...numbers];
  //     updated[index] = value;
  //     setNumbers(updated);
  //   }
  //   // const updated = [...numbers];
  //   // updated[index] = value;
  //   // setNumbers(updated);
  // };
  const handlePhoneNumberChange = (index, value) => {
    const regex = /^\d{0,10}$/;

    if (!regex.test(value)) return;

    const updated = [...numbers];
    updated[index] = value;
    setNumbers(updated);

    // INDIVIDUAL ERROR HANDLING
    const err = [...numberErrors];

    // if (value.trim() === '') {
    //   err[index] = ''; // empty → no error yet
    // } else if (value.length !== 10) {
    //   err[index] = 'Mobile number must be 10 digits';
    // } else {
    //   err[index] = '';
    // }
   if (index === 0 && value.trim() === "") {
    err[0] = "Mobile number is required"; 
  } else if (value.trim() === "") {
    err[index] = ""; // empty but NOT required
  } else if (value.length !== 10) {
    err[index] = "Mobile number must be 10 digits";
  } else {
    err[index] = "";
  }


    setNumberErrors(err);
  };

  const addPhoneField = () => {
    if (numbers.length < 5) {
      setNumbers([...numbers, '']);
    }
  };

  const removePhoneField = index => {
    if (numbers.length > 1) {
      const updated = [...numbers];
      updated.splice(index, 1);
      setNumbers(updated);
    }
  };

  const getData = async () => {
    console.log('---- VALIDATION START ----');

    setError('');
    setError1('');

   
    if (!dateOfBirth || !dateOfBirth.apiDate) {
      setError('Date of Birth is required');
      return;
    }

   
    const filledNumbers = numbers.filter(n => n.trim() !== '');

    
    if (filledNumbers.length === 0) {
    
  const updatedErr = [...numberErrors];
  updatedErr[0] = "Mobile number is required";
  setNumberErrors(updatedErr);
  return;
    }

   
    const copyErrors = [...numberErrors];
    let hasError = false;

    numbers.forEach((num, index) => {
      if (num.trim() !== '' && num.length !== 10) {
        copyErrors[index] = 'Mobile number must be 10 digits';
        hasError = true;
      }
    });

    setNumberErrors(copyErrors);

    if (hasError) return; 

    console.log('All validations passed');

    const payload = {
      mobileNumbers: filledNumbers,
      dateOfBirth: dateOfBirth.apiDate,
    };

    console.log('📤 SENDING PAYLOAD:', payload);

    try {
      const headers = await userToken();
      const response = await axios.post(`${API}mobileNumber/new`, payload, {
        headers,
      });

      if (response.data?.success) {
        setNumbers(['']);
        setNumberErrors(['']);
        setDateOfBirth('');
        setError('');
        setError1('');

        navigation.navigate('MobileNewNumberResult', {
          
           data: response.data.data, 
        });
      }
    } catch (err) {
      console.log('❌ API ERROR:', err.response?.data || err.message);
    }
  };

  return (
    <Wrapper>
      <PremiumText text="Enter potential mobile numbers to find the ones that are most compatible with your numerological profile." />

      <Number_Input
        label="Date of Birth"
        placeholder="DD-MM-YYYY"
        type="dob"
        importent={true}
        max={true}
        error={error}
        onChangeNumber={setDateOfBirth}
        value={dateOfBirth}
      />

      {numbers.map((phone, index) => (
        <View key={index} style={styles.nameRow}>
          <Number_Input
            
            label={index === 0 ? 'Mobile Numbers to Analyze' : ''}
            placeholder={`Enter mobile number ${index + 1}`}
            type="number"
            onChangeNumber={value => handlePhoneNumberChange(index, value)}
            value={phone}
            error={numberErrors[index]}
            max={10}
            importent={true}
            style={{ flex: 1 }}
          />

          <View
            style={{
              position: 'absolute',
              right: ms(5),
              top: index === 0 ? ms(25) : ms(-10),
            }}
          >
            {numbers.length > 1 && (
              <TouchableOpacity onPress={() => removePhoneField(index)}>
                <Text
                  style={{ color: 'red', fontSize: fs.s, fontWeight: 'bold' }}
                >
                  Delete
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      ))}

      <Para
        style={{ fontSize: scale(12) }}
        text="  Enter your mobile number without country code (+91)"
      />
      {numbers.length < 5 && (
        // <TouchableOpacity onPress={addPhoneField} style={styles.addBtn}>
        //   <Text style={styles.addBtnText}>+ Add Another Number</Text>
        // </TouchableOpacity>
         <CommonButton
          title="+ Add Another Number"
          onPress={addPhoneField}
        />
      )}
       <GradientButton
              text="Analyze Numbers"
              onPress={getData} 
              width={'100%'}
              fontWeight="bold"
            />
      {/* <Button text="Analyze Numbers" onPress={getData} /> */}
    </Wrapper>
  );
};

export default MobileInput1;

const styles = StyleSheet.create({
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: moderateScale(10),
    position: 'relative',
  },
});
