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
import CommonBox from '../../../../common/commonBox';
import StatusBox from '../../../../common/statusBox';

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
  const friendlyCommonNumbers = data?.friendlyCommonNumbers || [];

  const isLucky = isFriendlyWithBoth;

  return (
    <Wrapper>
      <GradientInfoBox
        text="Here's the numerological analysis of your vehicle number :"
        highlightText={vehicleNumber}
      />
      {/* NUMBER CALCULATION BOX */}
     <CommonCard text="Number Calculation" >
        <View style={styles.column}>
          <Para text={`Extracted numbers from "${vehicleNumber}":`} style={styles.centerText} />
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

          <Para text={`Total sum  =  ${totalSum}`} style={styles.h2Calc} />
          <Para text={`Reduced to single digit  =  ${singleDigitSum}`} style={styles.centerText}/>
        </View>

        {/* CIRCLE BOXES */}
        <View style={styles.circleRow}>
          <Circle num={singleDigitSum} title="Vehicle Number Value" />
          <Circle num={psychicNumber}  title="Your Psychic Number" />
          <Circle num={destinyNumber} title="Your Destiny Number" />
        </View>
      </CommonCard>

      {/* COMPATIBILITY ANALYSIS BOX */}
         <CommonBox heading="Vehicle Number Luck Analysis" backgroundColor={isLucky ? Colors.bgGreen50 : Colors.bgRed50} borderColor={isLucky ? Colors.borderGreen200 : Colors.borderRed200}>
                  <StatusBox
                    text={isLucky ? 'Lucky for You' : 'Not Lucky for You'}
                    textColor={isLucky ? Colors.textGreen700 : Colors.textRed700}
                    containerBorderColor={isLucky ? Colors.borderGreen300 : Colors.borderRed300}
                    containerColor={isLucky ? Colors.bgGreen100 : Colors.bgRed100}
                    showIcon={false}
                    textStyle={{fontSize:ms(14)}}
                    containerStyle={{ padding:ms(10),}}
                  />

        {isLucky ? (
          <>
            <Para style={styles.goodInfoText} text={'Your vehicle number is a perfect energetic match. Expect smoother drives, fewer mechanical surprises, and a confident sense of protection every time you start the engine.'}/>
          </>
        ) : (
          <>
            <Para style={styles.badInfoText} text={`Your vehicle number does not align with your Psychic Number, which could invite avoidable stress, delays, or maintenance issues. For the best results, choose a plate whose single-digit total equals one of your lucky numbers: ${friendlyCommonNumbers?.length ? friendlyCommonNumbers.join(", ") : ""}`}/>
          </>
        )}
      </CommonBox>
      <Warning text={` Vehicle number luck is determined by compatibility with your psychic number for optimal energy alignment.`}/>
    </Wrapper>
  );
};

export default VehicleNumberResult;
const styles = StyleSheet.create({
  centerText: { textAlign: 'center' },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    //marginTop: moderateScale(20),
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
  circleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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