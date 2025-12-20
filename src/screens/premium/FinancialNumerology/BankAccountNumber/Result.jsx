import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { Button, Circle } from '../../../../common/input';
import { H2 } from '../../../../common/TestTag';
import { moderateScale, ms, scale } from 'react-native-size-matters';
import Wrapper from '../../../Wrapper';
import { Colors } from '../../../../common/color';
import { fs } from '../../../../common/fontSize';
import Icon from 'react-native-vector-icons/FontAwesome';
import { Warning } from '../../../../common/UsingChaldeanSystemDisclaimer';
import LinearGradient from 'react-native-linear-gradient';
import GradientInfoBox from '../../../../common/gradientInfoBox';
import CommonCard from '../../../../common/commonCard';
import GradientButton from '../../../../common/gradientBtn';
import CommonBox from '../../../../common/commonBox';
import StatusBox from '../../../../common/statusBox';
import CommonButton from '../../../../common/commonBtn';

const BankAccountResult = ({ route, navigation }) => {
  const data = route?.params?.data || {};
  console.log('API DATA:', data);

  // Bank Account Number
  const bankAccountNumber = data?.bankAccountNumber?.toString() || '';

  // Digits from bank account number
  const digits = bankAccountNumber
    ? bankAccountNumber.split('').map(n => parseInt(n, 10))
    : [];

  // Total sum of digits
  const total = digits.reduce((a, b) => a + b, 0);

  // Core numerology values
  const psychicNumber = data?.psychicNumber ?? 0;
  const destinyNumber = data?.destinyNumber ?? 0;

  // Single digit of bank account
  const bankAccountNumberSingleDigit = data?.bankAccountNumberSingleDigit ?? 0;

  // Compatibility flags (convert 1 / 0 → boolean)
  const isCompatible = Boolean(data?.isCompatible);
  const isPsychicCompatible = Boolean(data?.isCompatibleWithPsychic);
  const isDestinyCompatible = Boolean(data?.isCompatibleWithDestiny);

  // Friendly numbers
  const commonFriendlyNumbers = Array.isArray(data?.commonFriendlyNumber)
    ? data.commonFriendlyNumber
    : [];

  // Extra info
  const message = data?.message || '';
  const name = data?.name || '';
  const dateOfBirth = data?.dateOfBirth || '';

  return (
    <Wrapper>
      <GradientInfoBox
        text="Bank account compatibilty analysis for"
        highlightText={name}
      />

      {/* NUMBER CALCULATION BOX */}
      <CommonCard>
        <H2 text="Account Number Calculation" style={styles.centerText} />
        <View style={styles.row}>
          {digits.map((d, index) => (
            <Text key={index} style={styles.number}>
              {d}
              {index !== digits.length - 1 && (
                <Text style={styles.plus}> + </Text>
              )}
            </Text>
          ))}

          <Text style={styles.plus}> = </Text>
          <Text style={styles.number}>{total}</Text>

          <H2
            text={`Sum of all digits  =  ${bankAccountNumberSingleDigit}`}
            style={styles.h2Calc}
          />
          {bankAccountNumberSingleDigit > 9 && (
            <H2
              text={`Reduced to single digit  =  ${bankAccountNumberSingleDigit}`}
              style={styles.h2Calc}
            />
          )}
        </View>

        {/* CIRCLE BOXES */}
        <View style={styles.circleRow}>
          <Circle num={psychicNumber} title="Psychic Number" />
          <Circle num={destinyNumber} title="Destiny Number" />
          <Circle num={bankAccountNumberSingleDigit} title="Account Number" />
        </View>
      </CommonCard>
      {/* Compatibility Analysis */}
      <CommonBox
        backgroundColor={isCompatible ? Colors.bgGreen50 : Colors.bgRed50}
        borderColor={isCompatible ? Colors.borderGreen300 : Colors.borderRed200}
        heading="Compatibility Analysis"
      >
        <>
          <StatusBox
            text={isCompatible ? 'Compatible Account' : 'Not Compatible'}
            textColor={isCompatible ? Colors.textGreen700 : Colors.textRed700}
            iconName={isCompatible ? 'check' : 'close'}
            iconColor={isCompatible ? Colors.textGreen700 : Colors.textRed700}
            containerBorderColor={
              isCompatible ? Colors.borderGreen300 : Colors.borderRed300
            }
            containerColor={isCompatible ? Colors.bgGreen100 : Colors.bgRed100}
            containerStyle={{ padding: ms(10), marginHorizontal: ms(50) }}
          />
          <CommonCard
            backgroundColor={isCompatible ? Colors.bgGreen100 : Colors.bgRed100}
          >
            <H2
              style={{
                color: isCompatible ? Colors.textGreen700 : Colors.textRed700,
                textAlign: 'justify',
                fontSize: 16,
                fontWeight: '400',
              }}
              text={
                isCompatible
                  ? `Your Bank Account Number (${bankAccountNumber}) with single digit sum ${bankAccountNumberSingleDigit} aligns  with both Psychic and Destiny Numbers. This double alignment ensures your account fully supports prosperity, smooth inflow, and financial stability.`
                  : `Your Bank Account Number (${bankAccountNumber}) does not match with Psychic and Destiny Numbers of your profile. This may create blockages in money flow.`
              }
            />
          </CommonCard>
        </>
      </CommonBox>

      {/* Alternative Numbers (only show if not compatible) */}
      {!isCompatible && (
        <CommonBox
          backgroundColor={Colors.bgBlue50}
          borderColor={Colors.borderBlue300}
          heading="Compatible Account Number Options"
        >
          <H2
            style={{
              color: Colors.textBlue700,
              textAlign: 'justify',
              fontSize: 16,
              fontWeight: '500',
            }}
            text={
              'For optimal financial harmony, choose an account number whose digits sum to any of these numbers:'
            }
          />
          <View style={styles.commonFriendView}>
            {commonFriendlyNumbers && commonFriendlyNumbers.length > 0 ? (
              commonFriendlyNumbers.map((number, index) => (
                <Circle
                  key={index}
                  num={number}
                  style={{ margin: ms(6) }}
                  style1={{ backgroundColor: Colors.bgBlue100 }}
                />
              ))
            ) : (
              <H2
                text="No common friendly numbers available"
                style={{
                  color: Colors.text,
                  textAlign: 'center',
                  marginTop: ms(10),
                }}
              />
            )}
          </View>
        </CommonBox>
      )}

      {/* Navigation Section */}
      <CommonButton
        title="Analyze Another Account"
        onPress={() => navigation.navigate('BankAccountInput')}
      />

      <GradientButton
        text="Back to Financial options"
        onPress={() => navigation.navigate('FinancialNumerology')}
        width={'100%'}
        fontWeight="bold"
        fontSize={fs.sl}
      />
    </Wrapper>
  );
};

export default BankAccountResult;

const styles = StyleSheet.create({
  centerText: { textAlign: 'center' },

  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: moderateScale(20),
    backgroundColor: '#f4f4f4ff',
    padding: ms(30),
    borderRadius: ms(10),
  },
  number: {
    fontSize: scale(24),
    fontWeight: '700',
    color: Colors.black,
  },
  plus: {
    fontSize: scale(22),
    fontWeight: '500',
    color: Colors.text,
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
  commonFriendView: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: ms(10),
  },
});
