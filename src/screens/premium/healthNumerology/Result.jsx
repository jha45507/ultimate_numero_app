import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import Wrapper from '../../Wrapper';
import { Warning } from '../../../common/UsingChaldeanSystemDisclaimer';
import { Colors } from '../../../common/color';
import { fs } from '../../../common/fontSize';
import { H2 } from '../../../common/TestTag';
import { moderateScale, ms, scale } from 'react-native-size-matters';
import GradientInfoBox from '../../../common/gradientInfoBox';
import { Circle } from '../../../common/input';
import GradientButton from '../../../common/gradientBtn';
import CommonBox from '../../../common/commonBox';
import CommonCard from '../../../common/commonCard';
import HealthCard from '../../../common/healthCard';
import Icon from '../../../common/icons';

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

  const formatDate = dateString => {
    return new Date(dateString).toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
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
      <View style={styles.calcBox}>
        <H2
          text="Your Numerological Health profile"
          style={styles.centerText}
        />

        {/* CIRCLE BOXES */}
        <View style={styles.circleRow}>
          <View style={styles.circleBox}>
            <Circle num={psychicNumber} />
            <Text style={styles.circleLabel}>Psychic Number</Text>
          </View>
        </View>

        <H2
          text={`Your psychic number ${psychicNumber} influences your natural health tendencies and provides insights into potential areas of concern and strength.`}
          style={styles.h2Calc}
        />
      </View>
      {/* Health Challenges */}
      {healthProblem.length > 0 && (
        <CommonBox heading="Potential Health Areas to Watch">
          <H2
            text={`Based on your numerological profile, these are areas that may require extra attention and preventive care:`}
            style={{
              color: Colors.text,
              textAlign: 'left',
              fontWeight: '400',
              fontSize: fs.sm,
            }}
          />
          {healthProblem.map((problem, index) => (
            <HealthCard
              key={index}
              backgroundColor={Colors.bgOrange50}
              iconType="Ionicons"
              iconName="warning"
              iconColor={Colors.textOrange600}
              title={problem}
              subtitle="Monitor and take preventive measures"
              titleColor={Colors.textOrange500}
              subtitleColor={Colors.textOrange500}
            />
          ))}
          <Warning
            text={`These natural remedies and lifestyle adjustments are specifically aligned with your numerological profile to support optimal health:`}
          />
        </CommonBox>
      )}
      {/* Health Remedies */}
      {healthRemedies.length > 0 && (
        <CommonBox heading="Recommended Health Remedies">
          <H2
            text={`These natural remedies and lifestyle adjustments are specifically aligned with your numerological profile to support optimal health:`}
            style={{
              color: Colors.text,
              textAlign: 'left',
              fontWeight: '400',
              fontSize: fs.sm,
            }}
          />
          {healthRemedies.map((remedy, index) => (
            <HealthCard
              key={index}
              backgroundColor={Colors.bgGreen50}
              iconType="Ionicons"
              iconName="checkmark-circle"
              iconColor={Colors.textGreen700}
              subtitleFontSize={moderateScale(14)}
              subtitleFontWeight="500"
              subtitle={remedy}
              titleColor={Colors.textGreen700}
              subtitleColor={Colors.textGreen700}
            />
          ))}
          {/* <View
              style={{
                borderRadius: moderateScale(10),
                backgroundColor: Colors.bgGreen50,
                elevation: 2,
                marginTop: moderateScale(15),
                padding: moderateScale(15),
                flexDirection: 'row',
                justifyContent: 'flex-start',
                alignItems: 'center',
                textAlign: 'left',
                paddingHorizontal: moderateScale(10),
              }}
            >
        
              <Icon
                type={'Ionicons'}
                name={'checkmark-circle'}
                size={20}
                color={Colors.textGreen700}
                style={{ marginRight: moderateScale(5) }}
              />
              <View
                style={{
                  flexDirection: 'column',
                  flex: 1,
                  paddingHorizontal: moderateScale(6),
                }}
              >
                <Text style={{ color: Colors.textGreen700,fontSize:fs.sm,fontWeight:'700' }}>ncdjscns</Text>
                 <Text style={{ color: Colors.textGreen700,fontSize:fs.sm }}>ncdjscn jdsbcjc j hsbchsbsd hbshcsddb</Text>
              </View>
            </View> */}
        </CommonBox>
      )}

      {/* Action Buttons */}
      <TouchableOpacity
        onPress={() => navigation.navigate('HealthNumerologyInput')}
        style={styles.addBtn}
      >
        <Text style={styles.addBtnText}>Analyze Another Person</Text>
      </TouchableOpacity>
      <GradientButton
        text="Explore More Insights"
        onPress={() => navigation.navigate('HomeScreen')}
        width={'100%'}
        fontWeight="bold"
        fontSize={fs.sl}
      />
      {/* Medical Disclaimer */}
      <Warning
        title="Medical Disclaimer:"
        iconType="Ionicons"
        iconName="warning"
        text={`This numerological health analysis is for informational and educational purposes only. It should not be used as a substitute for professional medical advice, diagnosis, or treatment. Always consult with qualified healthcare professionals for any health concerns or before making significant changes to your diet, exercise, or health regimen.`}
      />
    </Wrapper>
  );
};

export default HealthNumerologyResult;

const styles = StyleSheet.create({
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

  h2Calc: {
    textAlign: 'center',
    color: Colors.text,
    marginTop: moderateScale(10),
    fontWeight: '400',
    fontSize: 16,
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
