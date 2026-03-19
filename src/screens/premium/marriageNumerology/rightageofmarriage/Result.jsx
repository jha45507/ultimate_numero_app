import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { scale, verticalScale, moderateScale, ms } from 'react-native-size-matters';
import Wrapper from '../../../Wrapper';
import { H2, Para } from '../../../../common/TestTag';
import { Circle, PremiumText } from '../../../../common/input';
import { Colors } from '../../../../common/color';
import { fs } from '../../../../common/fontSize';
import { Warning } from '../../../../common/UsingChaldeanSystemDisclaimer';
import Icon from '../../../../common/icons';
import GradientInfoBox from '../../../../common/gradientInfoBox';
import CommonCard from '../../../../common/commonCard';
import CommonBox from '../../../../common/commonBox';
import StatusBox from '../../../../common/statusBox';

const Result = ({ route }) => {
    const {
        mainAge = 0,
        chronologicalAge = 0,
        ageSingleDigit = 0,
        destinyNumber = 0,
        singleDigitOfChronologicalAge = 0,
        isFriendly = 0,
        fullName = 'N/A',
        next10YearAgesResults = [],
    } = route?.params?.data || {};

    return (
        <Wrapper>
            {/* Header */}
            <GradientInfoBox
              highlightText={fullName}
              text={`Marriage timing analysis for`}
            />

            {/* Personal Profile */}
            <CommonCard text={'Personal Numerological Profile'}>
                 
                <Para text={"Your current numerological profile for marriage analysis:"} style={{textAlign:'center'}}/>
                {/* CIRCLE BOXES */}
                <View style={styles.circleRow}>
                <Circle num={`${mainAge}+`} title="Current Age" />
                <Circle num={destinyNumber} title="Destiny Number" />
                <Circle num={singleDigitOfChronologicalAge} title="Age Number" />
                </View>
               
            </CommonCard>

             {/* Marriage Timing Analysis */}
            <CommonBox heading={"Marriage Timing Analysis"} backgroundColor={isFriendly === 1 ? Colors.bgGreen50 : Colors.bgRed50} borderColor={isFriendly === 1 ? Colors.borderGreen200 : Colors.borderRed200}>
                  <H2 text={`Current Age: ${mainAge}+ years`} style={styles.headingText}/>

                   <Circle num={chronologicalAge} title="Chronological Age" />
                   <StatusBox
                        text={isFriendly === 1 ? 'Perfect Time for Marriage' : 'Not the Right Time'}
                        textColor={isFriendly === 1 ? Colors.textGreen700 : Colors.textRed700}
                        containerBorderColor={
                        isFriendly === 1 ? Colors.borderGreen300 : Colors.borderRed300
                        }
                        containerColor={isFriendly === 1 ? Colors.bgGreen100 : Colors.bgRed100}
                        showIcon={false}
                    />

                    {isFriendly === 1 ? (
                      <>
                        <Para style={{color:Colors.textGreen700,paddingTop:ms(10)}} text={`Excellent! At age ${mainAge}, your numerological profile is perfectly aligned for marriage. This is an auspicious time to take this important life step.`}/>
                      </>
                    ) : (
                      <>
                        <Para style={{color:Colors.textRed700,paddingTop:ms(10)}} text={`At age ${mainAge}, your numerological alignment suggests this may not be the most favorable time for marriage. Consider waiting for a more auspicious period.`}/>
                        
                        <Warning  backgroundColor={Colors.bgRed100} borderColor={Colors.bgRed50} titleColor={Colors.textRed800} textColor={Colors.textRed700} showIcon={false} title={fullName} text={`, your current age cycle doesn't fully align with your Destiny Number just yet. While love may be present, the energies surrounding commitment and long-term stability may not be at their strongest right now. This doesn't mean you can&apos;t get married, but waiting for the right timing could bring more harmony, growth, and lasting happiness.`}/>
                      
                        <CommonCard backgroundColor={Colors.bgRed100} text={`Recommendations:`} textColor={Colors.textRed700}>
                            <Para style={{color:Colors.textRed700,textAlign:'left',fontSize:fs.sm}} text={`Consider waiting for a more numerologically favorable age when your personal vibrations will better support a successful marriage.`}/>
                        </CommonCard>
                      </>
                )}
            </CommonBox>
            
            {/* Next 10 Years Analysis */}
            <CommonBox heading="Next 10 Years Marriage Timing Forecast">
                <Para text={`Based on your numerological profile, here's your marriage timing forecast for the next 10 years`} style={{textAlign:'center',marginVertical:moderateScale(0)}}/>
                {next10YearAgesResults.map((yearData, index) => (
                    <CommonBox key={index} backgroundColor={yearData.isFriendly === 1 ? Colors.bgGreen50 : Colors.bgRed50} borderColor={yearData.isFriendly === 1 ? Colors.borderGreen200 : Colors.borderRed200}>
                      <View style={{flexDirection:'row', justifyContent:'space-between',}}>
                           <View style={{flexDirection:"row",alignItems:"center"}}>
                                <View style={[styles.leftIcon,{backgroundColor:yearData.isFriendly === 1 ?  Colors.bgGreen100 : Colors.bgRed100}]}>
                                    <Text style={[styles.leftText,{color: yearData.isFriendly === 1 ? Colors.textGreen700 : Colors.textRed700}]}>{yearData.age}</Text>
                                </View>
                            <View style={styles.textContainer}>    
                                <Text style={[styles.title, ]}>{`Current Age: ${yearData.age}`}</Text>
                                 <Text style={[styles.subtitle]}>{`Chronological Age: ${yearData.chronologicalAge}`}</Text>
                            </View>
                           </View>
                            <StatusBox
                                text={yearData.isFriendly ? '✓ Recommended' : '✗ Avoid'}
                                textColor={yearData.isFriendly ? Colors.textGreen700 : Colors.textRed700}
                                iconName={yearData.isFriendly ? 'check' : 'close'}
                                iconColor={yearData.isFriendly ? Colors.textGreen700 : Colors.textRed700}
                                containerBorderColor={yearData.isFriendly ? Colors.borderGreen300 : Colors.borderRed300}
                                containerColor={yearData.isFriendly ? Colors.bgGreen100 : Colors.bgRed100}
                                showIcon={false}
                                textStyle={{fontSize:fs.s}}
                                containerStyle={{ padding:ms(5),marginHorizontal:ms(0),marginVertical:ms(10) }}
                            />
                      </View>

                      <View style={{flexDirection:'row',justifyContent:"space-between",}}>
                        <CommonCard containerStyle={{width:'48%',}} backgroundColor={yearData.isFriendly === 1 ? Colors.bgGreen100 : Colors.bgRed100} >
                            <View style={{alignItems:'center'}}>
                                <Text style={{color:Colors.text,fontSize:fs.sm,fontWeight:'500'}} >Chrono Number</Text>
                                <Text style={{color:Colors.black,fontSize:fs.sm,fontWeight:'bold',marginTop:ms(5)}} >{yearData.singleDigitOfChronologicalAge}</Text>
                            </View>
                        </CommonCard>

                        <CommonCard containerStyle={{width:'48%',}} backgroundColor={yearData.isFriendly === 1 ? Colors.bgGreen100 : Colors.bgRed100} >
                            <View style={{alignItems:'center'}}>
                                <Text style={{color:Colors.text,fontSize:fs.sm,fontWeight:'500'}} >Destiny Number</Text>
                                <Text style={{color:Colors.black,fontSize:fs.sm,fontWeight:'bold',marginTop:ms(5)}} >{yearData.destinyNumber}</Text>
                            </View>
                        </CommonCard>

                      </View>
                    
                    <Para style={{color:yearData.isFriendly ? Colors.textGreen700 : Colors.textRed700,textAlign:'center',fontSize:fs.sm}} text= {yearData.isFriendly === 1 ? 'Right time for marriage' : 'Not right time for marriage'}/>  
                    </CommonBox>
                 ))}
            </CommonBox>

            {/* Note Section */}
            <Warning text={`This analysis provides numerological guidance for marriage timing based on your current age and destiny number.\n\nWhile numerology offers valuable insights for optimal timing, the most important factors for a successful marriage are love, understanding, compatibility, emotional readiness, and mutual respect between partners.`} />
        </Wrapper >
    );
}

export default Result
const styles = StyleSheet.create({
    headingText: {
        fontSize: moderateScale(16),
        fontWeight: '700',
        color: '#111',
        textAlign:'center'
    },
    circleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: moderateScale(20),
    },
    textContainer: {
        flex: 0,
        paddingHorizontal: moderateScale(6),
   },
  title: {
   color: Colors.black,
   fontSize: fs.sm,
   fontWeight: '700',
  },
  subtitle: {
    marginTop: moderateScale(2),
    color: Colors.text,
    fontSize: fs.s,
    fontWeight: '400',
  },
  leftIcon: {
    width: moderateScale(46),
    height: moderateScale(46),
    borderRadius: moderateScale(23),
    alignItems: 'center',
    justifyContent: 'center',
  },
  leftText: {
    //color: Colors.white,
    fontSize: moderateScale(18),
    fontWeight: '800',
  },
});