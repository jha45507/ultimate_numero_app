import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Wrapper from '../../Wrapper';
import { PremiumText, Square } from '../../../common/input';
import { house, user } from '../../../common/images';
import { Para } from '../../../common/TestTag';
import { moderateScale, scale } from 'react-native-size-matters';
import { Colors } from '../../../common/color';

const boxStyle = {
  backgroundColor: 'white',
  padding: moderateScale(15),
  borderRadius: moderateScale(10),
  elevation: 2,
  marginBottom: moderateScale(20),
  // marginTop: moderateScale(20),
};
const HouseNumerology = ({ navigation }) => {
  return (
    <Wrapper>
      <PremiumText text={`Analyze your house number's compatibility with your numerological profile for rented or owned properties`}/>
      {/* <View style={boxStyle}>
        <Text
          style={{
            fontSize: scale(14),
            color: Colors.text,
            lineHeight: 25,
            textAlign: 'justify',
            marginVertical: moderateScale(10),
          }}
        >
          Analyze your house number's compatibility with your numerological
          profile for rented or owned properties
        </Text>
      </View> */}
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
const styles = StyleSheet.create({});
