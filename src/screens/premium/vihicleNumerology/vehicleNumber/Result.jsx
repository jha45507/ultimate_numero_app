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

const VehicleNumberResult = ({ route, navigation }) => {
  const data = route?.params?.data || {};
  console.log(route?.params?.data);

  // Vehicle Number
  const vehicleNumber = data?.vehicleNumber?.toString() || 'N/A';

  // Digits
  const digits = Array.isArray(data?.vehicleNumbersDigits)
    ? data.vehicleNumbersDigits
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

  const isLucky = isFriendlyWithBoth;

  return (
    <Wrapper>
      {/* TOP BOX */}
      {/* <View style={styles.topBox}>
        <Text style={styles.topInfoText}>
          Here's the numerological analysis of your rented house number:{' '}
          <Text style={styles.mobileNumberText}>{vehicleNumber}</Text>
        </Text>
      </View> */}

      <GradientInfoBox
        text="Here's the numerological analysis of your vehicle number :"
        highlightText={vehicleNumber}
      />

      {/* NUMBER CALCULATION BOX */}
      <View style={styles.calcBox}>
        <H2 text="Number Calculation" style={styles.centerText} />

        <View style={styles.column}>
          <H2
            text={`Extracted numbers from "${vehicleNumber}":`}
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

          <H2 text={`Total sum  =  ${totalSum}`} style={styles.h2Calc} />
          <H2
            text={`Reduced to single digit  =  ${singleDigitSum}`}
            style={styles.h2Calc2}
          />
        </View>

        {/* CIRCLE BOXES */}
        <View style={styles.circleRow}>
          <Circle num={singleDigitSum} title="Vehicle Number Value" />
          <Circle num={psychicNumber}  title="Your Psychic Number" />
          <Circle num={destinyNumber} title="Your Destiny Number" />
          {/* <View style={styles.circleBox}>
            <Circle num={singleDigitSum} />
            <Text style={styles.circleLabel}>Vehicle Number Value</Text>
          </View>
          <View style={styles.circleBox}>
            <Circle num={psychicNumber} />
            <Text style={styles.circleLabel}>Your Psychic Number</Text>
          </View>
          <View style={styles.circleBox}>
            <Circle num={destinyNumber} />
            <Text style={styles.circleLabel}>Your Destiny Number</Text>
          </View> */}
        </View>
      </View>

      {/* COMPATIBILITY ANALYSIS BOX */}
      <View
        style={[
          styles.compatBox,
          isLucky ? styles.greenBorder : styles.redBorder,
        ]}
      >
        <H2 text="Vehicle Number Luck Analysis" style={styles.leftText} />

        {/* STATUS */}
        <View
          style={[styles.statusBox, isLucky ? styles.greenBG2 : styles.redBG2]}
        >
          <Text
            style={[
              styles.statusText,
              isLucky ? styles.statusGreen : styles.statusRed,
            ]}
          >
            {isLucky ? ' Lucky Vehicle Number' : ' Not Lucky for You'}
          </Text>
        </View>

        {isLucky ? (
          <>
            <H2
              style={styles.goodInfoText}
              text={
                'Your vehicle number is a perfect energetic match. Expect smoother drives, fewer mechanical surprises, and a confident sense of protection every time you start the engine.'
              }
            />
          </>
        ) : (
          <>
            <H2
              style={styles.badInfoText}
              text={
                'Your vehicle number does not align with your Psychic Number, which could invite avoidable stress, delays, or maintenance issues.'
              }
            />
          </>
        )}
      </View>

      <Warning
        text={`Vehicle number luck is determined by compatibility with your psychic number for optimal energy alignment.`}
      />
    </Wrapper>
  );
};

export default VehicleNumberResult;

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
    marginTop: moderateScale(20),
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
    justifyContent: 'space-between',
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
    width: moderateScale(90),
    textAlign: 'center',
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
    marginTop: ms(20),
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
    marginTop: ms(20),
  },
});
