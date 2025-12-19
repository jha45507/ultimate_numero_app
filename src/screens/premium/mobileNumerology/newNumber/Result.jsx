import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Button, Circle } from '../../../../common/input';
import { H2 } from '../../../../common/TestTag';
import { moderateScale, ms, scale } from 'react-native-size-matters';
import Wrapper from '../../../Wrapper';
import { Colors } from '../../../../common/color';
import { fs } from '../../../../common/fontSize';
// import Icon from 'react-native-vector-icons/FontAwesome';

import { Warning } from '../../../../common/UsingChaldeanSystemDisclaimer';
import Icon from '../../../../common/icons';
import GradientInfoBox from '../../../../common/gradientInfoBox';

const MobileNewResult = ({ route, navigation }) => {
  const data = route?.params?.data || [];
  console.log('Received Data: ', data);
  // const firstItem = data[0] || {};

  const psychicNumber = data[0]?.psychicNumber || 0;
  const destinyNumber = data[0]?.destinyNumber || 0;

  const compatibleNumbers = data.filter(result => result.isCompatible);
  const incompatibleNumbers = data.filter(result => !result.isCompatible);

  return (
    <Wrapper>
      {/* TOP BOX */}
      {/* <View style={styles.topBox}>
        <Text style={styles.topInfoText}>
          Here's the analysis of your potential mobile numbers based on your
          psychic number {psychicNumber} and destiny number {destinyNumber}.
          
        </Text>
      </View> */}
      <GradientInfoBox
        text={`Here's the analysis of your potential mobile numbers based on your psychic number ${psychicNumber} and destiny number ${destinyNumber}.`}
      />

      <View style={[styles.calcBox, { marginTop: moderateScale(10) }]}>
        <H2 text="Your Numerological Profile" style={styles.centerText} />

        {/* CIRCLE BOXES */}
        <View style={styles.circleRow}>
          <View style={styles.circleBox}>
            <Circle num={psychicNumber} />
            <Text style={styles.circleLabel}>Your Psychic Number</Text>
          </View>
          <View style={styles.circleBox}>
            <Circle num={destinyNumber} />
            <Text style={styles.circleLabel}>Your Destiny Number</Text>
          </View>
        </View>
      </View>

      {/* Compatible Numbers */}
      {compatibleNumbers.length > 0 && (
        <View style={styles.calcBox}>
          <H2 text="Compatible Numbers" style={styles.centerText} />

          <Text style={styles.topInfoText}>
            These numbers are perfectly compatible with your psychic number and
            destiny number and will enhance your energy:
          </Text>

          {compatibleNumbers.map((result, index) => (
            <View
              style={[
                styles.compatBox,
                //  isCompatible ? styles.greenBorder : styles.redBorder,
                styles.greenBorder,
              ]}
            >
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View style={styles.greenDot}></View>

                  <Text style={[styles.statusText, styles.statusGreen]}>
                    {result?.mobileNumber}
                  </Text>
                </View>

                <View>
                  <View style={[styles.statusBox, styles.greenBG2]}>
                    <Icon
                      name="check"
                      type="FontAwesome"
                      size={ms(12)}
                      color="#166534"
                      style={styles.iconMargin}
                    />

                    <Text style={[styles.compatibleText, styles.statusGreen]}>
                      Compatible
                    </Text>
                  </View>
                </View>
              </View>

              <View style={styles.row}>
                {result?.digits.map((d, index) => (
                  <Text key={index} style={styles.number}>
                    {d}
                    {index !== result?.digits.length - 1 && (
                      <Text style={styles.plus}>
                        {'  '}+{'  '}
                      </Text>
                    )}
                  </Text>
                ))}

                <Text style={styles.plus}>{'   '}=</Text>
                <Text style={styles.number}>
                  {'   '}
                  {result?.totalSum}
                </Text>

                <H2
                  text={`Sum ${result?.singleDigitSum} matches your psychic and destiny number`}
                  style={styles.h2Calc}
                />
              </View>
            </View>
          ))}
        </View>
      )}

      {/* Incompatible Numbers */}
      {incompatibleNumbers.length > 0 && (
        <View style={styles.calcBox}>
          <H2 text="Numbers to Avoid" style={styles.centerText} />
          {incompatibleNumbers.map((result, index) => (
            <View style={[styles.compatBox, styles.redBorder]}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View style={styles.redDot}></View>

                  <Text style={[styles.statusText, styles.statusRed]}>
                    {result?.mobileNumber}
                  </Text>
                </View>

                <View>
                  <View style={[styles.statusBox, styles.redBG2]}>
                    <Icon
                      name="close"
                      type="FontAwesome"
                      size={ms(12)}
                      color="#991b1b"
                      style={styles.iconMargin}
                    />

                    <Text style={[styles.compatibleText, styles.statusRed]}>
                      Not Compatible
                    </Text>
                  </View>
                </View>
              </View>

              <View style={[styles.row, { backgroundColor: '#fcf9f9ff' }]}>
                {result?.digits.map((d, index) => (
                  <Text key={index} style={[styles.number, styles.statusRed]}>
                    {d}
                    {index !== result.digits.length - 1 && (
                      <Text style={styles.plus}>
                        {'  '}+{'  '}
                      </Text>
                    )}
                  </Text>
                ))}

                <Text style={styles.plus}>{'   '}=</Text>
                <Text style={[styles.number, styles.statusRed]}>
                  {'   '}
                  {result?.totalSum}
                </Text>

                <H2
                  text={`Sum (${
                    result?.singleDigitSum
                  }) doesn't match with your numerology profile. You are advised to choose a mobile number whose total (single-digit) comes to any of your lucky mobile number: ${result?.commonFriendlyNumbers?.join(
                    ', ',
                  )}`}
                  style={styles.badMsg}
                />
              </View>
              <View style={styles.notCompatCard}>
                {result.isDestinyCompatible && !result.isPsychicCompatible && (
                  <H2
                    style={styles.badInfoText}
                    text="This number aligns with your long-term goals and external achievements but
                          doesn't fully support your self nature and emotional expression. You might face
                          conflicts, mood swings, or find it hard to communicate your true feelings. While
                          the number helps with progress and ambition, it may lack the emotional harmony
                          needed for personal peace. Choosing a number that aligns with both your inner
                          and outer energies could bring better balance and satisfaction."
                  />
                )}
                {!result.isDestinyCompatible && result.isPsychicCompatible && (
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
                {!result.isDestinyCompatible && !result.isPsychicCompatible && (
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
            </View>
          ))}
        </View>
      )}

      <View style={{ marginTop: moderateScale(20) }}>
        <TouchableOpacity
          onPress={() => navigation.navigate('MobileNewNumber')}
          style={styles.addBtn}
        >
          <Text style={styles.addBtnText}>Try More Numbers</Text>
        </TouchableOpacity>
        <Button
          text="Back to Options"
          onPress={() => navigation.navigate('MobileNumerology')}
        />
      </View>

      <Warning text="Mobile number compatibility is based on numerological calculations with your psychic number & destiny number." />
    </Wrapper>
  );
};
export default MobileNewResult;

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
  centerText: { textAlign: 'left' },

  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: moderateScale(20),
    backgroundColor: '#f6fef8ff',
    elevation: 2,
    paddingHorizontal: ms(10),
    paddingVertical: ms(30),
    borderRadius: ms(10),
    shadowColor: Colors.black,
    shadowOpacity: 0.05,
    shadowRadius: 10,
    rowGap: ms(10),
  },
  number: {
    fontSize: scale(14),
    fontWeight: '700',
    color: '#15803d',
  },
  plus: {
    fontSize: scale(12),
    fontWeight: '400',
    color: 'grey',
    textAlign: 'center',
  },
  h2Calc: {
    textAlign: 'center',
    color: '#15803d',
    //marginTop: moderateScale(14),
    fontWeight: '400',
    fontSize: scale(12),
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

  statusBox: {
    borderRadius: ms(30),
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    paddingVertical: ms(5),
    paddingHorizontal: 10,
    //borderWidth: 1,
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
    fontSize: 18,
    fontWeight: '700',
  },
  compatibleText: {
    fontSize: 14,
    fontWeight: '500',
  },

  statusGreen: { color: '#166534' },
  statusRed: { color: '#991b1b' },
  iconMargin: {
    marginRight: 4,
  },

  badMsg: {
    color: '#dc2626',
    fontSize: 11,
    textAlign: 'center',
    //marginTop: ms(20),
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
  addBtn: {
    backgroundColor: '#f0f0f0',
    padding: moderateScale(10),
    borderRadius: 8,
    alignItems: 'center',
    marginTop: moderateScale(10),
    justifyContent: 'center',
  },
  addBtnText: {
    color: '#333',
    fontWeight: '500',
    fontSize: scale(12),
  },
  greenDot: {
    width: 12,
    height: 12,
    backgroundColor: '#22c55e',
    borderRadius: 40,
    marginRight: 10,
  },
  redDot: {
    width: 12,
    height: 12,
    backgroundColor: 'red',
    borderRadius: 40,
    marginRight: 10,
  },
});
