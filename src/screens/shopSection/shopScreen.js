// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'

// const ShopScreen = () => {
//     return (
//         <View>
//             <Text>ShopScreen</Text>
//         </View>
//     )
// }

// export default ShopScreen

// const styles = StyleSheet.create({})
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import Wrapper from '../Wrapper';
import { Colors } from '../../common/color';
import { H2, Para, ParaHighlight } from '../../common/TestTag';

const ShopScreen = () => {

  return (
    <Wrapper>
            <H2 text={"Shop"} style={{color:Colors.labelColor,textAlign:'left'}}/>
            
    </Wrapper>
  );
};

export default ShopScreen;
const styles =StyleSheet.create({
})
