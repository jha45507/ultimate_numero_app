import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import {Circle } from '../../../../common/input';
import { H2, Para } from '../../../../common/TestTag';
import { moderateScale, ms, scale } from 'react-native-size-matters';
import Wrapper from '../../../Wrapper';
import { Colors } from '../../../../common/color';
import { fs } from '../../../../common/fontSize';
import Icon from 'react-native-vector-icons/FontAwesome';
import { Warning } from '../../../../common/UsingChaldeanSystemDisclaimer';
import GradientInfoBox from '../../../../common/gradientInfoBox';
import CommonCard from '../../../../common/commonCard';
import CommonBox from '../../../../common/commonBox';
import StatusBox from '../../../../common/statusBox';

const OwnedResult = ({ route, navigation }) => {
  const data = route?.params?.data || {};
  console.log(route?.params?.data);
  const selectedHouseType = route?.params?.housingType || '';

  console.log('Selected Type:', selectedHouseType);
  const selectedLabel =
    selectedHouseType === 'existingHouse' ? 'your existing' : 'your new';

  // House Number
  const houseNumber = data?.houseNumber?.toString() || 'N/A';

  // Digits
  const digits = Array.isArray(data?.houseNumbersDigits)
    ? data.houseNumbersDigits
    : [];

  // Total sum of digits
  const total = digits.reduce((a, b) => a + b, 0);

  // Numbers
  const psychicNumber = data?.psychicNumber ?? '0';
  const destinyNumber = data?.destinyNumber ?? '0';
  const totalSum = data?.totalSum ?? '0';
  const singleDigitSum = data?.singleDigitSum ?? '0';

  // Friendly Flags
  const isFriendlyWithPsychic = data?.isFriendlyWithPsychic ?? false;
  const isFriendlyWithDestiny = data?.isFriendlyWithDestiny ?? false;
  const isFriendlyWithBoth = data?.isFriendlyWithBoth ?? false;

  const isCompatible = isFriendlyWithDestiny;

  return (
    <Wrapper>
      <GradientInfoBox
        text="Here's the numerological analysis of your owned house number :"
        highlightText={houseNumber}
      />

      {/* NUMBER CALCULATION BOX */}
     <CommonCard text="Number Calculation" >
        <View style={styles.column}>
          <Para
            text={`Extracted numbers from ${houseNumber}:`}
            style={styles.centerText}
          />

          <View style={styles.row}>
            {digits.map((d, index) => (
              <Text key={index} style={styles.number}>
                {d}
                {index !== digits.length - 1 && (
                  <Text style={styles.plus}>
                    {'  '}+{'  '}
                  </Text>
                )}
              </Text>
            ))}

            <Text style={styles.plus}> = </Text>
            <Text style={styles.number}>{total}</Text>
          </View>
          <Para
            text={`Reduced to single digit  =  ${singleDigitSum}`}
            style={styles.centerText}
          />
        </View>

        {/* CIRCLE BOXES */}
        <View style={styles.circleRow}>
            <Circle num={singleDigitSum} title="House Number Value" />
            <Circle num={destinyNumber} title="Your Destiny Number" />
      
        </View>
      </CommonCard>

      {/* COMPATIBILITY ANALYSIS BOX */}
      {/* <View
        style={[
          styles.compatBox,
          styles.greenBorder,
          isCompatible ? styles.greenBorder : styles.redBorder,
        ]}
      >
        <H2 text="Owned House Compatibility" style={styles.leftText} /> */}
          <CommonBox heading="Owned House Compatibility" backgroundColor={isCompatible ? Colors.bgGreen50 : Colors.bgRed50} borderColor={isCompatible ? Colors.borderGreen200 : Colors.borderRed200}>
                  <StatusBox
                    text={isCompatible ? 'Perfect for Ownership' : 'Not Ideal for Ownership'}
                    textColor={isCompatible ? Colors.textGreen700 : Colors.textRed700}
                    containerBorderColor={isCompatible ? Colors.borderGreen300 : Colors.borderRed300}
                    containerColor={isCompatible ? Colors.bgGreen100 : Colors.bgRed100}
                    iconName={isCompatible ? 'check' : 'close'}
                    iconColor={isCompatible ? Colors.textGreen700 : Colors.textRed700}
                    showIcon={true}
                    iconSize={20}
                    textStyle={{fontSize:ms(14)}}
                    containerStyle={{ padding:ms(10),}}
                  />
        {isCompatible ? (
          <>
            <Para
              text={`Excellent! House number ${houseNumber} (sum = ${singleDigitSum}) is perfectly compatible with your destiny number ${destinyNumber} for ${selectedLabel} owned house.`}
              style={styles.goodMsg}
            />

            <Para
              style={styles.goodInfoText}
              text={`${
                selectedHouseType === 'existingHouse'
                  ? `This house has helped you through many important moments. It gives you peace, emotional balance, and protection. You may have felt lucky or stable here without realizing it. That's because your home is aligned with your deeper life journey.`
                  :`This house is aligned with your future path. It will support your career, financial growth, and personal development. You'll feel motivated, clear, and supported in this space. It's not just a good home, it&apos;s a lucky one for your journey ahead.`
              }`}
            />
          </>
        ) : (
          <>
            <Para
              text={`House number ${houseNumber} (sum = ${singleDigitSum}) is not ideally compatible with your destiny number ${destinyNumber} for ${selectedLabel} owned house.`}
              style={styles.badMsg}
            />

            <Para
              style={styles.badInfoText}
              text={`${
                selectedHouseType === 'existingHouse'
                  ? `You might feel like your efforts don't bring the results you expect. This can happen when your house energy doesn't support your Destiny Number. You may feel mentally stuck, face delays, or find it hard to move forward, even when you're doing everything right.`
                  : `You may experience slow progress, confusion, or repeated challenges in this space. Even if the house looks great, its energy may not support your goals. You could feel stuck or unsure about your direction, and the space may not help you grow as much as it should..`
              }`}
            />
          </>
        )}
      </CommonBox>

      <Warning
        text={
          ' Owned house compatibility is analyzed with your destiny number for long-term residence and investment.\nProperty ownership is a major life decision. While numerology provides valuable guidance for energy alignment, also consider location, amenities, legal aspects, and financial capacity when making your final decision.'
        }
      />
    </Wrapper>
  );
};

export default OwnedResult;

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
   //marginTop: moderateScale(20),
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
  leftText: { textAlign: 'left' },

  statusBox: {
    marginTop: ms(20),
    borderRadius: ms(30),
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    padding: ms(15),
    marginHorizontal: 20,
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

  // goodMsg: {
  //   color: '#15803d',
  //   fontSize: 11,
  //   textAlign: 'center',
  //   marginTop: ms(20),
  //   fontWeight: '400',
  //   lineHeight: 18,
  // },

  // goodInfoCard: {
  //   backgroundColor: '#dcfce7',
  //   padding: moderateScale(15),
  //   borderRadius: moderateScale(10),
  //   elevation: 2,
  //   marginTop: moderateScale(10),
  // },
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
   goodMsg: {
    color: Colors.textGreen700,
    fontSize: ms(12),
    textAlign: 'center',
    // marginTop: ms(20),
    // fontWeight: '400',
    // lineHeight: 18,
  },

  // goodInfoCard: {
  //   backgroundColor: '#dcfce7',
  //   padding: moderateScale(15),
  //   borderRadius: moderateScale(10),
  //   elevation: 2,
  //   marginTop: moderateScale(10),
  // },
  goodInfoText: {
    color: Colors.textGreen700,
    fontSize: ms(12),
    textAlign: 'justify',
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
    // fontWeight: '500',
    // lineHeight: 18,
    // marginTop: ms(10),
  },
});
