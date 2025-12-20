import { StyleSheet, Text, View } from 'react-native';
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

const MobileExistingResult = ({ route, navigation }) => {
  const data = route?.params?.data || {};
  console.log(route?.params?.data);

  // const mobileNumber = data?.mobileNumber?.toString() || '';

  // const digits = mobileNumber.split('').map(n => parseInt(n));

  const mobileNumber = data?.mobileNumber?.toString() || 'N/A';
  const digits = Array.isArray(data?.digits) ? data.digits : [];
  const total = digits.reduce((a, b) => a + b, 0);

  const psychicNumber = data?.psychicNumber ?? '0';
  const destinyNumber = data?.destinyNumber ?? '0';
  const totalSum = data?.totalSum ?? '0';
  const singleDigitSum = data?.singleDigitSum ?? '0';
  const isPsychicCompatible = data?.isPsychicCompatible ?? false;
  const isDestinyCompatible = data?.isDestinyCompatible ?? false;
  const isCompatible = data?.isCompatible ?? false;
  const commonFriendlyNumbers = Array.isArray(data?.commonFriendlyNumbers)
    ? data.commonFriendlyNumbers
    : [];

  return (
    <Wrapper>
      {/* TOP BOX */}
      {/* <View style={styles.topBox}> */}
       {/* <LinearGradient
                      colors={[Colors.primary, Colors.secondary]}
                      start={{ x: 1, y: 0 }}
                      end={{ x: 0, y: 1 }}
                      style={[styles.topBox]}
                  >
        <Text style={styles.topInfoText}>
          Here's the numerological analysis of your mobile number :{' '}
          <Text style={styles.mobileNumberText}>{mobileNumber}</Text>
        </Text>
        </LinearGradient> */}


      <GradientInfoBox
        text="Here's the numerological analysis of your mobile number:"
        highlightText={mobileNumber}
      />

      {/* </View> */}

      {/* NUMBER CALCULATION BOX */}
      <View style={styles.calcBox}>
        <H2 text="Number Calculation" style={styles.centerText} />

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
            text={`Sum of all digits  =  ${totalSum}`}
            style={styles.h2Calc}
          />
          <H2
            text={`Reduced to single digit  =  ${singleDigitSum}`}
            style={styles.h2Calc}
          />
        </View>

        {/* CIRCLE BOXES */}
        <View style={styles.circleRow}>
           <Circle num={psychicNumber} title="Psychic Number" />
           <Circle num={destinyNumber} title="Destiny Number" />
           <Circle num={singleDigitSum} title="Number's Value" />
          {/* <View style={styles.circleBox}>
            <Circle num={psychicNumber} />
            <Text style={styles.circleLabel}>Psychic Number</Text>
          </View>
          <View style={styles.circleBox}>
            <Circle num={destinyNumber} />
            <Text style={styles.circleLabel}>Destiny Number</Text>
          </View>
          <View style={styles.circleBox}>
            <Circle num={singleDigitSum} />
            <Text style={styles.circleLabel}>Number's Value</Text>
          </View> */}
        </View>
      </View>

      {/* COMPATIBILITY ANALYSIS BOX */}
      <View
        style={[
          styles.compatBox,
          isCompatible ? styles.greenBorder : styles.redBorder,
        ]}
      >
        <H2 text="Compatibility Analysis" style={styles.leftText} />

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
            {isCompatible ? 'Compatible Number' : 'Not Compatible'}
          </Text>
        </View>

        {/* COMPATIBLE VIEW */}
        {isCompatible ? (
          <>
            <H2
              text={`Excellent! Your mobile number ${mobileNumber} is perfectly compatible with your psychic number ${psychicNumber} & destiny number ${destinyNumber}.`}
              style={styles.goodMsg}
            />

            {/* COMPATIBLE INFO CARD */}
            <View style={styles.goodInfoCard}>
              <H2
                style={styles.goodInfoText}
                text="Your mobile number is fully aligned with your self (Psychic number) and your
                inner life (Destiny number). This perfect match brings a strong sense of balance
                and flow into your daily life. You may notice smoother communication, increased
                confidence, stronger relationships, and more positive results in both personal and
                professional areas. This number supports your journey of life and empowers you
                to move forward with clarity and purpose."
              />
            </View>

            {/* BENEFITS */}
            <View style={styles.benefitsCard}>
              <H2
                style={styles.benefitsTitle}
                text="Benefits of this number:"
              />

              {[
                'Enhances your natural vibrations and energy',
                'Supports personal and professional growth',
                'Brings positive communication and opportunities',
              ].map((item, index) => (
                <View key={index} style={styles.benefitRow}>
                  <Icon
                    name="check"
                    size={14}
                    color="#15803d"
                    style={styles.checkIcon}
                  />
                  <Text style={styles.benefitText}>{item}</Text>
                </View>
              ))}
            </View>
          </>
        ) : (
          <>
            <H2
              text={`Sum (${singleDigitSum}) doesn't match with your numerology profile. You are advised to choose a mobile number whose total (single-digit) comes to any of your lucky mobile number: ${commonFriendlyNumbers?.join(
                ', ',
              )}`}
              style={styles.badMsg}
            />

            {/* NOT COMPATIBLE EXPLANATION BOX */}
            <View style={styles.notCompatCard}>
              {isDestinyCompatible && !isPsychicCompatible && (
                <H2
                  style={styles.badInfoText}
                  text="This number aligns with your long-term goals and external achievements but
                      doesn’t fully support your self nature and emotional expression. You might face
                      conflicts, mood swings, or find it hard to communicate your true feelings. While
                      the number helps with progress and ambition, it may lack the emotional harmony
                      needed for personal peace. Choosing a number that aligns with both your inner
                      and outer energies could bring better balance and satisfaction."
                />
              )}

              {!isDestinyCompatible && isPsychicCompatible && (
                <H2
                  style={styles.badInfoText}
                  text="This mobile number resonates with your personality, instincts, and emotions,
                      offering comfort and personal connection. However, it may not provide the
                      energy needed to push you toward your larger goals and dreams. You might feel
                      emotionally settled but face obstacles in achieving long-term success or building
                      momentum in your career or personal growth. A number that supports both parts
                      of your journey can open more doors and create lasting progress."
                />
              )}

              {!isDestinyCompatible && !isPsychicCompatible && (
                <H2
                  style={styles.badInfoText}
                  text="This number is out of sync with both your inner self and your life path. As a
                      result, you may experience stress, unclear communication, missed opportunities,
                      or a feeling of being stuck or off-course. Hence, it is not considered lucky for you
                      and may affect your energy, communication, and personal progress. Changing to
                      a number that matches your personal numerology can bring more harmony,
                      confidence, and success into your life."
                />
              )}
            </View>

            <Button
              text="Find Compatible Numbers"
              onPress={() => navigation.navigate('MobileNewNumber')}
            />
          </>
        )}
      </View>

      <Warning text="Mobile number compatibility is based on numerological calculations with your psychic number & destiny number." />
    </Wrapper>
  );
};

