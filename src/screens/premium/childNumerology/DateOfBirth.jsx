import { StyleSheet } from 'react-native';
import React, { useRef, useState } from 'react';
import Wrapper from '../../Wrapper';
import { PremiumForm, PremiumText } from '../../../common/input';
import axios from 'axios';
import { API } from '@env';


const DateOfBirth = ({ navigation }) => {
  const [fromDate, setFromDate] = useState();
  const [toDate, setToDate] = useState();
  const [loading, setLoading] = useState(false);
  const [errorFromDate, setErrorFromDate] = useState('');
  const [errorToDate, setErrorToDate] = useState('');
  const fromRef = useRef(null);
  const toRef = useRef(null);

  const submit = async () => {
    if (loading) return; 
    try {
      console.log('---- VALIDATION START ----');

      setErrorFromDate('');
      setErrorToDate;

      if (!fromDate || !fromDate.apiDate) {
        setErrorFromDate('From Date Required');
        console.log('Validation Failed: From Date missing');
        return;
      }
      if (!toDate || !toDate.apiDate) {
        setErrorToDate('To Date Required');
        console.log('Validation Failed: To Date missing');
        return;
      }

      console.log('✔ All validations passed');
      const payload = {
        fromDate: fromDate.apiDate,
        toDate: toDate.apiDate,
      };
      setLoading(true);
      const { data } = await axios.post(
        API + 'newBornBaby/luckyBirthDate',
        payload,
      );
      if (data?.success) {
        setFromDate(''),
        setToDate('')
        setErrorFromDate(''), 
        setErrorToDate(''), 
        fromRef.current?.blur();
        toRef.current?.blur();
        setLoading(false);
        
        navigation.navigate('ResultOfDateOfBirth', {
          data: data.data,
          fromDate: payload.fromDate,
          toDate: payload.toDate,
        });
      }
    } catch (error) {
      //setLoading(false);
      console.log(error.response);
      Alert.alert('Error', 'Something went wrong');
    } finally {
    setLoading(false); // ✅ always stop loading
  }
  };

  return (
    <Wrapper>
      <PremiumText
        text={`Planning your baby's delivery? Find out the most fortunate birth dates that can bring your child lifelong luck, success, and happiness.\n\nEnter the date range provided by your doctor, and we'll analyze it to find the most auspicious date for your baby's birth.`}
      />
      <PremiumForm
        data={[
          {
            label: 'From Date',
            placeholder: 'DD-MM-YYYY',
            type: 'dob',
            state: setFromDate,
            value: fromDate,
            importent: true,
            error: errorFromDate,
            ref: fromRef,
          },
          {
            label: 'To Date',
            placeholder: 'DD-MM-YYYY',
            type: 'dob',
            state: setToDate,
            value: toDate,
            importent: true,
            error: errorToDate,
            editable: fromDate ? true : false,
            onlyFutureDate: fromDate?.apiDate,
            ref: toRef,
          },
        ]}
        onPress={submit}
        buttonText="Find Lucky Date"
        process={loading ? true : false}
      />
    </Wrapper>
  );
};

export default DateOfBirth;

const styles = StyleSheet.create({});
