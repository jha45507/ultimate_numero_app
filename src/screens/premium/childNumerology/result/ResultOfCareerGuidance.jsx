import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Wrapper from '../../../Wrapper';
import { Circle, PremiumText } from '../../../../common/input';
import { H2, Para } from '../../../../common/TestTag';
import { moderateScale, ms } from 'react-native-size-matters';
import { fs } from '../../../../common/fontSize';
import Icon from '../../../../common/icons';
import { Colors } from '../../../../common/color';
import { Warning } from '../../../../common/UsingChaldeanSystemDisclaimer';
import { formatDate } from '../../../../utils/dateCalculationFunction';
import CommonCard from '../../../../common/commonCard';
import CommonBox from '../../../../common/commonBox';
const ResultOfCareerGuidance = ({ route }) => {
  const data = route?.params?.data ?? {};
  const { name } = route.params ?? '';
  const { dob } = route.params;
  console.log('Check-dob', dob);

  const destinyNumber = data?.destinyNumber || 0;
  const title = data?.title ?? '';
  const governedby = data?.governedby ?? '';
  const description = Array.isArray(data?.description) ? data.description : [];
  const careers = Array.isArray(data?.careers) ? data.careers : [];

  const firstName = name.split(' ')[0];
  const formattedName = firstName
    ? firstName.charAt(0).toUpperCase() + firstName.slice(1)
    : '';

  return (
    <Wrapper>
      <PremiumText
        text={`Based on the date of birth: ${formatDate(
          dob,
        )}, here's ${formattedName}'s personalized career guidance.`}
      />

      {/* Destiny Number Display */}
      <CommonCard
        text="Your Destiny Number"
        containerStyle={styles.centerAlign}
      >
        <Circle num={destinyNumber} title="Destiny Number" />
        <H2 text={title} style={styles.title} />
        <View style={styles.governView}>
          <Para text={'Governed by '} />
          <Para text={governedby} style={styles.fontWeight} />
        </View>
      </CommonCard>

      {/* Personality Profile */}
      <CommonBox heading={`${formattedName}'s Professional Profile`}>
        {Array.isArray(description) && (
          <>
            {description?.map((point, index) => (
              <View
                key={index}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  //justifyContent: 'center',
                  //paddingHorizontal: 10,
                  width:'95%'
                }}
              >
                <Icon
                  type="FontAwesome"
                  name="check"
                  size={20}
                  color={Colors.textGreen500}
                  style={{ marginRight: 10 }}
                />
                <Para text={point?.replace('He/She', formattedName)} />
              </View>
            ))}
          </>
        )}
      </CommonBox>

      {/* Career Recommendations */}
      <CommonBox heading={'Recommended Career Paths for You'}>
        <Para
          text={`Based on your destiny number ${destinyNumber}, these career paths will align with your natural talents and bring professional fulfillment:`}
        />
        {careers?.map((career, index) => (
          <CommonCard key={index} backgroundColor={Colors.bgGreen50}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View
                style={{
                  width: moderateScale(12),
                  height: moderateScale(12),
                  borderRadius: 40,
                  backgroundColor: Colors.textGreen500,
                  marginRight: ms(10),
                }}
              ></View>
              <H2
                text={career}
                style={{
                  color: Colors.textGreen800,
                  fontSize: fs.sm,
                  fontWeight: '700',
                  width:'95%'
                }}
              />
            </View>
            <Para
              style={{
                color: Colors.textGreen700,
              }}
              text={`This career path aligns perfectly with your destiny number ${destinyNumber} characteristics.`}
            />
          </CommonCard>
        ))}
      </CommonBox>

      <Warning
        text={`${' '}Career guidance is based on numerological analysis of your destiny number.\n\nWhile Destiny Number provides incredible insights, these are suggestive options, not limitations. Your unique passions, talents, and personal experiences also shape his/her ideal career. Use this as a guide to explore paths that truly ignite your child's spirit!`}
      />
    </Wrapper>
  );
};

export default ResultOfCareerGuidance;

const styles = StyleSheet.create({
  centerText: { textAlign: 'center' },
  centerAlign: { alignItems: 'center' },
  title: {
    textAlign: 'center',
    paddingTop: ms(20),
    fontSize: fs.l,
  },
  governView: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  fontWeight: {
    fontWeight: '700',
  },
});