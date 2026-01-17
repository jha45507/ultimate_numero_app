import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { Circle } from '../../../../common/input';
import { H2, Para } from '../../../../common/TestTag';
import { moderateScale, ms, scale } from 'react-native-size-matters';
import Wrapper from '../../../Wrapper';
import { Colors } from '../../../../common/color';
import { fs } from '../../../../common/fontSize';
import { Warning } from '../../../../common/UsingChaldeanSystemDisclaimer';
import GradientInfoBox from '../../../../common/gradientInfoBox';
import CommonCard from '../../../../common/commonCard';
import StatusBox from '../../../../common/statusBox';
import CommonBox from '../../../../common/commonBox';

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
      <GradientInfoBox
        text="Here's the numerological analysis of your rented house number :"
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
          <Circle num={psychicNumber}  title="Your Psychic Number" />
        </View>
      </CommonCard>

      {/* COMPATIBILITY ANALYSIS BOX */}
      <CommonBox heading="Rented House Compatibility" backgroundColor={isCompatible ? Colors.bgGreen50 : Colors.bgRed50} borderColor={isCompatible ? Colors.borderGreen200 : Colors.borderRed200}>
        <StatusBox
            text={isCompatible ? 'Perfectly Compatible' : 'Not Compatible'}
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
            <Para text={`Excellent! House number ${houseNumber} (sum = ${singleDigitSum}) is perfectly compatible with your psychic number ${psychicNumber} for ${selectedLabel} rented house.`} style={styles.goodMsg}/>

            <Para style={styles.goodInfoText}
              text={`${
                selectedHouseType === 'existingHouse'
                  ? 'Your house is in tune with your personal energy. You likely feel emotionally balanced, calm, and safe in this space. This match helps you feel more positive and peaceful every day, and your home truly feels like your comfort zone.'
                  : 'This house matches your emotional energy. You will likely feel calm, safe, and positive here. It will feel like home even before you fully settle in. This house will support your emotional well-being and give you a peaceful start.'
              }`}
            />
          </>
        ) : (
          <>
            <Para text={`House number ${houseNumber} (sum = ${singleDigitSum}) is not ideally compatible with your psychic number ${psychicNumber} for ${selectedLabel} rented house.`} style={styles.badMsg}/>

            <Para style={styles.badInfoText}
              text={`${
                selectedHouseType === 'existingHouse'
                  ? 'You may often feel tired, anxious, or emotionally low and the reason might be the house itself. Its energy may not match your emotional needs. Over time, this mismatch can create stress, mood swings, or a feeling of not being, even if everything else in your life is going well.'
                  : "Even if the house looks perfect, it may not feel right over time. You could feel disconnected or emotionally uncomfortable. Small mood changes or restlessness might appear after moving in.This means the house's energy doesn't match your own."
              }`}
            />
          </>
        )}
      </CommonBox>

      <Warning text={' Rented house compatibility is analyzed with your psychic number for short-term residence.\nWhile numerology provides guidance for optimal living conditions, practical factors like location, amenities, and budget should be your primary considerations for rental decisions.'}
      />
    </Wrapper>
  );
};

export default RentedResult;

const styles = StyleSheet.create({
  centerText: { textAlign: 'center' },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    rowGap: ms(10),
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
  circleRow: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    marginTop: moderateScale(20),
  },
  goodMsg: {
    color: Colors.textGreen700,
    fontSize: ms(12),
    textAlign: 'center',
  },
  goodInfoText: {
    color: Colors.textGreen700,
    fontSize: ms(12),
    textAlign: 'justify',
  },

  badMsg: {
    color: Colors.textRed700,
    fontSize: ms(12),
    textAlign: 'center',
  },
  badInfoText: {
    color: Colors.textRed700,
    fontSize:ms(12),
    textAlign: 'justify',
  },
});
