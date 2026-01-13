import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { moderateScale, scale, verticalScale } from 'react-native-size-matters';
import Wrapper from '../Wrapper';
import { selectNumeroInsights } from '../../store/numeroInsightsSlice';
import { useSelector } from 'react-redux';
import { Colors } from '../../common/color';
import { H2, Para, ParaHighlight } from '../../common/TestTag';
import { Circle, Scircle } from '../../common/input';
import { generateNumberRange, getMonthName } from '../../utils/helper';
import CommonBox from '../../common/commonBox';

const YearlyPrediction = () => {
  const insights = useSelector(selectNumeroInsights);
  const currentYear = new Date().getFullYear();

  const yearlyPrediction = insights?.yearlyPredictions || {
    number: 0,
    antiWithPsychic: false,
    universalYear: currentYear,
    relationship: { positive: '', negative: '' },
    career: { positive: '', negative: '' },
    finance: { positive: '', negative: '' },
    health: { positive: '', negative: '' },
  };

  // Get personal year number and other data
  const personalYearNumber = yearlyPrediction.number || 0;
  const isYearUnlucky = !yearlyPrediction.isLuckyYear || false;
  const universalYearAntiWithPsychic = yearlyPrediction.universalYearAntiWithPsychic || false;
  const universalYear = yearlyPrediction.universalYear || currentYear;
  const luckyMonths = insights?.luckyMonths || [];
  const universalYearSum = yearlyPrediction.universalYearSum || 0;
  const psychicNumber = insights?.psychicNumber || 0;

  // Determine vibration descriptions
  const getVibrationText = (isAnti) => isAnti ? "unfavorably" : "favorably";
  const getOverallText = (isAnti) => isAnti ? "not good" : "good";

  // const personalYearNumber = yearlyPrediction.number || 0;
  // const antiWithPsychic = yearlyPrediction.antiWithPsychic || false;
  // const universalYearAntiWithPsychic =
  //   yearlyPrediction.universalYearAntiWithPsychic || false;
  // const universalYear = yearlyPrediction.universalYear || currentYear;
  // const luckyMonths = insights?.luckyMonths || [];

  // const universalYearSum = universalYear
  //   .toString()
  //   .split('')
  //   .reduce((sum, digit) => sum + parseInt(digit), 0);

  // const getVibrationText = isAnti => (isAnti ? 'unfavorably' : 'favorably');
  // const getOverallText = isAnti => (isAnti ? 'not good' : 'good');

  return (
    <Wrapper>
            <H2 text={currentYear} style={{color:Colors.labelColor,textAlign:'right'}}/>
            
            <CommonBox heading="Your Personal Year Number" >
                <Circle num={personalYearNumber} style={styles.circleBox}/>
                <ParaHighlight style={{marginVertical: moderateScale(0),}} textBefore={`Universal Year for ${universalYear} come to ${universalYearSum} (${universalYear.toString().split('').join('+').replace(/\+$/, '')}=${universalYearSum}), which vibrates ${getVibrationText(universalYearAntiWithPsychic)} with your Psychic number `} highlight1={psychicNumber}/>
                <ParaHighlight style={{marginVertical: moderateScale(5),}} textBefore={`Your Personal Year for ${universalYear} comes ${personalYearNumber} (d+m+year), which vibrate ${getVibrationText(isYearUnlucky)} with your Psychic number `} highlight1={psychicNumber}/>
                <Para style={{marginVertical: moderateScale(5),}} text={`Hence we can say that overall year ${universalYear} will be ${getOverallText(isYearUnlucky)} for you.`}/>
                <Para style={{marginVertical: moderateScale(5),}} text={`Note: Your Personal Year has a stronger influence on your life than the Universal Year.`}/>
            </CommonBox>

            <CommonBox heading="Lucky Months" >
               <Para style={{marginVertical: moderateScale(0),}} text={`These months are specially aligned for this year.`}/>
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
               <Para style={{marginVertical: moderateScale(0),}} text={`Plan important activities and decisions during these months for better outcomes.`}/>
            </CommonBox>

            <CommonBox heading="Yearly Predictions Overview" >
               <Para style={{marginVertical: moderateScale(0),}} text={`Below are the yearly predictions for year ${universalYear} based upon vibration of your personal year number with your Psychic number.`}/>
            </CommonBox>

            <CommonBox heading="Personal & Relationships" >
               <Para style={{marginVertical: moderateScale(0),}} text={isYearUnlucky ? yearlyPrediction.relationship?.negative || "No prediction available" : yearlyPrediction.relationship?.positive || "No prediction available"}/>
            </CommonBox>

            <CommonBox heading="Career & Work" >
               <Para style={{marginVertical: moderateScale(0),}} text={isYearUnlucky ? yearlyPrediction.career?.negative || "No prediction available" : yearlyPrediction.career?.positive || "No prediction available"}/>
            </CommonBox>

            <CommonBox heading="Finance" >
               <Para style={{marginVertical: moderateScale(0),}} text={isYearUnlucky ? yearlyPrediction.finance?.negative || "No prediction available" : yearlyPrediction.finance?.positive || "No prediction available"}/>
            </CommonBox>

            <CommonBox heading="Health & Wellbeing" >
               <Para style={{marginVertical: moderateScale(0),}} text={isYearUnlucky ? yearlyPrediction.health?.negative || "No prediction available" : yearlyPrediction.health?.positive || "No prediction available"}/>
            </CommonBox>
      {/* <View>
        <Text
          style={{
            fontSize: scale(16),
            textAlign: 'center',
            marginBottom: verticalScale(20),
            fontWeight: 500,
            color: Colors.secondary,
          }}
        >
          {currentYear} {''} Prediction
        </Text>
        <View
          style={{
            elevation: 2,
            backgroundColor: 'white',
            padding: moderateScale(15),
            borderRadius: moderateScale(10),
          }}
        >
          <H2
            text="Your Personal Year Number"
            style={{ textAlign: 'center' }}
          />
          <Circle num={personalYearNumber} />
          <Para
            text={`Your Personal Year for ${universalYear} comes ${personalYearNumber} (d+m+year), which vibrate ${getVibrationText(
              antiWithPsychic,
            )} with your Psychic number.`}
          />
          <Para
            text={`Hence we can say that overall year ${universalYear} will be ${getOverallText(
              antiWithPsychic,
            )} for you.`}
          />
          <Para
            text={`Universal Year for year ${universalYear} come to ${universalYearSum} (${universalYear
              .toString()
              .split('')
              .join('+')
              .replace(
                /\+$/,
                '',
              )}=${universalYearSum}), which vibrates ${getVibrationText(
                universalYearAntiWithPsychic,
              )} with your Psychic number.`}
          />
          <Text
            style={{
              fontSize: scale(12),
              fontStyle: 'italic',
              fontWeight: 400,
            }}
          >
            Note: Your Personal Year has a stronger influence on your life than
            the Universal Year.
          </Text>
        </View>
      </View> */}

      {/* <View style={{ marginTop: moderateScale(20) }}>
        <View
          style={{
            elevation: 2,
            backgroundColor: 'white',
            padding: moderateScale(15),
            borderRadius: moderateScale(10),
          }}
        >
          <H2 text="Lucky Months" />
          <Para text="These months are specially aligned for this year." />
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
            <Para text="No lucky months available" />
          )}
          <Para text="Plan important activities and decisions during these months for better outcomes." />
        </View>
      </View>

      <View style={{ marginTop: moderateScale(20) }}>
        <View
          style={{
            elevation: 2,
            backgroundColor: 'white',
            padding: moderateScale(15),
            borderRadius: moderateScale(10),
          }}
        >
          <H2 text="Yearly Predictions Overview" />
          <Para
            text={`Below are the yearly predictions for year ${universalYear} based upon vibration of your personal year number with your Psychic number.`}
          />
        </View>
      </View>

      <View style={{ marginTop: moderateScale(20) }}>
        <View
          style={{
            elevation: 2,
            backgroundColor: 'white',
            padding: moderateScale(15),
            borderRadius: moderateScale(10),
          }}
        >
          <H2 text="Personal & Relationships" />
          <Para
            text={
              antiWithPsychic
                ? yearlyPrediction.relationship?.negative ||
                'No prediction available'
                : yearlyPrediction.relationship?.positive ||
                'No prediction available'
            }
          />
        </View>
      </View>

      <View style={{ marginTop: moderateScale(20) }}>
        <View
          style={{
            elevation: 2,
            backgroundColor: 'white',
            padding: moderateScale(15),
            borderRadius: moderateScale(10),
          }}
        >
          <H2 text="Career & Work" />
          <Para
            text={
              antiWithPsychic
                ? yearlyPrediction.career?.negative || 'No prediction available'
                : yearlyPrediction.career?.positive || 'No prediction available'
            }
          />
        </View>
      </View>

      <View style={{ marginTop: moderateScale(20) }}>
        <View
          style={{
            elevation: 2,
            backgroundColor: 'white',
            padding: moderateScale(15),
            borderRadius: moderateScale(10),
          }}
        >
          <H2 text="Finance" />
          <Para
            text={
              antiWithPsychic
                ? yearlyPrediction.finance?.negative ||
                'No prediction available'
                : yearlyPrediction.finance?.positive ||
                'No prediction available'
            }
          />
        </View>
      </View>

      <View style={{ marginTop: moderateScale(20) }}>
        <View
          style={{
            elevation: 2,
            backgroundColor: 'white',
            padding: moderateScale(15),
            borderRadius: moderateScale(10),
          }}
        >
          <H2 text="Health & Wellbeing" />
          <Para
            text={
              antiWithPsychic
                ? yearlyPrediction.health?.negative || 'No prediction available'
                : yearlyPrediction.health?.positive || 'No prediction available'
            }
          />
        </View> 
      </View> */}
    </Wrapper>
  );
};

export default YearlyPrediction;
const styles =StyleSheet.create({
       circleBox: { alignItems: "center" },
})
