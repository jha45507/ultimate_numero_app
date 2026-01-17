import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { moderateScale, ms } from 'react-native-size-matters';
import Wrapper from '../../../../Wrapper';
import { Circle } from '../../../../../common/input';
import { H2, Para, Spara } from '../../../../../common/TestTag';
import { formatDate } from '../../../../../utils/dateCalculationFunction';
import { Colors } from '../../../../../common/color';
import { fs } from '../../../../../common/fontSize';
import { Warning } from '../../../../../common/UsingChaldeanSystemDisclaimer';
import GradientInfoBox from '../../../../../common/gradientInfoBox';
import CommonCard from '../../../../../common/commonCard';
import CommonBox from '../../../../../common/commonBox';
import AlternateDate from '../../../../../utils/AlternateDate';
import StatusBox from '../../../../../common/statusBox';

// ✅ Main Component
const LaunchDateAnalysis = ({ route }) => {
  const {
    dateOfBirth = '',
    psychicNumber = 0,
    destinyNumber = 0,
    commonLuckyDates = [],
    luckyDatesResults = [],
  } = route.params.data || {};

  const luckyResults = luckyDatesResults.filter(date => date.isLucky);
  const notLuckyResults = luckyDatesResults.filter(date => !date.isLucky);

  return (
    <Wrapper>
      {/* Header */}
  
      <GradientInfoBox
        highlightText={formatDate(dateOfBirth)}
        text={`Based on your birth date`}
        text2={`, here's the analysis of your potential business launch dates.`}
      /> 

      {/* Psychic Number Display */}
      <CommonCard text={"Your Numerological Profile"} textStyle={{textAlign:"center"}}>
        {/* CIRCLE BOXES */}
        <View style={styles.circleRow}>
          <Circle num={psychicNumber} title="Your Psychic Number" />
          <Circle num={destinyNumber} title="Your Destiny Number" />
        </View>
      </CommonCard>

       {/* Lucky Dates from User's Selection */}
            {luckyResults.length > 0 && (
             <CommonBox heading={"Your Lucky Launch Dates"} backgroundColor= {Colors.bgGreen50} borderColor={Colors.borderGreen200}>
              {luckyResults.map((result, index) => (
                <CommonCard key={index} containerStyle={{justifyContent:'center',alignItems:"center"}} backgroundColor= {Colors.bgGreen100} borderColor={Colors.borderGreen300}>
                  <H2 text={formatDate(result.date)} style={{color:Colors.textGreen700}}/>
                  <Para text={`Single Digit Day: ${result.singleDigitDay}`} style={{color:Colors.textGreen700}}/>
                  <StatusBox
                        text={"Lucky Launch Date"}
                        showIcon={false}
                        textStyle={{fontSize:fs.s}}
                        containerColor={Colors.borderGreen200}
                        containerStyle={{ padding:ms(5),paddingHorizontal:ms(20) }}
                    />
                </CommonCard>
              ))}
              <CommonCard text={'Benefits of these launch dates:'} textStyle={{color:Colors.textGreen800}} backgroundColor= {Colors.bgGreen100} borderColor={Colors.borderGreen300}>
               <Para style={{color:Colors.textGreen700}} text={`This date offers a strong and supportive energy. It encourages stable beginnings, smooth progress, and long-term success.`}/>
              </CommonCard>    
             </CommonBox>
            )}

            {/* Not Lucky Dates from User's Selection */}
            {notLuckyResults.length > 0 && (
             <CommonBox heading={"Dates to Reconsider"} backgroundColor= {Colors.bgRed50} borderColor={Colors.borderRed200}>
              {notLuckyResults.map((result, index) => (
                <CommonCard key={index} containerStyle={{justifyContent:'center',alignItems:"center"}} backgroundColor= {Colors.bgRed100} borderColor={Colors.borderRed300}>
                  <H2 text={formatDate(result.date)} style={{color:Colors.textRed700}}/>
                  <Para text={`Single Digit Day: ${result.singleDigitDay}`} style={{color:Colors.textRed700}}/>
                  <StatusBox
                        text={"Not Recommended"}
                        showIcon={false}
                        textStyle={{fontSize:fs.s}}
                        containerColor={Colors.borderRed200}
                        containerBorderColor={Colors.borderRed300}
                        textColor={Colors.textRed700}
                        containerStyle={{ padding:ms(5),paddingHorizontal:ms(20) }}
                    />
                </CommonCard>
              ))}
              <CommonCard text={'Potential challenges:'} textStyle={{color:Colors.textRed800}} backgroundColor= {Colors.bgRed100} borderColor={Colors.borderRed300}>
               <Para style={{color:Colors.textRed700}} text={`This date may result in delays or resistance in the early stages. You may face unplanned challenges. For better results, consider taking major actions (launch, expansion, signing contracts) on more suitable dates.`}/>
              </CommonCard>    
             </CommonBox>
            )} 

            <CommonBox backgroundColor={Colors.bgBlue50} borderColor={Colors.borderBlue300}>
              <AlternateDate title='Suggested Auspicious Dates' luckyDates={commonLuckyDates} />
            </CommonBox>

            {/* Note Section */}
           <Warning text=" Lucky business launch dates are calculated based on numerological compatibility with your birth date." />
    </Wrapper>
  );
};

export default LaunchDateAnalysis;
const styles = StyleSheet.create({
  circleRow: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    marginTop: moderateScale(10),
  },
});


