import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { Circle } from '../../../../common/input';
import { H2, Para } from '../../../../common/TestTag';
import { moderateScale, ms, scale } from 'react-native-size-matters';
import Wrapper from '../../../Wrapper';
import { Colors } from '../../../../common/color';
import { fs } from '../../../../common/fontSize';
import Icon from 'react-native-vector-icons/FontAwesome';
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

  const formatDate = dateString => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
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
        <Para
          style={isLuckyDay ? styles.goodInfoText : styles.badInfoText}
          text={
            isLuckyDay
              ? `This date aligns with your energy and supports a smooth purchase, better deals, and long-term satisfaction.`
              : `This date may bring unexpected delays or added expenses. For the most positive outcome, consider selecting one of your lucky dates.`
          }
        />
      </CommonCard>

      {/* COMPATIBILITY ANALYSIS BOX */}
      <CommonBox backgroundColor={Colors.bgBlue50} borderColor={Colors.borderBlue300}>
        {/* <H2 text="Alternate Lucky Dates" style={styles.leftText} /> */}

        <AlternateDate luckyDates={luckyNumbers} />

        {/* Why these dates are lucky section */}
        {/* <View style={styles.blueInfoCard}>
          <Text
            style={{ fontSize: fs.m, fontWeight: 'bold', color: '#1875d1' }}
          >
            Why these dates are lucky:
          </Text>

          <Text
            style={{
              fontSize: 16,
              fontWeight: 500,
              color: '#1875d1',
              marginTop: ms(10),
            }}
          >
            These alternative dates have single digits (
            {luckyNumbers.join(', ')}) that match your lucky numbers, ensuring
            positive energy alignment and successful outcomes.
          </Text>
        </View> */}
      </CommonBox>

      <Warning
        text={
          ' Lucky dates are calculated based on numerological principles using your birth date and lucky numbers.'
        }
      />
    </Wrapper>
  );
};

export default LuckyDateResult;

const styles = StyleSheet.create({
  topBox: {
    backgroundColor: 'white',
    padding: moderateScale(15),
    borderRadius: moderateScale(10),
    elevation: 2,
    marginBottom: moderateScale(20),
  },
  topInfoText: {
    fontSize: scale(14),
    fontWeight: '400',
    marginVertical: moderateScale(10),
    color: Colors.text,
    lineHeight: 25,
    textAlign: 'justify',
  },
  mobileNumberText: {
    fontWeight: 'bold',
    color: Colors.text,
  },
  calcBox: {
    elevation: 2,
    backgroundColor: 'white',
    padding: moderateScale(15),
    borderRadius: moderateScale(10),
    marginTop: moderateScale(20),
  },
  centerText: { textAlign: 'center' },

  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: moderateScale(20),
    rowGap: ms(10),
    // backgroundColor: '#f4f4f4ff',
    // padding: ms(30),
    //borderRadius: ms(10),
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
  h2Calc: {
    textAlign: 'center',
    color: Colors.text,
    marginTop: moderateScale(10),
    fontWeight: '500',
  },
  h2Calc2: {
    textAlign: 'center',
    color: Colors.text,
    marginTop: moderateScale(20),
    fontWeight: '500',
  },

  circleRow: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    marginTop: moderateScale(20),
  },
  circleBox: {
    alignItems: 'center',
  },
  circleLabel: {
    fontSize: fs.s,
    fontWeight: '500',
    marginTop: 5,
  },

  compatBox: {
    elevation: 4,
    backgroundColor: 'white',
    padding: ms(15),
    marginTop: ms(20),
    borderRadius: ms(5),
    borderWidth: 0.5,
  },
  greenBorder: {
    borderColor: '#bbf7d0',
    backgroundColor: '#f0fdf4',
  },
  redBorder: {
    borderColor: '#fecaca',
    backgroundColor: '#fef2f2',
  },
  blueBorder: {
    borderColor: '#bfdbfe',
    backgroundColor: '#dcebfdff',
  },
  leftText: { textAlign: 'left' },

  statusBox: {
    marginTop: ms(20),
    borderRadius: ms(30),
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    padding: ms(15),
    marginHorizontal: 0,
    borderWidth: 1,
  },
  greenBG2: {
    backgroundColor: '#dcfce7',
    borderColor: '#bbf7d0',
  },
  redBG2: {
    backgroundColor: '#fee2e2',
    borderColor: '#fecaca',
  },
  statusText: {
    fontSize: 20,
    fontWeight: '600',
  },
  statusGreen: { color: '#166534' },
  statusRed: { color: '#991b1b' },
  iconMargin: {
    marginRight: 10,
  },

  goodMsg: {
    color: '#15803d',
    fontSize: 11,
    textAlign: 'center',
    marginTop: ms(20),
    fontWeight: '400',
    lineHeight: 18,
  },

  //   goodInfoCard: {
  //     backgroundColor: '#dcfce7',
  //     padding: moderateScale(15),
  //     borderRadius: moderateScale(10),
  //     elevation: 2,
  //     marginTop: moderateScale(10),
  //   },
  blueInfoCard: {
    backgroundColor: '#bfdbfe',
    padding: moderateScale(15),
    borderRadius: moderateScale(10),
    elevation: 2,
    marginTop: moderateScale(10),
  },
  // goodInfoText: {
  //   color: '#15803d',
  //   fontSize: 14,
  //   textAlign: 'justify',
  //   fontWeight: '500',
  //   lineHeight: 18,
  //   marginTop: ms(10),
  // },

  // badMsg: {
  //   color: '#dc2626',
  //   fontSize: 11,
  //   textAlign: 'center',
  //   marginTop: ms(20),
  //   fontWeight: '400',
  //   lineHeight: 18,
  // },
  // badInfoText: {
  //   color: '#b91c1c',
  //   fontSize: 14,
  //   textAlign: 'justify',
  //   fontWeight: '500',
  //   lineHeight: 18,
  //   marginTop: ms(10),
  // },
   goodInfoText: {
    color: Colors.textGreen700,
    fontSize: ms(12),
    textAlign: 'justify',
    marginVertical:ms(0)
    // fontWeight: '500',
    // lineHeight: 18,
    // marginTop: ms(10),
  },

  badMsg: {
    color: Colors.textRed700,
    fontSize: ms(12),
    textAlign: 'center',
    // marginTop: ms(20),
    // fontWeight: '400',
    // lineHeight: 18,
  },
  badInfoText: {
    color: Colors.textRed700,
    fontSize:ms(12),
    textAlign: 'justify',
    marginVertical:ms(0)
    // fontWeight: '500',
    // lineHeight: 18,
    // marginTop: ms(10),
  },
});
