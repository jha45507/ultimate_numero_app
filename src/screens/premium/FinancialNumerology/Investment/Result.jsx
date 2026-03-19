import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { Circle } from '../../../../common/input';
import { H2, Para } from '../../../../common/TestTag';
import { moderateScale, ms, scale } from 'react-native-size-matters';
import Wrapper from '../../../Wrapper';
import { Colors } from '../../../../common/color';
import { fs } from '../../../../common/fontSize';
import GradientInfoBox from '../../../../common/gradientInfoBox';
import CommonCard from '../../../../common/commonCard';
import GradientButton from '../../../../common/gradientBtn';
import CommonBox from '../../../../common/commonBox';
import StatusBox from '../../../../common/statusBox';
import CommonButton from '../../../../common/commonBtn';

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
        highlightText={`${name}`}
        text2={`based on your numerological profile Analysis valid until your next birthday (Age ${chronologicalAge} cycle)`}
      />

      {/* User Details */}
      <CommonCard text="Your Details">
         <View style={styles.row}>
            <Text style={styles.label}>Name</Text>
            <Text style={styles.value}>{name || ""}</Text>
        </View>
        <View style={styles.row}>
            <Text style={styles.label}>Date of Birth</Text>
            <Text style={styles.value}>{formatDate(dateOfBirth) || ""}</Text>
        </View>
        {/* <View style={styles.circleRow}>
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
        </View> */}
      </CommonCard>

      {/* Numerological Profile */}
      <CommonCard>
        <H2 text="Your Numerological Profile" />
        <View style={styles.circleRow}>
           <Circle num={psychicNumber} title="Psychic Number" />
           <Circle num={destinyNumber} title="Destiny Number" />
           <Circle num={mainAge} title="Current Age" />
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
            <Para
              style={{
                color: isShortTermGood
                  ? Colors.textGreen700
                  : Colors.textRed700,
                // textAlign: 'justify',
                // fontSize: 16,
                // fontWeight: '400',
                marginVertical:(0)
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
            <Para
              style={{
                color: isLongTermGood ? Colors.textGreen700 : Colors.textRed700,
                 marginVertical:(0)
                // textAlign: 'justify',
                // fontSize: 16,
                // fontWeight: '400',
              }}
              text={longTermDescription}
            />
          </CommonCard>
        </>
      </CommonBox>

      {/* Navigation Section */}
      <CommonButton
        title="Analyze Again"
        onPress={() => navigation.navigate('InvestmentInput')}
      />

      <GradientButton
        text="Back to Financial options"
        onPress={() => navigation.navigate('FinancialNumerology')}
        width={'100%'}
        // fontWeight="bold"
        // fontSize={fs.sl}
      />
    </Wrapper>
  );
};

export default InvestmentResult;

const styles = StyleSheet.create({
  circleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: moderateScale(20),
  },
  circleBox: {
    alignItems: 'center',
  },
   row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f1f1',
  },
  label: {
    fontSize: 13,
    fontWeight: '500',
    color: Colors.black, // gray-600
  },
  value: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.text,
  },
});
