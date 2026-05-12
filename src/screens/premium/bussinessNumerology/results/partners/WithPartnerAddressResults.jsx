import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { H2, Para, Spara } from '../../../../../common/TestTag';
import { Circle } from '../../../../../common/input';
import { moderateScale, ms, scale } from 'react-native-size-matters';
import Wrapper from '../../../../Wrapper';
import { Colors } from '../../../../../common/color';
import { fs } from '../../../../../common/fontSize';
import { Warning } from '../../../../../common/UsingChaldeanSystemDisclaimer';
import GradientInfoBox from '../../../../../common/gradientInfoBox';
import CommonBox from '../../../../../common/commonBox';
import CommonCard from '../../../../../common/commonCard';
import StatusBox from '../../../../../common/statusBox';

const WithPartnerAddressResults = ({ route }) => {
    const { partners = [] } = route.params.data || {};
    const compatiblePartners = partners.filter(partner => partner.businessAddressResult?.isFriendlyWithDestiny === true);
    const incompatiblePartners = partners.filter(partner => partner.businessAddressResult?.isFriendlyWithDestiny === false);

    return (
        <Wrapper>
             <GradientInfoBox
              highlightText={partners[0]?.businessAddressResult?.houseNumber}
              text={`Here's the numerological analysis of your business address:`}
            /> 
            {/* Number Calculation */}
            <CommonBox heading={"Address Number Calculation"}>
                    <CommonCard containerStyle={{justifyContent:'center',alignItems:'center'}} backgroundColor={Colors.bgGray50} >
                        <Para text={`Extracted numbers from "${partners[0]?.businessAddressResult?.houseNumber}":`} style={styles.centerText}/> 
                                  <View style={styles.row}>
                                    {partners[0]?.businessAddressResult?.houseNumbersDigits.map((d, index) => (
                                      <Text key={index} style={styles.number}>
                                        {d}
                                        {index !== partners[0]?.businessAddressResult?.houseNumbersDigits.length - 1 && (
                                          <Text style={styles.plus}>
                                            {'  '}+{'  '}
                                          </Text>
                                        )}
                                      </Text>
                                    ))}
                                    <Text style={styles.plus}> = </Text>
                                    <Text style={styles.number}>{partners[0]?.businessAddressResult?.totalSum}</Text>
                                  </View>
                                  <Para
                                    text={`Reduced to single digit  =  ${partners[0]?.businessAddressResult?.singleDigitSum}`}
                                    style={styles.centerText}
                                  />
                    </CommonCard>
                   
                   <Circle num={partners[0]?.businessAddressResult?.singleDigitSum} title="Address Number Value" />
            </CommonBox>

             {/* Partners Compatibility Analysis */}
            <CommonBox heading={"Partner Compatibility Analysis"}>
                 {partners.map((partner, index) => {
                    const isCompatible = partner.businessAddressResult?.isFriendlyWithDestiny;
                    return (
                        <CommonBox key={index}>
                            <View style={[styles.circleRow,{marginTop:moderateScale(0),justifyContent: 'space-between',}]}>
                                <H2 text={partner?.name || "N/A"}/>
                                 <StatusBox
                                            text={isCompatible ? 'Compatible' : 'Not Compatible'}
                                            textColor={isCompatible ? Colors.textGreen800 : Colors.textRed800}
                                            containerBorderColor={isCompatible ? Colors.borderGreen300 : Colors.borderRed300}
                                            containerColor={isCompatible ? Colors.bgGreen100 : Colors.bgRed50}
                                            showIcon={false}
                                            textStyle={{fontSize:fs.sm}}
                                            containerStyle={{ padding:ms(5),marginHorizontal:ms(0),paddingHorizontal:ms(10), marginTop: ms(0), }}
                                        />
                            </View>
                            <View style={styles.circleRow}>
                                <Circle num={partner?.businessAddressResult?.destinyNumber || 0} title="Destiny Number" />
                                <Circle num={partners[0]?.businessAddressResult?.singleDigitSum || 0} title="Address Number" />
                            </View>

                            <CommonCard textStyle={{fontWeight:'600'}} textColor={isCompatible ? Colors.textGreen700 : Colors.textRed700} text={isCompatible ? "✓ Favorable Match" : "✗ Challenging Match"} backgroundColor={isCompatible ? Colors.bgGreen100 : Colors.bgRed100}>
                                <Para
                                style={{color:isCompatible ? Colors.textGreen700 : Colors.textRed700}}
                                text={isCompatible ? `This business address is numerologically compatible with your destiny number. This combination supports success, growth, and positive energy flow in your business endeavors.` : `This business address creates some numerological challenges with your destiny number. Consider address modifications or additional remedies to enhance business harmony.`}
                                />
                            </CommonCard>
                        </CommonBox>
                    );
                })}
            </CommonBox>
             {/* Summary Section */}
            <CommonBox>
                <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:"center",justifyContent:'center'}}>
                    <CommonCard backgroundColor={Colors.bgGreen100} containerStyle={{alignItems:'center',width:'48%', marginTop: moderateScale(0),}}>
                        <Para text={compatiblePartners.length} style={{color:Colors.textGreen800,marginVertical: moderateScale(0),fontWeight:'700',}} />
                        <Para text={"Compatible Partners"} style={{color:Colors.textGreen700,marginVertical: moderateScale(0),fontSize:ms(10),textAlign:'center'}} />  
                    </CommonCard>
                    <CommonCard backgroundColor={Colors.bgRed50} containerStyle={{alignItems:'center',marginLeft:moderateScale(10),width:'48%', marginTop: moderateScale(0),}}>
                        <Para text={incompatiblePartners.length} style={{color:Colors.textRed800,fontWeight:'700',fontSize:ms(12), marginVertical: moderateScale(0),}}/>
                        <Para text={"Incompatible Partners"} style={{color:Colors.textRed700, marginVertical: moderateScale(0),fontSize:ms(10),textAlign:'center'}}  />      
                    </CommonCard>              
                </View>
            </CommonBox>

            {/* Note Section */}
            <Warning text=" This analysis considers each partner's numerological compatibility with the business address for optimal success." />

        </Wrapper>
    );
}

export default WithPartnerAddressResults

const styles = StyleSheet.create({
    digit: {
        fontSize: moderateScale(20),
        fontWeight: '700',
        color: '#2563EB',
    },
    centerText: {
        textAlign: 'center',
    },
       
    row: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        //marginTop: moderateScale(20),
        rowGap: ms(10),    
    },
    column: {
        flexDirection: 'column',
        justifyContent: 'center',
        marginTop: moderateScale(20),
        backgroundColor: '#f4f4f4ff',
        padding: ms(15),
        borderRadius: ms(10),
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
    circleRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        marginTop: moderateScale(10),
    },               
});