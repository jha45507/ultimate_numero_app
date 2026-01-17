import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Wrapper from '../../Wrapper';
import { PremiumText, Square } from '../../../common/input';
import { house, user } from '../../../common/images';

const HouseNumerology = ({ navigation }) => {
  return (
    <Wrapper>
      <PremiumText text={`Analyze your house number's compatibility with your numerological profile for rented or owned properties`}/>
      <View
        style={{
          flexWrap: 'wrap',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Square
          onPress={() => navigation.navigate('HouseRentedInput')}
          source={house}
          text="Rented"
        />
        <Square
          onPress={() => navigation.navigate('HouseOwnedInput')}
          source={house}
          text="Owned"
        />
        {/* </View> */}
      </View>
    </Wrapper>
  );
};
export default HouseNumerology;
