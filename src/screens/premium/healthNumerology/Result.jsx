import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import Wrapper from '../../Wrapper';
import { Warning } from '../../../common/UsingChaldeanSystemDisclaimer';
import { Colors } from '../../../common/color';
import { fs } from '../../../common/fontSize';
import { H2, Para } from '../../../common/TestTag';
import { moderateScale, ms, scale } from 'react-native-size-matters';
import GradientInfoBox from '../../../common/gradientInfoBox';
import { Circle } from '../../../common/input';
import GradientButton from '../../../common/gradientBtn';
import CommonBox from '../../../common/commonBox';
import CommonCard from '../../../common/commonCard';
import HealthCard from '../../../common/healthCard';
import CommonButton from '../../../common/commonBtn';

const HealthNumerologyResult = ({ route, navigation }) => {
  const data = route?.params?.data || {};
  console.log(route?.params?.data);

  const psychicNumber = data?.psychicNumber ?? '0';

  const name = data?.name || 'N/A';
  const dateOfBirth = data?.dob || 'N/A';

  const healthRemedies = Array.isArray(data?.healthRemedies)
    ? data.healthRemedies
    : [];

  const healthProblem = Array.isArray(data?.healthProblem)
    ? data.healthProblem
    : [];

  // const formatDate = dateString => {
  //   return new Date(dateString).toLocaleDateString('en-US', {
  //     day: 'numeric',
  //     month: 'short',
  //     year: 'numeric',
  //   });
  // };
  const formatDate = (date) => {
    date = new Date(date);
    const options = { day: '2-digit', month: 'short', year: 'numeric' };
    return date.toLocaleDateString('en-GB', options);
  };
  const handleAccessDashboard = () => {
    navigation.navigate('Drawer', {
      screen: 'Bottom',
      params: {
        screen: 'Services',
      },
    });
};

  return (
    <Wrapper>
      <GradientInfoBox
        text={`Health analysis for`}
        highlightText={name}
        text2={`based on birth date : ${formatDate(dateOfBirth)}`}
      />

      {/* NUMBER CALCULATION BOX */}
      <CommonCard text="Your Numerological Health profile">
        {/* CIRCLE BOXES */}
        <View style={styles.circleRow}>
          <Circle num={psychicNumber} title={"Psychic Number"}/>
        </View>
        <Para text={`Your psychic number ${psychicNumber} influences your natural health tendencies and provides insights into potential areas of concern and strength.`} style={styles.centerText}/>
      </CommonCard>
      {/* Health Challenges */}
      {healthProblem.length > 0 && (
        <CommonBox heading="Potential Health Areas to Watch">
          <Para text={`Based on your numerological profile, these are areas that may require extra attention and preventive care:`} style={{marginVertical:ms(0)}}/>
          {healthProblem.map((problem, index) => (
            <HealthCard
              key={index}
              backgroundColor={Colors.bgOrange50}
              iconType="Ionicons"
              iconName="warning"
              iconColor={Colors.textOrange600}
              title={problem}
              //subtitle="Monitor and take preventive measures"
              titleColor={Colors.textOrange500}
              titleFontSize={scale(12)}
              subtitleColor={Colors.textOrange500}
            />
          ))}
          {/* <Warning
            text={`These natural remedies and lifestyle adjustments are specifically aligned with your numerological profile to support optimal health:`}
          /> */}
        </CommonBox>
      )}
      {/* Health Remedies */}
      {healthRemedies.length > 0 && (
        <CommonBox heading="Recommended Health Remedies">
          <Para text={`These natural remedies and lifestyle adjustments are specifically aligned with your numerological profile to support optimal health:`} style={{marginVertical:ms(0)}}/>
          {healthRemedies.map((remedy, index) => (
            <HealthCard
              key={index}
              backgroundColor={Colors.bgGreen50}
              iconType="Ionicons"
              iconName="checkmark-circle"
              iconColor={Colors.textGreen700}
              iconSize={26}
              subtitleFontSize={scale(12)}
              subtitleFontWeight="500"
              subtitle={remedy}
              titleColor={Colors.textGreen700}
              subtitleColor={Colors.textGreen700}
            />
          ))}
        </CommonBox>
      )}

      {/* Action Buttons */}
      <CommonButton
          title="Analyse Another Person"
          onPress={() => navigation.navigate('HealthNumerologyInput')}
      />

      <GradientButton
        text="Explore More Insights"
        onPress={handleAccessDashboard}
        width={'100%'}
        //fontWeight="bold"
        //fontSize={fs.sl}
      />
      {/* Medical Disclaimer */}
      <Warning
        title="Medical Disclaimer:"
        iconType="Ionicons"
        iconName="warning"
        text={` This numerological health analysis is for informational and educational purposes only. It should not be used as a substitute for professional medical advice, diagnosis, or treatment. Always consult with qualified healthcare professionals for any health concerns or before making significant changes to your diet, exercise, or health regimen.`}
      />
    </Wrapper>
  );
};

export default HealthNumerologyResult;

const styles = StyleSheet.create({
  centerText: { textAlign: 'center' },
  circleRow: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
});
