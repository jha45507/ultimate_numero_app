import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Wrapper from '../../Wrapper';
import { PremiumText, Square } from '../../../common/input';
import { car, dates, luckyColor, purchaseDate, user, vehicleNumber } from '../../../common/images';

const VehicleNumerology = ({ navigation }) => {
  return (
    <Wrapper>
      <PremiumText text={`Your car is more than just a way to get around. It’s with you in important moments on your way to work, during long trips, or family outings. Just like your name or date of birth has meaning, your vehicle number also has its own energy.`}/>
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
          source={vehicleNumber}
          text="Lucky Vehicle Number"
        />
        <Square
          onPress={() => navigation.navigate('LuckyVehicleColorInput')}
          source={luckyColor}
          text="Lucky Vehicle Color"
        />
         <Square
          onPress={() => navigation.navigate('LuckyDateInput')}
          source={purchaseDate}
          text="Lucky Purchase Date"
        />
        {/* </View> */}
      </View>
    </Wrapper>
  );
};
export default VehicleNumerology;
