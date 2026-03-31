import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Button, Circle } from '../../../../common/input';
import { H2, Para } from '../../../../common/TestTag';
import { moderateScale, ms, scale } from 'react-native-size-matters';
import Wrapper from '../../../Wrapper';
import { Colors } from '../../../../common/color';
import { fs } from '../../../../common/fontSize';
import { Warning } from '../../../../common/UsingChaldeanSystemDisclaimer';
import Icon from '../../../../common/icons';
import GradientInfoBox from '../../../../common/gradientInfoBox';
import CommonButton from '../../../../common/commonBtn';
import GradientButton from '../../../../common/gradientBtn';
import CommonCard from '../../../../common/commonCard';
import CommonBox from '../../../../common/commonBox';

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
      <GradientInfoBox
        text={`Here's the analysis of your potential mobile numbers based on your psychic number ${psychicNumber} and destiny number ${destinyNumber}.`}
      />

      <CommonCard  text="Your Numerological Profile" style={styles.centerText}>
        {/* CIRCLE BOXES */}
        <View style={[styles.circleRow]}>  
          <Circle num={psychicNumber} title="Your Psychic Number" />
          <Circle num={destinyNumber} title="Your Destiny Number" />
        </View>
      </CommonCard>

     

      {/* Compatible Numbers */}
      {compatibleNumbers.length > 0 && (
        <CommonBox heading="Compatible Numbers">
          <Para style={{marginVertical:ms(0)}} text={"These numbers are perfectly compatible with your psychic number and destiny number and will enhance your energy:"}/>
          {compatibleNumbers.map((result, index) => (
            <View
            key={index}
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
                <View style={{ flexDirection: 'row',flexWrap: 'wrap',justifyContent: 'center',}}>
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
                </View>
                <Para text={`Reduced to single digit  =  ${result?.singleDigitSum || 0}`} style={{textAlign: 'center',color:Colors.textGreen700,marginVertical:moderateScale(5)}}/>

                <Para
                  text={`Sum ${result?.singleDigitSum} matches your psychic and destiny number`}
                  style={{color:Colors.textGreen700,textAlign:'center',marginVertical:moderateScale(0)}}
                />
              </View>
               <CommonCard backgroundColor={Colors.bgGreen100}>
                <Para style={{color:Colors.textGreen600}} text={`This number is fully aligned with your self (Psychic number) and your inner life (Destiny number). This perfect match brings a strong sense of balance and flow into your daily life. You may notice smoother communication, increased confidence, stronger relationships, and more positive results in both personal and professional areas. This number supports your journey of life and empowers you to move forward with clarity and purpose.`}/>
            </CommonCard>
            </View>
          ))}
        </CommonBox>
      )}

      {/* Incompatible Numbers */}
      {incompatibleNumbers.length > 0 && (
        <CommonBox heading="Numbers to Avoid">
          {/* <H2 text="Numbers to Avoid" style={styles.centerText} /> */}
          {incompatibleNumbers.map((result, index) => (
            <View key={index} style={[styles.compatBox, styles.redBorder]}>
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
                <View style={{ flexDirection: 'row',flexWrap: 'wrap',justifyContent: 'center',}}>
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
              </View>
                <Para
                  text={`Sum (${
                    result?.singleDigitSum
                  }) doesn't match with your numerology profile. You are advised to choose a mobile number whose total (single-digit) comes to any of your lucky mobile number: ${result?.commonFriendlyNumbers?.join(
                    ', ',
                  )}`}
                  style={styles.badMsg}
                />
              </View>
             <CommonCard backgroundColor={Colors.bgRed100} containerStyle={{paddingVertical:moderateScale(0)}}>
                {result.isDestinyCompatible && !result.isPsychicCompatible && (
                  <Para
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
                  <Para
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
                  <Para
                    style={styles.badInfoText}
                    text="This number is out of sync with both your inner self and your life path. As a
                          result, you may experience stress, unclear communication, missed opportunities,
                          or a feeling of being stuck or off-course. Hence, it is not considered lucky for you
                          and may affect your energy, communication, and personal progress. Changing to
                          a number that matches your personal numerology can bring more harmony,
                          confidence, and success into your life."
                  />
                )}
              </CommonCard>
            </View>
          ))}
        </CommonBox>
      )}

      <View style={{ marginTop: moderateScale(0) }}>
        <CommonButton
          title="Try More Numbers"
          onPress={() => navigation.navigate('MobileNewNumber')}
        />
        <GradientButton
        text="Back to Options"
        onPress={() => navigation.navigate('MobileNumerology')}
        width={'100%'}
        // fontWeight="bold"
        // fontSize={fs.sl}
        />
      </View>

      <Warning text=" Mobile number compatibility is based on numerological calculations with your psychic number & destiny number." />
    </Wrapper>
  );
};
export default MobileNewResult;

const styles = StyleSheet.create({
  calcBox: {
    elevation: 2,
    backgroundColor: 'white',
    padding: moderateScale(15),
    borderRadius: moderateScale(10),
    marginTop: moderateScale(20),
  },
  centerText: { textAlign: 'left' },
  row: {
    // flexDirection: 'row',
    // flexWrap: 'wrap',
    // justifyContent: 'center',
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
  circleRow: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    marginTop: moderateScale(20),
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
    color: Colors.textRed700,
    fontSize: ms(12),
    textAlign: 'center',
  },
  badInfoText: {
    color: Colors.textRed700,
    fontSize: ms(12),
    textAlign: 'justify',
    fontWeight: '500',
    lineHeight: 18,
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
