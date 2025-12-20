import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { Circle } from '../../../../common/input';
import { H2 } from '../../../../common/TestTag';
import { moderateScale, ms, scale } from 'react-native-size-matters';
import Wrapper from '../../../Wrapper';
import { Colors } from '../../../../common/color';
import { fs } from '../../../../common/fontSize';
import Icon from 'react-native-vector-icons/FontAwesome';
import { Warning } from '../../../../common/UsingChaldeanSystemDisclaimer';
import GradientInfoBox from '../../../../common/gradientInfoBox';

const RentedResult = ({ route, navigation }) => {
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

  const isCompatible = isFriendlyWithPsychic;

  return (
    <Wrapper>
      {/* TOP BOX */}
      {/* <View style={styles.topBox}>
        <Text style={styles.topInfoText}>
          Here's the numerological analysis of your rented house number:{' '}
          <Text style={styles.mobileNumberText}>{houseNumber}</Text>
        </Text>
      </View> */}
      <GradientInfoBox
        text="Here's the numerological analysis of your rented house number :"
        highlightText={houseNumber}
      />

      {/* NUMBER CALCULATION BOX */}
      <View style={styles.calcBox}>
        <H2 text="Number Calculation" style={styles.centerText} />

        <View style={styles.column}>
          <H2
            text={`Extracted numbers from ${houseNumber}:`}
            style={styles.h2Calc}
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
          <H2
            text={`Reduced to single digit  =  ${singleDigitSum}`}
            style={styles.h2Calc2}
          />
        </View>

        {/* CIRCLE BOXES */}
        <View style={styles.circleRow}>
          <Circle num={singleDigitSum} title="House Number Value" />
          <Circle num={psychicNumber}  title="Your Psychic Number" />
          {/* <View style={styles.circleBox}>
            <Circle num={singleDigitSum} />
            <Text style={styles.circleLabel}>House Number Value</Text>
          </View>
          <View style={styles.circleBox}>
            <Circle num={psychicNumber} />
            <Text style={styles.circleLabel}>Your Psychic Number</Text>
          </View> */}
        </View>
      </View>

      {/* COMPATIBILITY ANALYSIS BOX */}
      <View
        style={[
          styles.compatBox,
          styles.greenBorder,
          isCompatible ? styles.greenBorder : styles.redBorder,
        ]}
      >
        <H2 text="Rented House Compatibility" style={styles.leftText} />

        {/* STATUS */}
        <View
          style={[
            styles.statusBox,
            isCompatible ? styles.greenBG2 : styles.redBG2,
          ]}
        >
          <Icon
            name={isCompatible ? 'check' : 'close'}
            size={24}
            color={isCompatible ? '#166534' : '#991b1b'}
            style={styles.iconMargin}
          />

          <Text
            style={[
              styles.statusText,
              isCompatible ? styles.statusGreen : styles.statusRed,
            ]}
          >
            {isCompatible ? 'Perfectly Compatible' : 'Not Compatible'}
          </Text>
        </View>

        {isCompatible ? (
          <>
            <H2
              text={`Excellent! House number ${houseNumber} (sum = ${singleDigitSum}) is perfectly compatible with your psychic number ${psychicNumber} for ${selectedLabel} rented house.`}
              style={styles.goodMsg}
            />

            <H2
              style={styles.goodInfoText}
              text={`${
                selectedHouseType === 'existingHouse'
                  ? 'Your house is in tune with your personal energy. You likely feel emotionally balanced, calm, and safe in this space. This match helps you feel more positive and peaceful every day, and your home truly feels like your comfort zone.'
                  : 'This house matches your emotional energy. You will likely feel calm, safe, and positive here. It will feel like home even before you fully settle in. This house will support your emotional well-being and give you a peaceful start.'
              }`}
            />
          </>
        ) : (
          <>
            <H2
              text={`House number ${houseNumber} (sum = ${singleDigitSum}) is not ideally compatible with your psychic number ${psychicNumber} for ${selectedLabel} rented house.`}
              style={styles.badMsg}
            />

            <H2
              style={styles.badInfoText}
              text={`${
                selectedHouseType === 'existingHouse'
                  ? 'You may often feel tired, anxious, or emotionally low and the reason might be the house itself. Its energy may not match your emotional needs. Over time, this mismatch can create stress, mood swings, or a feeling of not being, even if everything else in your life is going well.'
                  : "Even if the house looks perfect, it may not feel right over time. You could feel disconnected or emotionally uncomfortable. Small mood changes or restlessness might appear after moving in.This means the house's energy doesn't match your own."
              }`}
            />
          </>
        )}
      </View>

      <Warning
        text={
          'Rented house compatibility is analyzed with your psychic number for short-term residence.\nWhile numerology provides guidance for optimal living conditions, practical factors like location, amenities, and budget should be your primary considerations for rental decisions.'
        }
      />
    </Wrapper>
  );
};

export default RentedResult;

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

  goodMsg: {
    color: '#15803d',
    fontSize: 11,
    textAlign: 'center',
    marginTop: ms(20),
    fontWeight: '400',
    lineHeight: 18,
  },

  goodInfoCard: {
    backgroundColor: '#dcfce7',
    padding: moderateScale(15),
    borderRadius: moderateScale(10),
    elevation: 2,
    marginTop: moderateScale(10),
  },
  goodInfoText: {
    color: '#15803d',
    fontSize: 14,
    textAlign: 'justify',
    fontWeight: '500',
    lineHeight: 18,
    marginTop: ms(10),
  },

  badMsg: {
    color: '#dc2626',
    fontSize: 11,
    textAlign: 'center',
    marginTop: ms(20),
    fontWeight: '400',
    lineHeight: 18,
  },
  badInfoText: {
    color: '#b91c1c',
    fontSize: 14,
    textAlign: 'justify',
    fontWeight: '500',
    lineHeight: 18,
    marginTop: ms(10),
  },
});
