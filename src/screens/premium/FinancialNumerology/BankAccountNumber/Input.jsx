import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useRef, useState } from 'react';
import { Button, PremiumText } from '../../../../common/input';
import Wrapper from '../../../Wrapper';
import { Number_Input } from '../../../../common/Number_Input';
import axios from 'axios';
import { userToken } from '../../../../utils/userToken';
import { API } from '@env';
import { moderateScale, ms, scale } from 'react-native-size-matters';
import { fs } from '../../../../common/fontSize';
import Icon from '../../../../common/icons';
import { Para } from '../../../../common/TestTag';
import { Colors } from '../../../../common/color';
import CommonButton from '../../../../common/commonBtn';
const BankAccountInput = ({ navigation }) => {
  const [name, setName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [bankAccountNumber, setBankAccountNumber] = useState('');
  const [errorDob, setErrorDob] = useState('');
  const [errorName, setErrorName] = useState('');
  const [errorBank, setErrorBank] = useState('');
  const [loading, setLoading] = useState(false);
  const dobRef = useRef(null);
  const nameRef = useRef(null);
  const bankRef = useRef(null);

  const validateFullName = (value, min = 2, max = 100) => {
    const regex = new RegExp(`^[a-zA-Z\\s]{${min},${max}}$`);
    return regex.test(value.trim());
  };


  const getData = async () => {
    if (loading) return;
    console.log('---- VALIDATION START ----');

    setErrorName('');
    setErrorDob('');
    setErrorBank('');

    // STEP 1: Validate mobile

    // if (!name || !name.trim()) {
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
    if (!bankAccountNumber || !bankAccountNumber.trim()) {
      setErrorBank('Bank Account Number is required');
      console.log('Validation Failed: Bank account number missing');
      return;
    }

    const bankAccNumber = bankAccountNumber.trim();

      // if (!/^\d+$/.test(bankAccNumber)) {
      //   setErrorBank('Bank Account Number must contain only digits');
      //   return;
      // }

      if (bankAccNumber.length < 9 || bankAccNumber.length > 18) {
        setErrorBank('Please enter a valid bank account number (9–18 digits)');
        return;
      }
    // STEP 2: Validate DOB

    console.log('✔ All validations passed');

    const payload = {
      name: name.replace(/\s+/g, ' ').trim(),
      dateOfBirth: dateOfBirth.apiDate,
      bankAccountNumber:bankAccNumber.trim(),
    };

    console.log('📤 SENDING PAYLOAD:', payload);

    try {
      setLoading(true);
      const headers = await userToken();
      console.log('🔑 TOKEN HEADERS:', headers);

      const response = await axios.post(`${API}financial/bank-account`, payload, {
        headers,
      });

      console.log('📥 API RESPONSE:', response.data);

      if (response.data?.success) {
        // CLEAR FIELDS AFTER SUCCESS
        setName('');
        setDateOfBirth('');
        setBankAccountNumber('');
        setErrorDob('');
        setErrorName('');
        setErrorBank('');

        dobRef.current?.blur();
        nameRef.current?.blur();
        bankRef.current?.blur();

        navigation.navigate('BankAccountResult', {
          data: response.data.data,
        });

        console.log('NAVIGATING WITH DATA:', response.data.data);
      }
    } catch (err) {
      console.log('API ERROR:', err.response?.data || err.message);
    } finally {
    setLoading(false);
  }
  };

  

  return (
    <Wrapper>
      <PremiumText text="Discover how compatible your bank account number is with your numerological profile" />
      {/* <PremiumText text="Enter your details below to analyze your bank account number compatibility" /> */}

      <Number_Input
        ref={nameRef}
        label="Full Name"
        type="text"
        placeholder="Enter Your full name"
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

      <Number_Input
        ref={bankRef}
        label="Bank Account Number"
        type="number"
        placeholder="Enter your bank account number"
        onChangeNumber={setBankAccountNumber}
        value={bankAccountNumber}
        error={errorBank}
        importent={true}
        max={18}
      />

      <Para
        style={{ marginVertical: moderateScale(1), fontSize: scale(12) }}
        text="Enter your complete bank account number (9-18 digits)"
      />

      <Button text="Analyze Bank Account Number" onPress={getData} loading={loading} disabled={loading} />

      <View
        style={{
          backgroundColor: Colors.bgBlue50,
          borderRadius: ms(10),
          borderWidth: 0.5,
          borderColor: Colors.borderBlue300,
          marginTop: ms(20),
          paddingHorizontal: ms(15),
          justifyContent: 'center',
          paddingVertical: ms(20),
        }}
      >
        <Text
          style={{
            fontSize: fs.m,
            fontWeight: 700,
            color: Colors.textBlue600,
            justifyContent: 'flex-start',
          }}
        >
          What You'll Discover:
        </Text>
        {[
          'How compatible your bank account number is with your life path',
          'Whether this account supports your financial growth',
          'Personalized recommendations for better financial alignment',
          'Alternative account number suggestions if needed',
        ].map(ele => (
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              width: '90%',
              paddingTop: ms(5),
            }}
            key={ele}
          >
            <Icon
              color={Colors.textBlue600}
              name="dot-single"
              size={ms(30)}
              type="Entypo"
            />
            <Para text={ele} style={{color: Colors.textBlue600,marginVertical:ms(0)}}/>
          </View>
        ))}
      </View>
      <CommonButton
        title="Back to Financial Options"
        onPress={() => navigation.navigate('FinancialNumerology')}
      />
    </Wrapper>
  );
};

export default BankAccountInput;