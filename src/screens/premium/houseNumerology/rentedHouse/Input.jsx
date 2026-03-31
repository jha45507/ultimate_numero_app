import { StyleSheet, Text, View } from 'react-native';
import React, { useRef, useState } from 'react';
import { Button, PremiumText } from '../../../../common/input';
import Wrapper from '../../../Wrapper';
import { Number_Input } from '../../../../common/Number_Input';
import { ms } from 'react-native-size-matters';
import { fs } from '../../../../common/fontSize';
import { userToken } from '../../../../utils/userToken';
import axios from 'axios';
import { API } from '@env';
import RadioOption from '../../../../common/RadioOption';

const RentedInput = ({ navigation }) => {
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [house, setHouse] = useState('');
  const [errorDob, setErrorDob] = useState('');
  const [errorHouse, setErrorHouse] = useState('');
  const [selected, setSelected] = useState('newHouse'); // selected key
  const [loading, setLoading] = useState(false);
  const handleHouseNumberChange = value => {
    const regex = /^[a-zA-Z0-9\s\-\/\\#.,]*$/;
    if (regex.test(value) && value.length <= 20) {
      setHouse(value);
    }
  };

  const dobRef = useRef(null);
  const houseRef = useRef(null);

  const resetFields = () => {
    setDateOfBirth('');
    setHouse('');
    setErrorDob('');
    setErrorHouse('');
    setSelected('newHouse');

    // Reset refs
    dobRef.current?.blur();
    houseRef.current?.blur();
  };

  const submit = async () => {
    if (loading) return;
    if (!dateOfBirth || !dateOfBirth.apiDate) {
      setErrorDob('Date of Birth is required');
      return;
    } else {
      setErrorDob('');
    }

    if (!house || !house.trim()) {
      setErrorHouse('House number is required');
      return;
    } else {
      setErrorHouse('');
    }

    try {
      setLoading(true);
      let headers = await userToken();
      const { data } = await axios.post(
        API + 'houseNumber',
        {
          dateOfBirth: dateOfBirth.apiDate,
          houseNumber: house,
          housingStatus: 'Rented',
        },
        { headers },
      );
      if (data?.success) {
        resetFields();

        navigation.navigate('HouseRentedResult', {
          data: data.data,
          housingType: selected,
        });
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false); // ✅ always stop loading
    }
  };
  const options = [
    {
      key: 'existingHouse',
      title: 'Existing Rented House',
      subtitle: "You've been living here for more than 2 years",
    },
    {
      key: 'newHouse',
      title: 'New Rented House',
      subtitle: 'If you are planning to move to a new rented house',
    },
  ];

  return (
    <Wrapper>
      <PremiumText text="Enter your rented house number to check its compatibility." />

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
        ref={houseRef}
        label="House Number"
        placeholder="e.g., E22, A-45, 008, B/12, #456"
        type="text"
        importent={true}
        onChangeNumber={handleHouseNumberChange}
        value={house}
        error={errorHouse}
      />

      {/* Example Box */}
      <View style={styles.exampleBox}>
        <Text style={styles.exampleTitle}>Example formats:</Text>

        <View style={styles.exampleTags}>
          {['E22', 'A-45', '008', 'B/12', '#456'].map((item, index) => (
            <Text key={index} style={styles.exampleTag}>
              {item}
            </Text>
          ))}
        </View>

        <Text style={styles.exampleNote}>
          Enter your house number in any format - we'll extract the numbers
          automatically
        </Text>
      </View>

      <View style={{ marginTop: ms(20) }}>
        {options.map(item => (
          <RadioOption
            key={item.key}
            title={item.title}
            subtitle={item.subtitle} // optional
            selected={selected === item.key}
            onPress={() => setSelected(item.key)}
          />
        ))}
      </View>

      <Button text="Analyze House Number" onPress={submit} loading={loading} disabled={loading} />
    </Wrapper>
  );
};

export default RentedInput;

const styles = StyleSheet.create({
  exampleBox: {
    backgroundColor: '#E8F1FC',
    padding: ms(12),
    borderRadius: ms(10),
    borderWidth: 1,
    borderColor: '#689af8',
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
  },
  exampleTag: {
    backgroundColor: '#CFE4FF',
    // paddingVertical: ms(6),
    padding: ms(5),
    // borderRadius: ms(6),
    fontSize: fs.sm,
    fontWeight: '600',
    color: '#2B6CB0',
  },
  exampleNote: {
    fontSize: fs.m,
    //color: '#795548',
    color: '#2B6CB0',
    lineHeight: 22,
    textAlign: 'justify',
  },
});
