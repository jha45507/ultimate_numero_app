import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { scale, verticalScale, moderateScale, ms } from 'react-native-size-matters';
import Wrapper from '../../../Wrapper';
import { H2, Para } from '../../../../common/TestTag';
import { Circle, PremiumText } from '../../../../common/input';
import LinearGradient from 'react-native-linear-gradient';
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
                <Para text={`Based on your numerological profile, here's your marriage timing forecast for the next 10 years`} style={{textAlign:'center'}}/>
                {next10YearAgesResults.map((yearData, index) => (
                    <CommonBox key={index} backgroundColor={yearData.isFriendly === 1 ? Colors.bgGreen50 : Colors.bgRed50} borderColor={yearData.isFriendly === 1 ? Colors.borderGreen200 : Colors.borderRed200}>
                      <View style={{flexDirection:'row', justifyContent:'space-between',}}>
                           <View style={{flexDirection:"row",alignItems:"center"}}>
                                <View style={[styles.leftIcon,{backgroundColor:yearData.isFriendly === 1 ?  Colors.bgGreen100 : Colors.bgRed100}]}>
                                    <Text style={[styles.leftText,{color: yearData.isFriendly === 1 ? Colors.textGreen700 : Colors.textRed700}]}>{yearData.age}</Text>
                                </View>
                            <View style={styles.textContainer}>    
                                <Text style={[styles.title, ]}>{`Age ${yearData.age}`}</Text>
                                 <Text style={[styles.subtitle]}>{`Chronological: ${yearData.chronologicalAge}`}</Text>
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

            {/* Marriage Timing Analysis */}
            {/* <View style={[
                styles.analysisCard, isFriendly === 1 ?
                    { backgroundColor: "#f2fff2ff", }
                    :
                    { backgroundColor: "#fff5f5ff", },
                { marginTop: ms(15), elevation: 4, padding: ms(10), borderRadius: ms(10) }
            ]}
            >
                <H2 text="Marriage Timing Analysis" />
                <View style={styles.textCenter}>
                    <Text style={styles.headingText}>Current Age: {mainAge}+ years</Text>
                    <View style={styles.centerBox}>
                        <Circle num={chronologicalAge} />
                        <Para text="Chronological Age" />
                    </View>
                    <View
                        style={[
                            styles.statusBox,
                            isFriendly === 1 ? styles.greenStatus : styles.redStatus,
                        ]}
                    >
                        <Text style={styles.statusText}>
                            {isFriendly === 1 ? 'Perfect Time for Marriage' : 'Not the Right Time'}
                        </Text>
                    </View>
                </View>

                {isFriendly === 1 ? (
                    <View>
                        <Text style={[styles.message, { color: '#15803d' }]}>
                            Excellent! At age {mainAge}, your numerological profile is perfectly aligned for
                            marriage. This is an auspicious time to take this important life step.
                        </Text>

                        <View style={styles.benefitBox}>
                            <Text style={[{ color: '#166534', fontSize: fs.m, lineHeight: ms(20), fontWeight: 600, marginBottom: ms(10) }]}>
                                Benefits of marrying at this age:
                            </Text>
                            {[
                                `Your age number ${singleDigitOfChronologicalAge} harmonizes with your destiny number ${destinyNumber}`,
                                'Optimal emotional and spiritual maturity for marriage',
                                'Favorable energy for building a strong foundation',
                                'Enhanced prospects for marital happiness and success',
                                'Positive vibrations support long-term compatibility',
                            ].map((point, i) => (
                                <View key={i} style={styles.listItem}>
                                    <Text style={styles.tick}>✓</Text>
                                    <Text style={styles.listText}>{point}</Text>
                                </View>
                            ))}
                        </View>
                    </View>
                ) : (
                    <View>
                        <Text style={[{ color: '#b91c1c', fontSize: fs.sm, lineHeight: ms(20), }]}>
                            At age {mainAge}, your numerological alignment suggests this may not be the most
                            favorable time for marriage. Consider waiting for a more auspicious period.
                        </Text>

                        <View style={styles.warningBox}>
                            <Text style={[styles.sectionTitle, { color: '#991b1b' }]}>Current challenges:</Text>
                            {[
                                `Age number ${singleDigitOfChronologicalAge} doesn't align harmoniously with destiny number ${destinyNumber}`,
                                'May require extra effort to establish marital harmony',
                                'Current life phase may not support optimal relationship growth',
                                'Timing could affect long-term marital success',
                            ].map((point, i) => (
                                <View key={i} style={styles.listItem}>
                                    <Icon color='red' name="dot-single" size={ms(20)} type="Entypo" />
                                    <Text style={styles.listText}>{point}</Text>
                                </View>
                            ))}
                        </View>

                        <View style={styles.recommendBox}>
                            <Text style={[styles.sectionTitle, { color: '#991b1b' }]}>Recommendation:</Text>
                            <Text style={styles.listText}>
                                Consider waiting for a more numerologically favorable age when your personal
                                vibrations will better support a successful marriage.
                            </Text>
                        </View>
                    </View>
                )}
            </View> */}

            {/* <AgeAnalysisSection mainAge={mainAge} singleDigitOfChronologicalAge={singleDigitOfChronologicalAge} destinyNumber={destinyNumber} /> */}

            {/* Final Recommendation */}
            {/* <View>
                <H2 text="Final Recommendation" style={{ marginVertical: ms(15) }} />
                <View
                    style={[
                        styles.finalCard,
                        isFriendly === 1 ? styles.finalGreen : styles.finalRed,
                    ]}
                >
                    <Text
                        style={[
                            styles.finalHeading,
                            isFriendly === 1 ? styles.greenText : styles.redText,
                        ]}
                    >
                        {isFriendly === 1 ? 'Proceed with Confidence' : 'Consider Waiting'}
                    </Text>

                    <Text
                        style={[
                            styles.finalMessage,
                            isFriendly === 1 ? styles.greenText : styles.redText,
                        ]}
                    >
                        {isFriendly === 1
                            ? `${fullName}, at age ${mainAge}, your numerological profile strongly supports marriage. This is an excellent time to embark on this beautiful journey with confidence and optimism.`
                            : `${fullName}, while age ${mainAge} may not be the most numerologically favorable time for marriage, remember that timing is just one factor. Focus on personal growth and wait for better alignment for optimal results.`}
                    </Text>
                </View>
            </View> */}
        </Wrapper >
    );
}

export default Result

// const AgeAnalysisSection = ({ mainAge, singleDigitOfChronologicalAge, destinyNumber }) => {
//     return (
//         <>
//             {/* Age Analysis Breakdown */}
//             <View>
//                 <H2 text="Detailed Age Analysis" style={{ marginVertical: ms(15) }} />

//                 <View style={styles.analysisContainer}>
//                     {/* Current Age Analysis */}
//                     <View style={styles.blueBox}>
//                         <Text style={[styles.sectionTitle, { color: '#1e40af' }]}>
//                             Current Age Analysis
//                         </Text>

//                         <View style={styles.centered}>
//                             <View style={styles.inlineRow}>
//                                 <Circle num={mainAge} />
//                                 <Text style={styles.arrow}>→</Text>
//                                 <Circle num={singleDigitOfChronologicalAge} />
//                             </View>
//                             <Text style={[styles.smallText, { color: '#1d4ed8' }]}>
//                                 Age {mainAge} reduces to {singleDigitOfChronologicalAge}
//                             </Text>
//                         </View>
//                     </View>

//                     {/* Destiny Number Analysis */}
//                     <View style={styles.purpleBox}>
//                         <Text style={[styles.sectionTitle, { color: '#6b21a8' }]}>
//                             Destiny Number Impact
//                         </Text>

//                         <View style={styles.centered}>
//                             <Circle num={destinyNumber} />
//                             <Text style={[styles.smallText, { color: '#7e22ce', marginTop: verticalScale(4) }]}>
//                                 Your life path number for marriage compatibility
//                             </Text>
//                         </View>
//                     </View>
//                 </View>
//             </View>

//             {/* Marriage Guidelines */}
//             <View>
//                 <H2 text="Marriage Timing Guidelines" style={{ marginVertical: ms(15) }} />
//                 <View style={{}}>
//                     {/* Favorable Timing */}
//                     <View style={styles.greenBox}>
//                         <Text style={[styles.sectionTitle, { color: '#166534' }]}>
//                             For Favorable Timing:
//                         </Text>
//                         <Text style={[styles.normalText, { color: '#15803d' }]}>
//                             When your age number harmonizes with your destiny number, marriage tends to bring
//                             greater happiness, understanding, and long-term success.
//                         </Text>
//                     </View>

//                     {/* Unfavorable Timing */}
//                     <View style={styles.redBox}>
//                         <Text style={[styles.sectionTitle, { color: '#991b1b' }]}>
//                             For Unfavorable Timing:
//                         </Text>
//                         <Text style={[styles.normalText, { color: '#b91c1c' }]}>
//                             When numbers don't align, consider personal growth, career development, or waiting for
//                             a more auspicious time to ensure marital harmony.
//                         </Text>
//                     </View>
//                 </View>

//                 {/* Important Considerations */}
//                 <View style={[styles.indigoBox, { marginTop: ms(20) }]}>
//                     <Text style={[styles.sectionTitle, { color: '#3730a3' }]}>
//                         Important Considerations:
//                     </Text>

//                     {[
//                         'Age number represents your current life phase energy',
//                         'Destiny number influences your overall life purpose and compatibility',
//                         'Harmonious alignment supports successful marriage foundation',
//                         'Proper timing enhances understanding and mutual growth',
//                     ].map((point, i) => (
//                         <View key={i} style={styles.listItem}>
//                             <Text style={styles.bullet}>•</Text>
//                             <Text style={[styles.listText, { color: '#3730a3' }]}>{point}</Text>
//                         </View>
//                     ))}
//                 </View>
//             </View>
//         </>
//     );
// };

const styles = StyleSheet.create({
    headerCard: {
        backgroundColor: 'white',
        borderRadius: ms(5),
        elevation: 5,
        marginBottom: ms(15),
    },
    headerText: {
        color: 'white',
        fontSize: fs.m,
        textAlign: 'justify',
        lineHeight: ms(22),
        fontWeight: '500',
    },
    gradient: { borderRadius: ms(5), paddingVertical: ms(15), paddingHorizontal: ms(15) },
    highlight: {
        fontSize: fs.m,
        color: 'rgba(9, 255, 0, 1)', fontWeight: '600'
    },
    container: {
        padding: moderateScale(12),
    },
    centeredContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: moderateScale(20),
    },
    infoText: {
        fontSize: moderateScale(14),
        textAlign: 'center',
        marginBottom: verticalScale(10),
        color: '#555',
    },
    enterButton: {
        backgroundColor: '#6366F1',
        paddingVertical: verticalScale(10),
        paddingHorizontal: scale(20),
        borderRadius: moderateScale(6),
    },
    enterButtonText: {
        color: '#fff',
        fontWeight: '600',
    },
    textCenter: { alignItems: 'center', marginVertical: verticalScale(10) },
    bold: { fontWeight: '700' },
    grayBox: {
        backgroundColor: '#f9fafb',
        padding: moderateScale(12),
        borderRadius: moderateScale(8),
        marginBottom: verticalScale(10),
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: 'white',
        elevation: 4,
        borderRadius: ms(10),
        padding: ms(10),
    },
    headingText: {
        fontSize: moderateScale(16),
        fontWeight: '700',
        color: '#111',
        textAlign:'center'
    },
    statusBox: {
        borderRadius: 30,
        paddingVertical: verticalScale(8),
        paddingHorizontal: scale(20),
        marginTop: verticalScale(6),
    },
    greenStatus: {
        backgroundColor: '#dcfce7',
        borderColor: '#bbf7d0',
        borderWidth: 1,
    },
    redStatus: {
        backgroundColor: '#fee2e2',
        borderColor: '#fecaca',
        borderWidth: 1,
    },
    // statusText: {
    //     fontSize: moderateScale(14),
    //     fontWeight: '600',
    // },
    benefitBox: {
        backgroundColor: '#dcfce7',
        borderRadius: moderateScale(8),
        padding: moderateScale(10),
        marginTop: verticalScale(10),
    },
    warningBox: {
        backgroundColor: '#fee2e2',
        borderRadius: moderateScale(8),
        padding: moderateScale(10),
        marginTop: verticalScale(10),
    },
    recommendBox: {
        backgroundColor: '#fef2f2',
        borderRadius: moderateScale(8),
        padding: moderateScale(10),
        marginTop: verticalScale(10),
        borderWidth: 1,
        borderColor: '#fecaca',
    },
    message: {
        textAlign: 'justify',
        marginVertical: verticalScale(6),
        fontSize: fs.m,
        lineHeight: ms(25)
    },
    listItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        alignItems: 'flex-start'
    },
    tick: { color: '#15803d', marginRight: scale(6), fontSize: fs.l },
    warn: { color: '#b91c1c', marginRight: scale(6), fontSize: fs.l },
    listText: {
        fontSize: fs.sm,
        lineHeight: ms(20),
        color: '#333',
        flex: 1,
    },
    finalCard: {
        padding: moderateScale(16),
        borderRadius: moderateScale(12),
        borderWidth: 2,
    },
    finalGreen: {
        backgroundColor: '#ecfdf5',
        borderColor: '#bbf7d0',
    },
    finalRed: {
        backgroundColor: '#fef2f2',
        borderColor: '#fecaca',
    },
    finalHeading: {
        fontSize: fs.m,
        fontWeight: '600',
    },
    finalMessage: {
        fontSize: fs.sm,
        textAlign: 'justify',
        marginTop: verticalScale(6),
        lineHeight: ms(20)
    },
    greenText: { color: '#15803d' },
    redText: { color: '#b91c1c' },
    analysisContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: scale(10),
    },
    centered: {
        alignItems: 'center',
        marginBottom: verticalScale(8),
    },
    inlineRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: verticalScale(6),
    },
    arrow: {
        color: '#6b7280',
        fontSize: moderateScale(16),
        marginHorizontal: scale(6),
    },
    sectionTitle: {
        fontSize: fs.m,
        fontWeight: '600',
        marginBottom: verticalScale(6),
    },
    smallText: {
        fontSize: fs.sm,
        textAlign: 'center',
    },
    normalText: {
        fontSize: fs.sm,
        lineHeight: moderateScale(20),
        textAlign: 'justify'
    },
    blueBox: {
        backgroundColor: '#eff6ff',
        borderWidth: 1,
        borderColor: '#bfdbfe',
        borderRadius: moderateScale(8),
        padding: moderateScale(10),
        flex: 1,
    },
    purpleBox: {
        backgroundColor: '#f3e8ff',
        borderWidth: 1,
        borderColor: '#e9d5ff',
        borderRadius: moderateScale(8),
        padding: moderateScale(10),
        flex: 1,
    },
    guidelinesContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: scale(10),
    },
    greenBox: {
        backgroundColor: '#dcfce7',
        borderWidth: 1,
        borderColor: '#bbf7d0',
        borderRadius: moderateScale(8),
        padding: moderateScale(10),
        flex: 1,
    },
    redBox: {
        backgroundColor: '#fee2e2',
        borderWidth: 1,
        borderColor: '#fecaca',
        borderRadius: moderateScale(8),
        padding: moderateScale(10),
        flex: 1,
        marginTop: ms(15)
    },
    indigoBox: {
        backgroundColor: '#e0e7ff',
        borderWidth: 1,
        borderColor: '#c7d2fe',
        borderRadius: moderateScale(8),
        padding: moderateScale(10),
        marginTop: verticalScale(10),
    },
    bullet: {
        color: '#4338ca',
        fontSize: fs.xl,
        marginRight: scale(6),
        fontWeight: 'bold'
    },
    listText: {
        fontSize: fs.sm,
        flex: 1,
        lineHeight: moderateScale(20),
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