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
import { Para } from '../../../../common/TestTag';
import Icon from '../../../../common/icons';
import { Colors } from '../../../../common/color';
import CommonBox from '../../../../common/commonBox';

const LuckyDateInput = ({ navigation }) => {
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [purchaseDate, setPurchaseDate] = useState('');
  const [errorDob, setErrorDob] = useState('');
  const [errorPurchase, setErrorPurchase] = useState('');
  const [loading, setLoading] = useState(false);
 
  const dobRef = useRef(null);
  const purchaseRef = useRef(null);

  const resetFields = () => {
    setDateOfBirth('');
    setPurchaseDate('');
    setErrorDob('');
    setErrorPurchase('');

    // Reset refs
    dobRef.current?.blur();
    purchaseRef.current?.blur();
  };

  const submit = async () => {
    if (loading) return;
    if (!dateOfBirth || !dateOfBirth.apiDate) {
      setErrorDob('Date of Birth is required');
      return;
    } else {
      setErrorDob('');
    }

    if (!purchaseDate || !purchaseDate.apiDate) {
      setErrorPurchase('Purchase Month is required');
      return;
    } else {
      setErrorPurchase('');
    }

    try {
      setLoading(true);
      let headers = await userToken();
      const { data } = await axios.post(
        API + 'vehicle/luckyDate',
        {
          purchaseDate: purchaseDate.apiDate,  
          dateOfBirth: dateOfBirth.apiDate,
        },
        { headers },
      );
      if (data?.success) {
        resetFields();

        navigation.navigate('LuckyDateResult', {
          data: data?.data || {},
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
      <PremiumText text="Find the most auspicious date to purchase your vehicle based on your numerological profile." />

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
        text="Your birth date for numerological caluculations"
      />

      <Number_Input
        ref={purchaseRef}
        label="Intented Purchase Month"
        placeholder="DD-MM-YYYY"
        type="dob"
        importent={true}
        max={true}
        onChangeNumber={setPurchaseDate}
        value={purchaseDate}
        error={errorPurchase}
      />

      <Para
        style={{marginVertical: moderateScale(0), fontSize: scale(12),textAlign:'left' }}
        text="Select any date in your intended purchase month"
      />

      {/* Example Box */}
     <CommonBox titleColor={Colors.textBlue600} containerStyle={{paddingVertical: ms(10),}} heading={"What You'll Get:"} backgroundColor={Colors.bgBlue50} borderColor={Colors.borderBlue300}>
        {[
          'Most auspicious dates for vehicle purchase',
          'Compatibility rating for each date',
          `Alternative good dates if preferred date isn't available`,
          'Dates to avoid for vehicle purchase',
        ].map(ele => (
          <View style={{ flexDirection: 'row', alignItems: 'center' }} key={ele}>
            <Icon color="#1875d1" name="dot-single" size={ms(30)} type="Entypo"/>
            <Para text={ele} style={{color: Colors.textBlue600 ,width:'95%',marginVertical:ms(0)}}/>
          </View>
        ))}
      </CommonBox>
      <Button text="Find Lucky dates" onPress={submit} loading={loading} disabled={loading} />
    </Wrapper>
  );
};
export default LuckyDateInput;
