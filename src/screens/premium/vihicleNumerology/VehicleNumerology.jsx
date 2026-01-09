// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'

// const VehicleNumerology = () => {
//     return (
//         <View>
//             <Text>VehicleNumerology</Text>
//         </View>
//     )
// }

// export default VehicleNumerology

// const styles = StyleSheet.create({})
import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Wrapper from '../../Wrapper';
import { PremiumText, Square } from '../../../common/input';
import { car, dates, user } from '../../../common/images';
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
const VehicleNumerology = ({ navigation }) => {
  return (
    <Wrapper>
      <PremiumText text={`Your car is more than just a way to get around. It’s with you in important moments on your way to work, during long trips, or family outings. Just like your name or date of birth has meaning, your vehicle number also has its own energy.`}/>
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
          Your car is more than just a way to get around. It’s with you in
          important moments on your way to work, during long trips, or family
          outings. Just like your name or date of birth has meaning, your
          vehicle number also has its own energy.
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
          onPress={() => navigation.navigate('VehicleNumberInput')}
          source={car}
          text="Vehicle Number"
        />
        <Square
          onPress={() => navigation.navigate('LuckyVehicleColorInput')}
          source={car}
          text="Lucky Vehicle Color"
        />
         <Square
          onPress={() => navigation.navigate('LuckyDateInput')}
          source={dates}
          text="Lucky Date"
        />
        {/* </View> */}
      </View>
    </Wrapper>
  );
};

export default VehicleNumerology;
const styles = StyleSheet.create({});
