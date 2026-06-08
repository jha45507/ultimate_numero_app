import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import { moderateScale, ms, scale, verticalScale } from 'react-native-size-matters';
import Wrapper from '../Wrapper';
import { selectNumeroInsights } from '../../store/numeroInsightsSlice';
import { useSelector } from 'react-redux';
import { Colors } from '../../common/color';
import { H2, Para, ParaHighlight } from '../../common/TestTag';
import { Button, Circle, Scircle } from '../../common/input';
import { findNumeroDataByNumber, generateNumberRange, getMonthName } from '../../utils/helper';
import CommonBox from '../../common/commonBox';
import { Warning } from '../../common/UsingChaldeanSystemDisclaimer';
import CommonCard from '../../common/commonCard';
import { selectNumeroData } from '../../store/numeroDataSlice';
import Icon from '../../common/icons';

const YearlyPrediction = ({navigation}) => {
  const insights = useSelector(selectNumeroInsights);
  const currentYear = new Date().getFullYear();
  const numeroDatas = useSelector(selectNumeroData);

  const yearlyPrediction = insights?.yearlyPredictions || {
    number: 0,
    antiWithPsychic: false,
    universalYear: currentYear,
    // relationship: { positive: '', negative: '' },
    // career: { positive: '', negative: '' },
    // finance: { positive: '', negative: '' },
    // health: { positive: '', negative: '' },
    personalYearNumber: 0,
    relationship: '',
    career: '',
    finance: '',
    health: '',
  };

  // Get personal year number and other data
  const personalYearNumber = yearlyPrediction.personalYearNumber || 0;
  const isYearUnlucky = !yearlyPrediction.isLuckyYear || false;
  const universalYearAntiWithPsychic = yearlyPrediction.universalYearAntiWithPsychic || false;
  const universalYear = yearlyPrediction.universalYear || currentYear;
  const luckyMonths = insights?.luckyMonths || [];
  const unLuckyMonths = insights?.unluckyMonths || [];
  const universalYearSum = yearlyPrediction.universalYearSum || 0;
  const psychicNumber = insights?.psychicNumber || 0;

  // Determine vibration descriptions
  const getVibrationText = (isAnti) => isAnti ? 'does not vibrate well' : 'vibrates nicely';
  const getOverallText = (isAnti) => isAnti ? "not good" : "good";

  const { personalYear: personalYearData } = findNumeroDataByNumber(numeroDatas, personalYearNumber || 0) || {};
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleSection = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };
  const sections = [
    {
      title: "Lucky Months",
      type: "months",
      data: luckyMonths,
    },
    {
      title: "Unlucky Months",
      type: "months",
      data: unLuckyMonths,
    },
    {
      title: "Personal & Relationships",
      type: "text",
      value: yearlyPrediction?.relationship,
    },
    {
      title: "Career & Work",
      type: "text",
      value: yearlyPrediction?.career,
    },
    {
      title: "Finance",
      type: "text",
      value: yearlyPrediction?.finance,
    },
    {
      title: "Health & Wellbeing",
      type: "text",
      value: yearlyPrediction?.health,
    },
  ];
  return (
    <Wrapper>
            <H2 text={currentYear} style={{color:Colors.labelColor,textAlign:'right'}}/>
            
            <CommonBox heading="Your Personal Year Number" >
                <Circle num={personalYearNumber} style={styles.circleBox}/>
                <ParaHighlight style={{marginVertical: moderateScale(5),}} textBefore={`Your Personal Year for ${universalYear} comes to ${personalYearNumber}, which ${getVibrationText(isYearUnlucky)} with your Psychic number `} highlight1={psychicNumber}/>
                <ParaHighlight style={{marginVertical: moderateScale(0),}} textBefore={`The Universal Year for ${universalYear} comes to ${universalYearSum} (${universalYear.toString().split('').join('+').replace(/\+$/, '')}=${universalYearSum}), which ${getVibrationText(universalYearAntiWithPsychic)} with your Psychic number `} highlight1={psychicNumber+ "."}/>
                {/* <Para style={{marginVertical: moderateScale(5),}} text={`Hence we can say that overall year ${universalYear} will be ${getOverallText(isYearUnlucky)} for you.`}/> */}
                 {yearlyPrediction.yearDescription && (
                  <CommonBox heading={yearlyPrediction.yearDescription?.replace('{{year}}', universalYear)} backgroundColor={Colors.bgBlue100} borderColor={Colors.borderBlue300} titleStyle={{fontSize:scale(12),marginBottom: ms(0),}}></CommonBox>
                  )}
                <Warning title='Note: ' text="Your Personal Year has a stronger influence on your life than the Universal Year." />
            </CommonBox>

            <CommonBox heading="Yearly Predictions Overview" >
               <Para style={{marginVertical: moderateScale(0),}} text= {personalYearData}/>
               <Warning title='' text="You may experience these influences during the year, but the intensity of results will depend on how your Personal Year number interacts with your Psychic Number." />
            </CommonBox>

            <CommonBox>
              {yearlyPrediction.description1 && (
                <View style={{flexDirection:'row', justifyContent:'space-between',width:"90%"}}>
                   <View  style={styles.missingNumberBadge}  >
                     <Text style={styles.missingNumberText}>{"1"}</Text>                                
                   </View>                              
                    <Para text={yearlyPrediction.description1} style={{marginLeft:moderateScale(10),marginVertical:moderateScale(0)}}/>                                  
                </View>
              )}

              {yearlyPrediction.description2 && (
                <View style={{flexDirection:'row', justifyContent:'space-between',width:"90%",marginTop:moderateScale(20)}}>
                   <View  style={styles.missingNumberBadge}  >
                     <Text style={styles.missingNumberText}>{"2"}</Text>                                
                   </View>                              
                    <Para text={yearlyPrediction.description2} style={{marginLeft:moderateScale(10),marginVertical:moderateScale(0)}}/>                                  
                </View>
              )}

            </CommonBox>
            {sections.map((item, index) => {
              const showAns = activeIndex === index;

              return (
                <CommonBox key={index}>
                  <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => toggleSection(index)}
                    style={styles.row}
                  >
                    <View style={{ flex: 1 }}>
                      <H2 text={item.title} />
                    </View>

                    <Icon
                      name={showAns ? 'chevron-up' : 'chevron-down'}
                      size={24}
                      color={Colors.gray}
                      type={"Feather"}
                    />
                  </TouchableOpacity>

                  {showAns && (
                    <View style={{ marginTop: moderateScale(10) }}>
                      
                      {/* 🔹 MONTHS TYPE */}
                      {item.type === "months" ? (
                        item.data?.length > 0 ? (
                          <>
                            {/* <Para
                              style={{marginVertical:moderateScale(5)}}
                              text={`${item.title} are ${item.data
                                .map(num => getMonthName(num))
                                .join(', ')}`}
                            /> */}
                            <Para
                                style={{marginVertical:moderateScale(0)}}
                                text={
                                  item.title === "Lucky Months"
                                    ? `Lucky Months for you in this year are ${item.data
                                        .map(num => getMonthName(num))
                                        .join(', ')}. During these months, you can expect some good news from somewhere.`
                                    : `Unlucky Months for you in this year are ${item.data
                                        .map(num => getMonthName(num))
                                        .join(', ')}. During these months, you may face some challenges or delays.`
                                }
                              />
                            <View style={{ marginTop: moderateScale(5) }}>
                              {/* {generateNumberRange(item.data, 12)?.map((monthNum, i) => ( */}
                              {(item.title === "Lucky Months" ? luckyMonths : unLuckyMonths)?.map((monthNum, i) => (
                                <View
                                  key={i}
                                  style={{ flexDirection: 'row', alignItems: 'center' }}
                                >
                                  <Scircle
                                    num={monthNum}
                                    style={{ marginRight: moderateScale(10) }}
                                  />
                                  <Para style={{marginVertical:moderateScale(5)}} text={getMonthName(monthNum)} />
                                </View>
                              ))}
                            </View>
                          </>
                        ) : (
                          <Para style={{marginVertical:moderateScale(5)}} text={`No ${item.title} available`} />
                        )
                      ) : (
                        /* 🔹 TEXT TYPE */
                        <Para style={{marginVertical:moderateScale(5)}} text={item.value || "No prediction available"} />
                      )}
                    </View>
                  )}
                </CommonBox>
              );
            })}
            <CommonBox backgroundColor='#faf5ff' borderColor="#c084fc">
                <Para style={{textAlign:"center",fontSize: scale(13),marginVertical: moderateScale(0),}} text={`Want a complete 15-year numerology forecast?`}/>
                <Para style={{textAlign:"center",marginVertical: moderateScale(10),}}  text={`Get a detailed report with year-by-year predictions for career, health, relationships & finances.`}/>
                <Button containerStyle={{marginTop: ms(10),}} text="Get 15-Year Prediction Report" onPress={() => navigation.navigate('Drawer', { screen: 'Tabs', params: { screen: 'NumerologyReports' } })}/>
            </CommonBox>

            {/* <CommonBox heading="Lucky Months" >
               <Para
                  style={{ marginVertical: moderateScale(0) }}
                  text={
                    luckyMonths?.length
                      ? `Lucky Months for you in this year are ${luckyMonths.map(num => getMonthName(num)).join(', ')}. During these months, you can expect some good news from somewhere.`
                      : 'Lucky Months: N/A'
                  }
                />
               
               {luckyMonths.length > 0 ? (
                  generateNumberRange(luckyMonths, 12)?.map((monthNum, index) => (
                    <View
                      key={index}
                      style={{ flexDirection: 'row', alignItems: 'center' }}
                    >
                      <Scircle
                        num={monthNum}
                        key={index}
                        style={{ marginRight: moderateScale(10) }}
                      />
                      <Para text={getMonthName(monthNum)} />
                    </View>
                  ))
                ) : (
                  <Para style={{textAlign:'center'}} text="No lucky months available" />
                )}
              
            </CommonBox>

            <CommonBox heading="Unlucky Months" >
               <Para
                  style={{ marginVertical: moderateScale(0) }}
                  text={
                    unLuckyMonths?.length
                      ? `Unlucky Months for you in this year are ${unLuckyMonths.map(num => getMonthName(num)).join(', ')}. During these months, you may face some challenges or delays.`
                      : 'Unlucky Months: N/A'
                  }
                />
            
               {unLuckyMonths.length > 0 ? (
                  generateNumberRange(unLuckyMonths, 12)?.map((monthNum, index) => (
                    <View
                      key={index}
                      style={{ flexDirection: 'row', alignItems: 'center' }}
                    >
                      <Scircle
                        num={monthNum}
                        key={index}
                        style={{ marginRight: moderateScale(10) }}
                      />
                      <Para text={getMonthName(monthNum)} />
                    </View>
                  ))
                ) : (
                  <Para style={{textAlign:'center'}} text="No Unlucky months available" />
                )}
            
            </CommonBox>

            <CommonBox heading="Personal & Relationships" >
               <Para style={{marginVertical: moderateScale(0),}} text={yearlyPrediction?.relationship || "No prediction available"}/>
            </CommonBox>

            <CommonBox heading="Career & Work" >
               <Para style={{marginVertical: moderateScale(0),}} text={yearlyPrediction?.career || "No prediction available"}/>
            </CommonBox>

            <CommonBox heading="Finance" >
               <Para style={{marginVertical: moderateScale(0),}} text={yearlyPrediction?.finance || "No prediction available"}/>
            </CommonBox>

            <CommonBox heading="Health & Wellbeing" >
               <Para style={{marginVertical: moderateScale(0),}} text={yearlyPrediction?.health || "No prediction available"}/>
            </CommonBox> */}
    </Wrapper>
  );
};

export default YearlyPrediction;
const styles =StyleSheet.create({
       circleBox: { alignItems: "center" },
       missingNumberBadge: {
        // margin: scale(),
        width:scale(30),
        height:scale(30),
        backgroundColor: Colors.primary,
        borderRadius: scale(40),
        elevation: 20,
        justifyContent:'center',
        alignItems:'center',
        // iOS depth
        // shadowColor: '#000',
        // shadowOffset: { width: 0, height: 8 },
        // shadowOpacity: 0.25,
        // shadowRadius: 10,
    },
    missingNumberText: {
        color:Colors.white,
        fontWeight: '600',
        fontSize: scale(14),
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    }
})
