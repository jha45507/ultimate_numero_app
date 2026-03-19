import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { moderateScale, ms, scale } from 'react-native-size-matters';

import Wrapper from '../../../../Wrapper';
import { H2, Para } from '../../../../../common/TestTag';
import { Circle } from '../../../../../common/input';
import { Colors } from '../../../../../common/color';
import { Information, Warning } from '../../../../../common/UsingChaldeanSystemDisclaimer';
import { fs } from '../../../../../common/fontSize';
import GradientInfoBox from '../../../../../common/gradientInfoBox';
import CommonBox from '../../../../../common/commonBox';
import CommonCard from '../../../../../common/commonCard';
import StatusBox from '../../../../../common/statusBox';

const AddressResults = ({ route }) => {
    const {
        houseNumber = '',
        houseNumbersDigits = [],
        totalSum = 0,
        singleDigitSum = 0,
        destinyNumber = 0,
        isFriendlyWithDestiny = false,
        ownerName = 'Business Owner',
    } = route.params.data || {};

    const businessAddress = houseNumber;
    const addressDigits = houseNumbersDigits;
    const isCompatible = isFriendlyWithDestiny;

    return (
        <Wrapper>
             <GradientInfoBox
              highlightText={businessAddress}
              text={`Here's the numerological analysis of your business address:`}
            /> 
            {/* Number Calculation */}
            <CommonBox heading={"Address Number Calculation"}>
                    <CommonCard containerStyle={{justifyContent:'center',alignItems:'center'}} backgroundColor={Colors.bgGray50} >
                        <Para text={`Extracted numbers from "${businessAddress}":`} style={styles.centerText}/> 
                                  <View style={styles.row}>
                                    {addressDigits.map((d, index) => (
                                      <Text key={index} style={styles.number}>
                                        {d}
                                        {index !== addressDigits.length - 1 && (
                                          <Text style={styles.plus}>
                                            {'  '}+{'  '}
                                          </Text>
                                        )}
                                      </Text>
                                    ))}
                        
                                    <Text style={styles.plus}> = </Text>
                                    <Text style={styles.number}>{totalSum}</Text>
                                  </View>
                                  <Para
                                    text={`Reduced to single digit  =  ${singleDigitSum}`}
                                    style={styles.centerText}
                                  />

                    </CommonCard>
                   
                   <Circle num={singleDigitSum} title="Address Number Value" />
            </CommonBox>

            {/* Owner's Numbers */}
            <CommonBox heading={"Owner's Numerological Profile"}>
                <CommonCard text={ownerName} containerStyle={{justifyContent:'center',alignItems:'center'}} backgroundColor={Colors.bgBlue50} >
                    <Circle num={destinyNumber} title="Destiny Number" />
                </CommonCard>
            </CommonBox>

            {/* Overall Compatibility Results */}
            <CommonBox heading={"Business Address Compatibility"} backgroundColor={isCompatible ? Colors.bgGreen50 : Colors.bgRed50} borderColor={isCompatible ? Colors.borderGreen200 : Colors.borderRed200} > 
                <StatusBox
                    text={isCompatible ? 'Perfectly Compatible' : 'Not Compatible'}
                    textColor={isCompatible ? Colors.textGreen700 : Colors.textRed700}
                    containerBorderColor={isCompatible ? Colors.borderGreen300 : Colors.borderRed300}
                    containerColor={isCompatible ? Colors.bgGreen100 : Colors.bgRed100}
                    iconName={isCompatible ? 'check' : 'close'}
                    iconColor={isCompatible ? Colors.textGreen700 : Colors.textRed700}
                    showIcon={true}
                    containerStyle={{ padding:ms(10), }}
                  />
                <Para style={{textAlign:'center',color:isCompatible? Colors.textGreen700 : Colors.textRed700}} text={isCompatible ? "The address supports growth, prosperity, and opportunity. It allows smooth business operations and attracts the right clients." : "The energy of this address may block progress or cause delays. If possible, consider improving the vibration by adding a letter, flat/unit number, or choosing a location that matches your lucky numbers."} />
            </CommonBox>

            {/* Individual Compatibility Analysis */}
            <CommonBox heading={"Detailed Compatibility Analysis"}> 
                <CommonCard text={"Destiny Number Compatibility"} textStyle={{textAlign:'center'}} backgroundColor={isFriendlyWithDestiny ? Colors.bgGreen50 : Colors.bgRed50} >
                  <StatusBox
                    text={isFriendlyWithDestiny ? 'Compatible' : 'Not Compatible'}
                    textColor={isFriendlyWithDestiny ? Colors.textGreen700 : Colors.textRed700}
                    containerBorderColor={isFriendlyWithDestiny ? Colors.borderGreen300 : Colors.borderRed300}
                    containerColor={isFriendlyWithDestiny ? Colors.bgGreen100 : Colors.bgRed100}
                    showIcon={false}
                    containerStyle={{ padding:ms(5), }}
                  />
                <Para style={{textAlign:'center',color:isFriendlyWithDestiny? Colors.textGreen700 : Colors.textRed700}} text={isCompatible ? "Address supports your long-term business goals and success" : "Address may not align with your long-term business vision"} />               
                </CommonCard>
               
            </CommonBox>
            {/* Note Section */}
            <Warning text=" This analysis considers your numerological compatibility with the business address for optimal success." />
        </Wrapper>
    );
}

export default AddressResults


const styles = StyleSheet.create({
      row: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        //marginTop: moderateScale(20),
        rowGap: ms(10),
      },
      number: {
        fontSize: scale(24),
        fontWeight: '700',
        color: Colors.black,
      },
      plus: {
        fontSize: scale(22),
        fontWeight: '400',
        color: 'grey',
      },
      h2Calc: {
        textAlign: 'center',
        color: Colors.text,
        marginTop: moderateScale(10),
        fontWeight: '500',
        fontSize:ms(16),
      },
      centerText: {
        textAlign: 'center',
    },
    circleRow: {
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        alignItems: 'center',
        marginTop: moderateScale(10),
    },
});