import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Wrapper from '../../../../Wrapper';
import { H2, Para, Spara } from '../../../../../common/TestTag';
import { Circle } from '../../../../../common/input';
import { moderateScale, ms } from 'react-native-size-matters';
import { fs } from '../../../../../common/fontSize';
import { Colors } from '../../../../../common/color';
import { Information, Warning } from '../../../../../common/UsingChaldeanSystemDisclaimer';
import GradientInfoBox from '../../../../../common/gradientInfoBox';
import CommonBox from '../../../../../common/commonBox';
import CommonCard from '../../../../../common/commonCard';
import StatusBox from '../../../../../common/statusBox';

const WithPartnerBrandNameResults = ({ route }) => {
    const {
        brandName = "",
        isBrandNameLucky = false,
        brandNameNumber = 0,
        brandNamesResults = [],
    } = route.params.data || {};

    const compatibilityStyles = {
        red: {
            containerColor: Colors.bgRed100,
            borderColor: Colors.borderRed200,
            textColor: Colors.textRed800,
        },
        green: {
            containerColor: Colors.bgGreen100,
            borderColor: Colors.borderGreen200,
            textColor: Colors.textGreen800,
        },
        yellow: {
            containerColor: Colors.bgYellow100,
            borderColor: Colors.borderYellow200,
            textColor: Colors.textYellow500,
        },
        gray: {
            containerColor: Colors.bgGray50,
            borderColor: Colors.borderGray200,
            textColor: Colors.text,
        },
    };


    return (
        <Wrapper>
            {/* Header Section */}
            <GradientInfoBox highlightText={brandName} text={`Brand name compatibility analysis for`}/>           
            <Para text={"Based on numerological analysis of brand name and business partners"} style={{textAlign:'center'}}/>
            
            <CommonBox heading={'Brand Name Analysis'}>
                <CommonCard containerStyle={{alignItems:'center'}} text={brandName} backgroundColor={Colors.bgBlue50}>
                    <Circle num={brandNameNumber} title={`Brand Name Number`} />
                </CommonCard>
            </CommonBox>

              <CommonBox heading={`Partners Compatibility Analysis`}>
                {brandNamesResults.map((result, index) => {
                    // const isGoodBrandName = result.isCompatibleWithDestinyNumber;
                    // const isDestinyCompatible = result.isCompatibleWithDestinyNumber;
                    // const isCompatibleWithBoth = result.isCompatibleWithBoth;
                    const partner = result.partner;
                    const isDestinyCompatible = partner.isCompatibleWithDestinyNumber === 1;
                    const isNameCompatible = partner.isCompatibleWithNameNumber === 1;
                    const isBothCompatible = partner.isCompatibleWithBoth === 1;

                    let compatibilityStatus = 'Not Compatible';
                    let compatibilityColor = compatibilityStyles.red;
                            
                    if (isBothCompatible) {
                        compatibilityStatus = 'Compatible';
                        compatibilityColor = compatibilityStyles.green;
                    } else if (isDestinyCompatible) {
                        compatibilityStatus = 'Compatible';
                        compatibilityColor = compatibilityStyles.yellow;
                    }
                    const { containerColor, borderColor, textColor } = compatibilityColor;
                    return (
                    <CommonBox heading={partner.name} key={index} >
                                {/* CIRCLE BOXES */}
                                <View style={styles.circleRow}>
                                    <Circle num={partner.nameNumber} title="Name Number" />
                                    <Circle num={partner.psychicNumber} title="Psychic Number" />
                                    <Circle num={partner.destinyNumber} title="Destiny Number" />
                                </View>
                                <Para text={`DOB: ${new Date(partner.dateOfBirth).toLocaleDateString()}`}style={{textAlign:'center',fontWeight:500}} />
                                <StatusBox
                                    text={compatibilityStatus}
                                    textColor={textColor}
                                    containerBorderColor={borderColor}
                                    containerColor={containerColor}
                                    showIcon={false}
                                    textStyle={{fontSize:fs.sm}}
                                    containerStyle={{ padding:ms(10), }}
                                />

                        {/* Compatibility Breakdown */}
                        <CommonCard text={'Numerological Compatibility:'} textStyle={{color:Colors.labelColor,fontSize:fs.sm}} backgroundColor={Colors.bgGray50} >
                              <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:"center",justifyContent:'center'}}>
                                    <CommonCard backgroundColor={isDestinyCompatible? Colors.bgGreen100 : Colors.bgRed50} containerStyle={{alignItems:'center',width:'50%'}}>
                                        <Para text="Destiny Number" style={{ marginVertical: moderateScale(0),fontWeight:'700',fontSize:ms(12),textAlign:'center'}} />
                                        <Para text={isDestinyCompatible? 'Compatible' : 'Not Compatible'} style={{ marginVertical: moderateScale(0),fontSize:ms(10)}} />  

                                    </CommonCard>
                                     <CommonCard backgroundColor={isNameCompatible ? Colors.bgGreen100 : Colors.bgRed50} containerStyle={{alignItems:'center',marginLeft:moderateScale(10),width:'50%'}}>
                                        <Para text="Name Number" style={{fontWeight:'700',fontSize:ms(12), marginVertical: moderateScale(0),textAlign:'center'}}/>
                                        <Para text={isNameCompatible ? 'Compatible' : 'Not Compatible'} style={{ marginVertical: moderateScale(0),fontSize:ms(10)}}  />      
                                    </CommonCard>
                              </View>
                        </CommonCard>
                        
                        {/* Recommendations */}
                        {isBothCompatible ? (                        
                            <Warning showIcon={false} borderColor={Colors.bgGreen50} backgroundColor={Colors.bgGreen50} titleColor={Colors.textGreen700} textColor={Colors.textGreen700} title='Excellent Choice!' text={` Both Destiny Number and Name Number are compatible with the brand name.This partner brings strong alignment that supports business visibility, decision-making, and natural expansion.`}/>
                        ) : isDestinyCompatible ? (
                            <Warning  showIcon={false} borderColor={Colors.bgYellow50} backgroundColor={Colors.bgYellow50} titleColor={Colors.textYellow400} textColor={Colors.textYellow500} title='Good Compatibility!' text={` The Destiny Number is compatible with the brand name. While the Name Number doesn't match, this partnership can still work well with some adjustments. Focus on leveraging the partner's core strengths in business decisions.`}/>
                        ) : (
                            <Warning showIcon={false} borderColor={Colors.bgRed50} backgroundColor={Colors.bgRed50} titleColor={Colors.textRed700} textColor={Colors.textRed700} title='Needs Consideration:' text={` The Destiny Number is not compatible with the brand name. This indicates a potential disconnect that could lead to confusion, lack of clarity, slow progress, or repeated challenges in business execution with this partner.`}/>
                        )}
                    </CommonBox>
                  );
                 })}
            </CommonBox>
            {/* Important Note */}
            <Warning text={` This brand name compatibility analysis is based on numerological principles derived from your partner's personal details.`} />
        </Wrapper>
    );
}

export default WithPartnerBrandNameResults

const styles = StyleSheet.create({  
circleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: moderateScale(10),
},
});