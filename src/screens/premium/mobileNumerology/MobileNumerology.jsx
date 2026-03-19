import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Wrapper from '../../Wrapper';
import { PremiumText, Square } from '../../../common/input';
import { existingNumber, mobile, newNumber, user } from '../../../common/images';

const MobileNumerology = ({ navigation }) => {
  return (
    <Wrapper>
      <PremiumText text={`Your mobile number is more than just a contact, it’s with you all the day, every day. A lucky number can attract good fortune, success, better relationships, and peace of mind. According to numerology, a number that matches your personal energy can improve your confidence, reduce stress, and help you achieve your goals more smoothly.`}/>
      <View style={styles.container}>
        <Square
          onPress={() => navigation.navigate('MobileExistingNumber')}
          source={existingNumber}
          text="Existing Number"
        />
        <Square
          onPress={() => navigation.navigate('MobileNewNumber')}
          source={newNumber}
          text="New Number"
        />
        {/* </View> */}
      </View>
    </Wrapper>
  );
};
export default MobileNumerology;
const styles = StyleSheet.create({
  container:{
    flexWrap: 'wrap',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  }
})