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
import Icon from '../../../../common/icons';
import { Colors } from '../../../../common/color';

const LuckyVehicleColorInput = ({ navigation }) => {
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [house, setHouse] = useState('');
  const [errorDob, setErrorDob] = useState('');
  const [errorHouse, setErrorHouse] = useState('');
  const [selected, setSelected] = useState('newHouse'); // selected key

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
    if (!dateOfBirth || !dateOfBirth.apiDate) {
      setErrorDob('Date of Birth is required');
      return;
    } else {
      setErrorDob('');
    }

    try {
      let headers = await userToken();
      const { data } = await axios.post(
        API + 'vehicle/luckyColor',
        {
          dateOfBirth: dateOfBirth.apiDate,
        },
        { headers },
      );
      if (data?.success) {
        resetFields();

        navigation.navigate('LuckyVehicleColorResult', {
          data: data.data,
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Wrapper>
      <PremiumText text="Discover the most auspicious color for your vehicle based on your date of birth and numerological profile." />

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

      <Para
        style={{marginVertical: moderateScale(0), fontSize: scale(12),textAlign:'left' }}
        text="Select your birth date to discover your lucky vehicle colors"
      />

      {/* Example Box */}
      <View
        style={{
          backgroundColor:Colors.bgBlue50,
          padding: ms(20),
          borderRadius: ms(10),
          borderWidth: 0.5,
          borderColor: Colors.borderBlue300,
          marginTop: ms(20),
        }}
      >
        <Text style={{ fontSize: fs.m, fontWeight: 500, color: '#1875d1' }}>
          What You'll Get:
        </Text>
        {[
          'Your most lucky vehicle color',
          'Alternative favorable colors',
          'Colors to avoid',
          'Detailed color analysis',
        ].map(ele => (
          <View
            style={{ flexDirection: 'row', alignItems: 'center' }}
            key={ele}
          >
            <Icon
              color="#1875d1"
              name="dot-single"
              size={ms(30)}
              type="Entypo"
            />
            <Text
              style={{ fontSize: fs.sm, fontWeight: 400, color: '#1875d1' }}
            >
              {ele}
            </Text>
          </View>
        ))}
      </View>

      <View style={{ marginTop: ms(20) }}></View>

      <Button text="Get My Lucky Colors" onPress={submit} />
    </Wrapper>
  );
};

export default LuckyVehicleColorInput;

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