export default MobileExistingResult;

const styles = StyleSheet.create({
  //gradient: { borderRadius: ms(5), paddingVertical: ms(15), paddingHorizontal: ms(15) },
  topBox: {
    borderRadius: ms(5),
  },
  topInfoText: {
    fontSize: fs.m,
    fontWeight: '500',
    color: Colors.white,
    lineHeight: 25,
    textAlign: 'justify',
    padding:ms(15),
  },
  mobileNumberText: {
    fontWeight: 'bold',
    color: '#3fff86ff',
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
  },

  benefitsCard: {
    backgroundColor: '#dcfce7',
    padding: moderateScale(15),
    borderRadius: moderateScale(10),
    elevation: 2,
    marginTop: moderateScale(10),
  },
  benefitsTitle: {
    color: '#15803d',
    fontSize: 20,
    textAlign: 'left',
    fontWeight: '600',
  },
  benefitRow: {
    marginTop: ms(20),
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkIcon: { marginRight: 10 },
  benefitText: {
    color: '#15803d',
    fontSize: 11,
    fontWeight: '400',
  },

  badMsg: {
    color: '#dc2626',
    fontSize: 11,
    textAlign: 'center',
    marginTop: ms(20),
    fontWeight: '400',
    lineHeight: 18,
  },

  notCompatCard: {
    backgroundColor: '#fee2e2',
    padding: moderateScale(15),
    borderRadius: moderateScale(10),
    elevation: 2,
    marginTop: moderateScale(10),
  },
  badInfoText: {
    color: '#b91c1c',
    fontSize: 14,
    textAlign: 'justify',
    fontWeight: '500',
    lineHeight: 18,
  },
});
