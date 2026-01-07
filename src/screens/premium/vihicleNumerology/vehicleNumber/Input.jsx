import { StyleSheet, Text, View } from 'react-native';
import React, { useRef, useState } from 'react';
import { Button, PremiumText } from '../../../../common/input';
import Wrapper from '../../../Wrapper';
import { Number_Input } from '../../../../common/Number_Input';
import { moderateScale, ms, scale } from 'react-native-size-matters';
import { fs } from '../../../../common/fontSize';
import { userToken } from '../../../../utils/userToken';
import axios from 'axios';
import { API } from '@env';
import RadioOption from '../../../../common/RadioOption';
import { Para } from '../../../../common/TestTag';
import { Colors } from '../../../../common/color';

const VehicleNumberInput = ({ navigation }) => {
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [errorDob, setErrorDob] = useState('');
  const [errorVehicleNo, setErrorVehicleNo] = useState('');
  const [selected, setSelected] = useState('newHouse'); // selected key

  const VehicleNumberChange = value => {
    const upperValue = value.toUpperCase(); // Convert to uppercase

    console.log('Vehicle Number Input:', upperValue); // Log the converted value

    if (upperValue.length <= 20) {
      setVehicleNumber(upperValue); // Save uppercase value
    }
  };

  const dobRef = useRef(null);
  const vehicleRef = useRef(null);

  const resetFields = () => {
    setDateOfBirth('');
    setVehicleNumber('');
    setErrorDob('');
    setErrorVehicleNo('');

    // Reset refs
    dobRef.current?.blur();
    vehicleRef.current?.blur();
  };

  const submit = async () => {
    if (!dateOfBirth || !dateOfBirth.apiDate) {
      setErrorDob('Date of Birth is required');
      return;
    } else {
      setErrorDob('');
    }

    // if (!vehicleNumber) {
    //   setErrorVehicleNo(
    //     'Please enter a valid vehicle number containing at least one digit.',
    //   );
    //   return;
    // } else {
    //   setErrorVehicleNo('');
    // }
    // if (!vehicleNumber) {
    //   setErrorVehicleNo(
    //     'Please enter a valid vehicle number containing at least one digit.',
    //   );
    //   return;
    // } else {
    //   // Now check if it contains at least one digit
    //   const digits = vehicleNumber.replace(/[^0-9]/g, '');

    //   if (digits.length === 0) {
    //     setErrorVehicleNo(
    //       'Please enter a valid vehicle number containing at least one digit.',
    //     );
    //     return;
    //   }

    //   setErrorVehicleNo('');
    // }
if (!vehicleNumber) {
  setErrorVehicleNo('Vehicle number is required.');
  return;
}

// 1. Allow alphabets, numbers, and spaces ONLY
const validRegex = /^[A-Za-z0-9 ]+$/;
if (!validRegex.test(vehicleNumber)) {
  setErrorVehicleNo('Please enter a valid vehicle number containing at least one digit.');
  return;
}

// 2. Must contain at least ONE alphabet
const hasAlphabet = /[A-Za-z]/.test(vehicleNumber);

// 3. Must contain at least ONE number
const hasDigit = /[0-9]/.test(vehicleNumber);

if (!hasAlphabet || !hasDigit) {
  setErrorVehicleNo('Please enter a valid vehicle number containing at least one digit.');
  return;
}

// If everything is valid
setErrorVehicleNo('');




    const payload = {
      dateOfBirth: dateOfBirth.apiDate,
      vehicleNumber: vehicleNumber,
    };

    console.log('📤 SENDING PAYLOAD:', payload);

    try {
      let headers = await userToken();
      const { data } = await axios.post(
        API + 'vehicle/number',
        payload,
        // {
        //   dateOfBirth: dateOfBirth.apiDate,
        //   vehicleNumber: vehicleNumber,
        // },
        { headers },
      );

      if (data?.success) {
        resetFields();

        navigation.navigate('VehicleNumberResult', {
          data: data.data,
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Wrapper>
      <PremiumText text="Enter your vehicle number to check its compatibility with your numerologoical profile." />

      <Number_Input
        ref={dobRef}
        label="Date of Birth"
        placeholder="DD-MM-YYYY"
        type="dob"
        importent={true}
        max={true}
        onChangeNumber={setDateOfBirth}
        value={dateOfBirth}
        error={errorDob}
      />

      <Number_Input
        ref={vehicleRef}
        label="Vehicle Number"
        placeholder="e.g., UP73 CT 8778"
        type="text"
        importent={true}
        onChangeNumber={VehicleNumberChange}
        value={vehicleNumber}
        error={errorVehicleNo}
      />

      <Para
        style={{ marginVertical: moderateScale(1), fontSize: scale(12) }}
        text="Enter your vehicle number in any format - with or without spaces"
      />

      {/* Example Box */}
      <View style={styles.exampleBox}>
        <Text style={styles.exampleTitle}>Examples:</Text>

        <View style={styles.exampleTags}>
          {[
            'UP73 CT 8778',
            'DL 01 AB 1234',
            'MH 12 DE 5678',
            'KA 03 HB 9876',
            'TN 09 BZ 4567',
            'GJ 27 CD 2345',
          ].map((item, index) => (
            <Text key={index} style={styles.exampleTag}>
              {item}
            </Text>
          ))}
        </View>

        {/* <Text style={styles.exampleNote}>
          Enter your vehicle number to check its compatibility with your
          numerologoical profile.
        </Text> */}
      </View>

      <View style={{ marginTop: ms(20) }}></View>

      <Button text="Analyze Vehicle Number" onPress={submit} />
    </Wrapper>
  );
};

export default VehicleNumberInput;

const styles = StyleSheet.create({
  exampleBox: {
    backgroundColor: Colors.bgBlue50,
    padding: ms(12),
    borderRadius: ms(10),
    borderWidth: 1,
    borderColor: Colors.borderBlue300,
    elevation: 2,
    marginTop: ms(15),
  },
  exampleTitle: {
    fontWeight: '700',
    fontSize: fs.m,
    color: '#3B5998',
    lineHeight: 24,
    marginBottom: ms(8),
  },
  exampleTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: ms(10),
    marginBottom: ms(10),
    justifyContent: 'center',
  },
  exampleTag: {
    backgroundColor: '#fff',
    padding: ms(10),
    fontSize: fs.sm,
    fontWeight: '600',
    color: '#2B6CB0',
    width: '45%',
  },
  exampleNote: {
    fontSize: fs.m,
    //color: '#795548',
    color: '#2B6CB0',
    lineHeight: 22,
    textAlign: 'left',
  },
});
