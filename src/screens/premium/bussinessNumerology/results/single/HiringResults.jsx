import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { moderateScale, ms } from 'react-native-size-matters';
import Wrapper from '../../../../Wrapper';
import { Colors } from '../../../../../common/color';
import { Warning } from '../../../../../common/UsingChaldeanSystemDisclaimer';
import { H2, Para } from '../../../../../common/TestTag';
import GradientInfoBox from '../../../../../common/gradientInfoBox';
import CommonCard from '../../../../../common/commonCard';
import StatusBox from '../../../../../common/statusBox';
import CommonBox from '../../../../../common/commonBox';

const HiringResults = ({ route }) => {
    const {
        ownerDob = '',
        empDob = '',
        brandName = '',
        businessAddress = '',
        isLuckyHiring = false,
    } = route.params.data || {};

    return (
        <Wrapper>
            {/* Header Section */}
            <GradientInfoBox
              highlightText={brandName}
              text={`Hiring compatibility analysis for`}
            />
            {/* Overall Compatibility Result */}
            <CommonBox heading={"Hiring Recommendation"} textStyle={{textAlign:"center"}} backgroundColor={isLuckyHiring ? Colors.bgGreen50 : Colors.bgRed50} borderColor={isLuckyHiring ? Colors.borderGreen200 : Colors.borderRed200}>
                <StatusBox
                text={isLuckyHiring ? 'Recommended for Hiring' : 'Not Recommended for Hiring'}
                textColor={isLuckyHiring ? Colors.textGreen700 : Colors.textRed700}
                containerBorderColor={isLuckyHiring ? Colors.borderGreen300 : Colors.borderRed300}
                containerColor={isLuckyHiring ? Colors.bgGreen100 : Colors.bgRed100}
                showIcon={false}
                containerStyle={{ padding:ms(10),marginHorizontal:ms(10) }}
                />
                <Para text={isLuckyHiring ? 'Congratulations. The candidate’s energy is highly compatible with your business. They align with your brand, workspace, and leadership style, making them an excellent choice for a senior role. To finalize onboarding, we recommend selecting a lucky joining date tailored to their destiny and psychic numbers for maximum success.' : 'The candidate does not meet the minimum compatibility score of 75%. Misalignments may create energy imbalance, communication issues, or challenges in adapting to your brand and workspace. For senior roles, we recommend hiring individuals whose energies are aligned with your business foundation for long-term growth and harmony.'} style={{textAlign:'justify',color:isLuckyHiring ? Colors.textGreen700 : Colors.textRed700}}/>        
            </CommonBox> 

             {/* Hiring Details */}
            <CommonBox heading={"Business & Employee Details"} >
                <CommonCard backgroundColor={Colors.bgBlue50} textStyle={{color:Colors.textBlue800,fontWeight:'600'}} text={"Business Information"} containerStyle={{alignItems:"center"}}>
                    <View style={{alignItems:"center"}}>
                        <Para text={`Brand Name:`} style={styles.paraText}/>
                        <H2 text={brandName} style={styles.h2Text}/>
                        
                        <Para text={`Business Address:`} style={styles.paraText}/>
                        <H2 text={businessAddress} style={styles.h2Text}/>

                        <Para text={`Owner Date of Birth:`} style={styles.paraText}/>
                        <H2 text={ownerDob} style={styles.h2Text}/>
                    </View>
                </CommonCard>

                 {/* Employee Information */}
                <CommonCard backgroundColor={isLuckyHiring ? Colors.bgGreen50 : Colors.bgRed50} textStyle={{color:isLuckyHiring ? Colors.textGreen800 : Colors.textRed800,fontWeight:'600'}} text={"Employee Information"} containerStyle={{alignItems:"center"}}>
                    <View style={{alignItems:"center"}}>
                        <Para text={`Employee Date of Birth:`} style={{textAlign:'center',marginVertical: moderateScale(0),color:isLuckyHiring ? Colors.textGreen700 : Colors.textRed700,fontWeight:'500',marginTop:ms(10)}}/>
                        <H2 text={empDob} style={{color:isLuckyHiring ? Colors.textGreen700 : Colors.textRed700,fontWeight:'700',textAlign:"center",fontSize:ms(14)}}/>
                        
                        <StatusBox
                            text={isLuckyHiring ? 'Can be Hired' : 'Not Recommended'}
                            textColor={isLuckyHiring ? Colors.textGreen700 : Colors.textRed700}
                            containerBorderColor={isLuckyHiring ? Colors.borderGreen300 : Colors.borderRed300}
                            containerColor={isLuckyHiring ? Colors.bgGreen100 : Colors.bgRed100}
                            showIcon={false}
                            textStyle={{fontSize:ms(14)}}
                            containerStyle={{ padding:ms(10), }}
                            />
                    </View>
                </CommonCard>
            </CommonBox>
             {/* Note Section */}
            <Warning text=" This analysis provides numerological insights to guide hiring decisions." />    
        </Wrapper>
    );
}

export default HiringResults

const styles = StyleSheet.create({
    paraText: {
       textAlign:'center',marginVertical: moderateScale(0),color:Colors.textBlue600,fontWeight:'600',marginTop:ms(10)
    },
    h2Text:{
        color:Colors.textBlue800,fontWeight:'700',textAlign:"center",fontSize:ms(14)
    }
});