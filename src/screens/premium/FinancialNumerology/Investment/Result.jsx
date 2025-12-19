import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { Circle } from '../../../../common/input';
import { H2 } from '../../../../common/TestTag';
import { moderateScale, ms, scale } from 'react-native-size-matters';
import Wrapper from '../../../Wrapper';
import { Colors } from '../../../../common/color';
import { fs } from '../../../../common/fontSize';
import Icon from 'react-native-vector-icons/FontAwesome';
import { Warning } from '../../../../common/UsingChaldeanSystemDisclaimer';
import AlternateDate from '../../../../utils/AlternateDate';
import GradientInfoBox from '../../../../common/gradientInfoBox';
import CommonCard from '../../../../common/commonCard';
import GradientButton from '../../../../common/gradientBtn';
import CommonBox from '../../../../common/commonBox';
import StatusBox from '../../../../common/statusBox';

const InvestmentResult = ({ route, navigation }) => {
  const data = route?.params?.data || {};
  console.log(route?.params?.data);

  const psychicNumber = data?.psychicNumber ?? '0';
  const destinyNumber = data?.destinyNumber ?? '0';

  const isLongTermGood = data?.isLongTermGood ?? 0;
  const isShortTermGood = data?.isShortTermGood ?? 0;

  const chronologicalAge = data?.chronologicalAge ?? 0;
  const mainAge = data?.mainAge ?? 0;

  const name = data?.name || 'N/A';
  const dateOfBirth = data?.dateOfBirth || 'N/A';

  const longTermDescription = data?.longTermDescription || '';
  const shortTermDescription = data?.shortTermDescription || '';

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
        text={`Investment timing analysis for`}
        highlightText={`${name}$`}
        text2={`based on your numerological profile${'\n'}Analysis valid until your next birthday (Age ${chronologicalAge} cycle)`}
      />

      {/* User Details */}
      <CommonCard>
        <H2 text="Your Details" />
        <View style={styles.circleRow}>
          <View style={[styles.circleBox,{width:'50%',}]}>
            <H2 text="Name" />
            <H2 text={name} style={{ color: Colors.black, fontSize: fs.m }} />
          </View>
          <View style={styles.circleBox}>
            <H2 text="Date of Birth" />
            <H2
              text={formatDate(dateOfBirth)}
              style={{ color: Colors.black, fontSize: fs.m }}
            />
          </View>
        </View>
      </CommonCard>

      {/* Numerological Profile */}
      <CommonCard>
        <H2 text="Your Numerological Profile" />
        <View style={styles.circleRow}>
          <View style={styles.circleBox}>
            <Circle num={psychicNumber} />
            <Text style={styles.circleLabel}>Psychic Number</Text>
          </View>
          <View style={styles.circleBox}>
            <Circle num={destinyNumber} />
            <Text style={styles.circleLabel}>Destiny Number</Text>
          </View>
          <View style={styles.circleBox}>
            <Circle num={mainAge} />
            <Text style={styles.circleLabel}>Current Age</Text>
          </View>
        </View>
      </CommonCard>

      {/* Investment Analysis */}

      {/* Short Term Investment */}
      <CommonBox
        backgroundColor={isShortTermGood ? Colors.bgGreen50 : Colors.bgRed50}
        borderColor={
          isShortTermGood ? Colors.borderGreen300 : Colors.borderRed200
        }
        heading="Short Term Investment"
      >
        <>
          <StatusBox
            text={isShortTermGood ? 'Good Time' : 'Not Favorable'}
            textColor={
              isShortTermGood ? Colors.textGreen700 : Colors.textRed700
            }
            iconName={isShortTermGood ? 'check' : 'close'}
            iconColor={
              isShortTermGood ? Colors.textGreen700 : Colors.textRed700
            }
            containerBorderColor={
              isShortTermGood ? Colors.borderGreen300 : Colors.borderRed300
            }
            containerColor={
              isShortTermGood ? Colors.bgGreen100 : Colors.bgRed100
            }
            containerStyle={{ padding: ms(10), marginHorizontal: ms(50) }}
          />
          <CommonCard
            backgroundColor={
              isShortTermGood ? Colors.bgGreen100 : Colors.bgRed100
            }
          >
            <H2
              style={{
                color: isShortTermGood
                  ? Colors.textGreen700
                  : Colors.textRed700,
                textAlign: 'justify',
                fontSize: 16,
                fontWeight: '400',
              }}
              text={shortTermDescription}
            />
          </CommonCard>
        </>
      </CommonBox>

      {/* Long Term Investment */}
      <CommonBox
        backgroundColor={isLongTermGood ? Colors.bgGreen50 : Colors.bgRed50}
        borderColor={
          isLongTermGood ? Colors.borderGreen300 : Colors.borderRed200
        }
        heading="Long Term Investment"
      >
        <>
          <StatusBox
            text={isLongTermGood ? 'Good Time' : 'Not Favorable'}
            textColor={isLongTermGood ? Colors.textGreen700 : Colors.textRed700}
            iconName={isLongTermGood ? 'check' : 'close'}
            iconColor={isLongTermGood ? Colors.textGreen700 : Colors.textRed700}
            containerBorderColor={
              isLongTermGood ? Colors.borderGreen300 : Colors.borderRed300
            }
            containerColor={
              isLongTermGood ? Colors.bgGreen100 : Colors.bgRed100
            }
            containerStyle={{ padding: ms(10), marginHorizontal: ms(50) }}
          />
          <CommonCard
            backgroundColor={
              isLongTermGood ? Colors.bgGreen100 : Colors.bgRed100
            }
          >
            <H2
              style={{
                color: isLongTermGood ? Colors.textGreen700 : Colors.textRed700,
                textAlign: 'justify',
                fontSize: 16,
                fontWeight: '400',
              }}
              text={longTermDescription}
            />
          </CommonCard>
        </>
      </CommonBox>

      {/* Navigation Section */}
      <TouchableOpacity
        onPress={() => navigation.navigate('InvestmentInput')}
        style={styles.addBtn}
      >
        <Text style={styles.addBtnText}>Analyze Again</Text>
      </TouchableOpacity>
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

export default InvestmentResult;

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
    textAlign: 'center',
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
  addBtn: {
    backgroundColor: '#f0f0f0',
    padding: moderateScale(10),
    borderRadius: 8,
    alignItems: 'center',
    marginTop: moderateScale(20),
    justifyContent: 'center',
    marginBottom: 20,
  },
  addBtnText: {
    color: '#333',
    fontWeight: '500',
    fontSize: fs.sl,
  },
});
