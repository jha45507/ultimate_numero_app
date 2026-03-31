import { StyleSheet, Text, View } from 'react-native';
import React, { useRef, useState } from 'react';
import { Button, PremiumText } from '../../../../common/input';
import Wrapper from '../../../Wrapper';
import { Number_Input } from '../../../../common/Number_Input';
import { moderateScale, ms, scale } from 'react-native-size-matters';
import { userToken } from '../../../../utils/userToken';
import axios from 'axios';
import { API } from '@env';
import { Para } from '../../../../common/TestTag';
import Icon from '../../../../common/icons';
import { Colors } from '../../../../common/color';
import CommonBox from '../../../../common/commonBox';

const LuckyVehicleColorInput = ({ navigation }) => {
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [house, setHouse] = useState('');
  const [errorDob, setErrorDob] = useState('');
  const [errorHouse, setErrorHouse] = useState('');
  const [selected, setSelected] = useState('newHouse'); // selected key
  const dobRef = useRef(null);
  const houseRef = useRef(null);
  const [loading, setLoading] = useState(false);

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

    try {
      setLoading(true);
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
    } finally {
      setLoading(false);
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
      <Para style={{marginVertical: moderateScale(0), fontSize: scale(12),textAlign:'left' }} text="Select your birth date to discover your lucky vehicle colors"/>
      {/* Example Box */}
     <CommonBox titleColor={Colors.textBlue600} containerStyle={{paddingVertical: ms(10),}} heading={"What You'll Get:"} backgroundColor={Colors.bgBlue50} borderColor={Colors.borderBlue300}>
        {[
          'Your most lucky vehicle color',
          'Alternative favorable colors',
          'Colors to avoid',
          'Detailed color analysis',
        ].map(ele => (
          <View style={{ flexDirection: 'row', alignItems: 'center' }} key={ele}>
            <Icon color="#1875d1" name="dot-single" size={ms(30)} type="Entypo"/>
            <Para text={ele} style={{color: Colors.textBlue600 ,width:'95%',marginVertical:ms(0)}}/>
          </View>
        ))}
      </CommonBox>
      <Button text="Get My Lucky Vehicle Colors" onPress={submit} loading={loading} disabled={loading} />
    </Wrapper>
  );
};

export default LuckyVehicleColorInput;