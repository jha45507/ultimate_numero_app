import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { moderateScale, ms, scale } from 'react-native-size-matters';

import Wrapper from '../../../../Wrapper';
import { Circle } from '../../../../../common/input';
import { H2, H3, Para, Spara } from '../../../../../common/TestTag';
import { fs } from '../../../../../common/fontSize';
import { Colors } from '../../../../../common/color';
import { Information, Warning } from '../../../../../common/UsingChaldeanSystemDisclaimer';
import GradientInfoBox from '../../../../../common/gradientInfoBox';
import CommonCard from '../../../../../common/commonCard';
import CommonBox from '../../../../../common/commonBox';
import StatusBox from '../../../../../common/statusBox';

const BrandNameResult = ({ route }) => {
    const {
        owner = {},
        psychicNumber = 0,
        destinyNumber = 0,
        nameNumber = 0,
        luckyLetters = [],
        brandNamesResults = [],
    } = route.params.data || {};

    return (
        <Wrapper>
            {/* Header Section */}
            <GradientInfoBox
              highlightText={owner.name}
              text={`Brand name compatibility analysis for`}
              
            />           
            <Para text={"Based on numerological analysis of owner details and brand names"} style={{textAlign:'center'}}/>
            

            {/* Owner Numerological Profile */}
            <CommonBox heading={"Owner Numerological Profile"} textStyle={{textAlign:"center"}} >
                <CommonCard text={owner.name} textStyle={{textAlign:"center"}} backgroundColor={Colors.bgBlue50} >
                    {/* CIRCLE BOXES */}
                    <View style={styles.circleRow}>
                        <Circle num={nameNumber} title="Name Number" />
                        <Circle num={psychicNumber} title="Psychic Number" />
                        <Circle num={destinyNumber} title="Destiny Number" />
                    </View>
                    <CommonCard text={"Lucky Letters:"} backgroundColor={Colors.bgBlue100} textStyle={{textAlign:"center",fontWeight:'600'}}>
                        <View style={styles.letterRow}>
                        {luckyLetters.map((letter, idx) => (
                            <View key={idx} style={styles.letterCircle}>
                                <Text style={styles.letterText}>{letter}</Text>
                            </View>
                        ))}
                    </View>
                    <Para text="Starting brand names with these letters is considered auspicious for you." style={{textAlign:'center',color:Colors.textBlue800}} />
                    </CommonCard>

                </CommonCard>
            </CommonBox>
            {/* Brand Names Analysis */}
            <CommonBox heading={`Brand Names Compatibility Analysis`}>
                {brandNamesResults.map((result, index) => {
                    const isGoodBrandName = result.isCompatibleWithDestinyNumber;
                    const isDestinyCompatible = result.isCompatibleWithDestinyNumber;
                    const isCompatibleWithBoth = result.isCompatibleWithBoth;
                    return (
                    <CommonBox key={index} heading={result.brandName} titleStyle={{fontSize:scale(16), color:Colors.primary}}>
                        {/* Brand Name Details */}
                        <View style={styles.brandRow}>
                            {/* <View style={[styles.brandBox,]}> */}
                                {/* <Text style={styles.brandName}>{result.brandName}</Text> */}
                                <Circle num={result.brandNameNumber} title={`Brand Name Number`}/>
                            {/* </View> */}
                            {/* Compatibility Score */}
                            <StatusBox
                                text={isCompatibleWithBoth ? 'Compatible' : isDestinyCompatible ? 'Compatible' : 'Not Compatible'}
                                textColor={isGoodBrandName ? Colors.textGreen700 : Colors.textRed700}
                                containerBorderColor={isGoodBrandName ? Colors.borderGreen300 : Colors.borderRed300}
                                containerColor={isGoodBrandName ? Colors.bgGreen100 : Colors.bgRed100}
                                showIcon={false}
                                textStyle={{fontSize:fs.s}}
                                containerStyle={{ padding:ms(10),marginTop: ms(0),marginBottom: ms(20) }}
                            />
                        </View>

                        {/* Compatibility Breakdown */}
                        <CommonCard text={'Numerological Compatibility:'} textStyle={{color:Colors.labelColor,fontSize:fs.sm}} backgroundColor={Colors.bgGray50} >
                              <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:"center",justifyContent:'center'}}>
                                    <CommonCard backgroundColor={result.isCompatibleWithDestinyNumber ? Colors.bgGreen100 : Colors.bgRed50} containerStyle={{alignItems:'center',width:'50%'}}>
                                        <Para text="Destiny Number" style={{marginVertical: moderateScale(0),fontWeight:'700',fontSize:ms(12),textAlign:'center'}} />
                                        <Para text={result.isCompatibleWithDestinyNumber ? 'Compatible' : 'Not Compatible'} style={{lineHeight: 20, marginVertical: moderateScale(0),fontSize:ms(10)}} />  

                                    </CommonCard>
                                     <CommonCard backgroundColor={result.isCompatibleWithNameNumber ? Colors.bgGreen100 : Colors.bgRed50} containerStyle={{alignItems:'center',marginLeft:moderateScale(10),width:'50%'}}>
                                        <Para text="Name Number" style={{fontWeight:'700',fontSize:ms(12),marginVertical: moderateScale(0),textAlign:'center'}}/>
                                        <Para text={result.isCompatibleWithNameNumber ? 'Compatible' : 'Not Compatible'} style={{marginVertical: moderateScale(0),fontSize:ms(10)}}  />      
                                    </CommonCard>
                              </View>
                        </CommonCard>
                        
                        {/* Recommendations */}
                        {result.isCompatibleWithDestinyNumber && result.isCompatibleWithNameNumber ? (                        
                            <CommonCard backgroundColor={Colors.bgGreen50}>
                                <Para style={{color:Colors.textGreen700}} text={"Both your Destiny Number and Name Number match with the business name. This is an ideal combination that supports strong visibility, decision-making, and natural expansion."} />
                            </CommonCard>
                        ) : result.isCompatibleWithDestinyNumber && !result.isCompatibleWithNameNumber ? (
                            <CommonCard backgroundColor={Colors.bgGreen50}>
                                <Para style={{color:Colors.textGreen700}} text={"Only your Name Number matches. This brings weaker support and may result in slower brand recognition, scattered energy, or lesser client connection."} />
                            </CommonCard>
                        ) : (result.isCompatibleWithNameNumber && (
                            <CommonCard backgroundColor={Colors.bgGreen50}>
                                <Para style={{color:Colors.textGreen700}} text={"Only your Name Number matches. This brings weaker support and may result in slower brand recognition, scattered energy, or lesser client connection."} />
                            </CommonCard>
                        ))}

                        {!result.isCompatibleWithDestinyNumber && !result.isCompatibleWithNameNumber && ( 
                            <CommonCard backgroundColor={Colors.bgRed50}>
                                <Para style={{color:Colors.textRed700}} text={"Neither your Destiny Number nor Name Number matches with the business name. This indicates a major disconnect between you and your brand’s energy. Such a mismatch can lead to confusion, lack of clarity, slow progress, or repeated challenges in business execution"} />
                            </CommonCard>
                        )}
                        {/* First Letter Suggestions */}
                        {!result.isFirstLetterLucky ? (
                            <CommonCard text={"First Letter Suggestion"} textStyle={{color:Colors.textYellow500,fontWeight:'600',fontSize:ms(14)}} backgroundColor={Colors.bgYellow50}>
                                <Para style={{color:Colors.textYellow500,fontSize:ms(12)}} text={`The First Alphabet of Business Name ${result.brandName.charAt(0).toUpperCase()} Does Not Match Your Name and Psychic Number`} />
                            </CommonCard>
                        ) : (
                            <CommonCard text={"First Letter Suggestion"} textStyle={{color:Colors.textGreen800}} backgroundColor={Colors.bgGreen50}>
                                <Para style={{color:Colors.textGreen700,fontSize:ms(12)}} text={`The First Alphabet of Business Name ${result.brandName.charAt(0).toUpperCase()} Matches Your Name and Psychic Number`} />
                            </CommonCard>
                        )}                      
                    </CommonBox>
                  );
                 })}
            </CommonBox>
            {/* Disclaimer */}
            <Warning
                text=" This brand name compatibility analysis is based on numerological principles derived from your personal details."
            />
        </Wrapper>
    );
};

export default BrandNameResult;

const styles = StyleSheet.create({
    letterRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', paddingVertical: ms(10) },
    letterCircle: {
        backgroundColor: '#BFDBFE',
        width: ms(32),
        height: ms(32),
        borderRadius: ms(16),
        alignItems: 'center',
        justifyContent: 'center',
        margin: 3,
    },
    letterText: { color: '#1E3A8A', fontWeight: '600',fontSize: fs.m },
    brandRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    brandBox: { alignItems: 'left',width:'50%'},
    brandName: { fontSize: fs.xl, fontWeight: '500', color: Colors.primary, textAlign: 'center', },
    circleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: moderateScale(10),
    },
});
