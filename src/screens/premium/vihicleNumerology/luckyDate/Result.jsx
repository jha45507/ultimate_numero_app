import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { Circle } from '../../../../common/input';
import { H2, Para } from '../../../../common/TestTag';
import { moderateScale, ms, scale } from 'react-native-size-matters';
import Wrapper from '../../../Wrapper';
import { Colors } from '../../../../common/color';
import { fs } from '../../../../common/fontSize';
import { Warning } from '../../../../common/UsingChaldeanSystemDisclaimer';
import AlternateDate from '../../../../utils/AlternateDate';
import GradientInfoBox from '../../../../common/gradientInfoBox';
import StatusBox from '../../../../common/statusBox';
import CommonBox from '../../../../common/commonBox';
import CommonCard from '../../../../common/commonCard';


const LuckyDateResult = ({ route, navigation }) => {
  const data = route?.params?.data || {};
  console.log(route?.params?.data);

  const purchaseDate = data?.purchaseDate || 'N/A';
  const dateOfBirth = data?.dateOfBirth || 'N/A';

  // Day
  const day = data?.day ?? 0;

  // Lucky Day Flag
  const isLuckyDay = data?.isLuckyDay ?? false;

  // Lucky Numbers Array
  const luckyNumbers = Array.isArray(data?.luckyNumbers)
    ? data.luckyNumbers
    : [];

  // Sum of Lucky Numbers
  const totalLuckySum = luckyNumbers.reduce((a, b) => a + b, 0);

  // Single Digit of Day
  const singleDigitDay = data?.singleDigitDay ?? 0;

  //const isCompatible = isFriendlyWithPsychic;

  // const formatDate = dateString => {
  //   return new Date(dateString).toLocaleDateString('en-US', {
  //     year: 'numeric',
  //     month: 'long',
  //     day: 'numeric',
  //   });
  // };
  const formatDate = (date) => {
    date = new Date(date);
    const options = { day: '2-digit', month: 'short', year: 'numeric' };
    return date.toLocaleDateString('en-GB', options);
  };

  return (
    <Wrapper>
      <GradientInfoBox
        text={`Based on your birth date`}
        highlightText={`${formatDate(dateOfBirth)}${','}`}
        text2={`here's the analysis for your intended purchase date :`}
        highlightText2={formatDate(purchaseDate)}
      />

      {/* NUMBER CALCULATION BOX */}
          <CommonCard text="Your Selected Date Analysis" >

        {/* CIRCLE BOXES */}
        <View style={styles.circleRow}>
          <Circle num={day} title="Selected Day" />
          <Circle num={singleDigitDay}  title="Single Digit Value" titleStyle={{width:moderateScale(100)}}/>
        </View>
         <StatusBox
                    text={isLuckyDay ? 'Lucky Day for Vehicle Purchase' : 'Not Lucky for You'}
                    textColor={isLuckyDay ? Colors.textGreen700 : Colors.textRed700}
                    containerBorderColor={isLuckyDay ? Colors.borderGreen300 : Colors.borderRed300}
                    containerColor={isLuckyDay ? Colors.bgGreen100 : Colors.bgRed100}
                    showIcon={false}
                    textStyle={{fontSize:ms(14)}}
                    containerStyle={{ padding:ms(10),}}
                  />

        <Para style={styles.centerText} text={`Date: ${formatDate(purchaseDate)}${' | '}Day value reduces to: ${singleDigitDay}`}/>
        <Para style={isLuckyDay ? styles.goodInfoText : styles.badInfoText}
          text={
            isLuckyDay
              ? `This date aligns with your energy and supports a smooth purchase, better deals, and long-term satisfaction.`
              : `This date may bring unexpected delays or added expenses. For the most positive outcome, consider selecting one of your lucky dates.`
          }
        />
      </CommonCard>

      {/* COMPATIBILITY ANALYSIS BOX */}
      <CommonBox backgroundColor={Colors.bgBlue50} borderColor={Colors.borderBlue300}>
        <AlternateDate luckyDates={luckyNumbers} />
      </CommonBox>

      <Warning text={' Lucky dates are calculated based on numerological principles using your birth date and lucky numbers.'}/>
    </Wrapper>
  );
};

export default LuckyDateResult;

const styles = StyleSheet.create({
  centerText: { textAlign: 'center' },

  circleRow: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    marginTop: moderateScale(20),
  },
  goodInfoText: {
    color: Colors.textGreen700,
    fontSize: ms(12),
    textAlign: 'justify',
    marginVertical:ms(0)
  },
  badInfoText: {
    color: Colors.textRed700,
    fontSize:ms(12),
    textAlign: 'justify',
    marginVertical:ms(0)
  },
});
