import React from 'react';
import { StyleSheet, Text, View, FlatList } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { moderateScale, ms, scale } from 'react-native-size-matters';
import Wrapper from '../../Wrapper';
import { Circle, PremiumText } from '../../../common/input';
import { fs } from '../../../common/fontSize';
import { H2, Para } from '../../../common/TestTag';
import { findAddedLetters } from '../../../utils/helper';
import { formatDate } from 'date-fns';
import CommonCard from '../../../common/commonCard';
import { Colors } from '../../../common/color';
import CommonBox from '../../../common/commonBox';
import { Warning } from '../../../common/UsingChaldeanSystemDisclaimer';

const NameCorrectionResult = ({ route }) => {
  const data = route?.params?.data || {};
  console.log(route?.params?.data);
  const { dob } = route.params;
  console.log('Check-dob', dob);

  const isCompatible = data?.isCompatible || false;
  //const suggestions = data?.suggestions || {};
  const psychicNumber = data?.psychicNumber || 0;
  const destinyNumber = data?.destinyNumber || 0;
  const name = data?.name || '';
  //const nameNumber =data?.nameNumber || 0;
  const isFirstLetterLucky = data?.isFirstLetterLucky || false;

  const suggestions = data?.suggestions || [];

  const formatDate = date => {
    date = new Date(date);
    const options = { day: '2-digit', month: 'short', year: 'numeric' };
    return date.toLocaleDateString('en-GB', options);
  };

  // ✅ Make sure findAddedLetters is a function, not a boolean
  // const findAddedLetters =
  //     typeof data?.findAddedLetters === 'function'
  //         ? data.findAddedLetters
  //         : () => ({});

  // if (isCompatible || Object.keys(suggestions).length === 0) return null;

  return (
    <Wrapper>
      <PremiumText
        text={`We've analyzed your name based on your birth date: ${formatDate(
          dob,
        )}`}
      />

      <CommonCard text={'Your Numerlology Profile'}>
        {/* CIRCLE BOXES */}
        <View style={styles.circleRow}>
          <Circle num={data?.nameNumber} title="Name Number" />
          <Circle num={psychicNumber} title="Psychic Number" />
          <Circle num={destinyNumber} title="Destiny Number" />
        </View>
      </CommonCard>

      {/* Compatibility Result */}
      <CommonBox heading={'Name Compatibility Analysis'}>
        {isCompatible ? (
          <CommonCard backgroundColor={Colors.bgGreen50}>
            <H2 text={name} style={{ color: Colors.textGreen800 }} />
            <H2
              style={{
                color: Colors.textGreen700,
                textAlign: 'justify',
                fontSize: 15,
                fontWeight: '400',
                marginTop: ms(10),
              }}
              text={`Congratulations! Your name is perfectly compatible with your date of birth.`}
            />

            <>
              {!isFirstLetterLucky ? (
                <Warning
                  showIcon={false}
                  title="NOTE:"
                  text={` Although name vibrate nicely with your Psychic number and Destiny Number , the first alphabet of your name does not vibrate nicely with your psychic number. Hence, it might bring some struggle in your life.`}
                />
              ) : (
                <H2
                  style={{
                    color: Colors.textGreen700,
                    textAlign: 'justify',
                    fontSize: 15,
                    fontWeight: '400',
                    marginTop: ms(10),
                  }}
                  text={`Your name vibrates harmoniously with both your psychic and destiny numbers, creating a balanced energy flow throughout your life.`}
                />
              )}
            </>
          </CommonCard>
        ) : (
          <CommonCard backgroundColor={Colors.bgOrange50}>
            <H2 text={name} style={{ color: Colors.textOrange600 }} />
            <H2
              style={{
                color: Colors.textOrange500,
                textAlign: 'justify',
                fontSize: 15,
                fontWeight: '400',
                marginTop: ms(10),
              }}
              text={`Your name is not fully aligned with your numerological profile.\n\nThis misalignment may be causing subtle blockages or challenges in your life path. Consider the correction suggestions below.`}
            />
          </CommonCard>
        )}
      </CommonBox>

      {/* Suggestions Section */}
      {!isCompatible && Object.keys(suggestions).length > 0 && (
        <CommonBox heading={'Name Correction Suggestions'}>
          <H2
            style={{
              color: Colors.text,
              textAlign: 'justify',
              fontSize: 15,
              fontWeight: '500',
              marginTop: ms(10),
            }}
            text={`Consider these name variations that better align with your numerological profile:`}
          />
          {Object.entries(suggestions).map(([nameNumber, namesList]) => (
            <View key={nameNumber}>
              <View
                style={{
                  flexDirection: 'row',
                  paddingTop: 10,
                  alignItems: 'center',
                }}
              >
                <Circle num={parseInt(nameNumber)} />
                <H2
                  text={`Name Number ${nameNumber}`}
                  style={{ paddingHorizontal: 20, textAlign: 'center' }}
                />
              </View>

              {namesList.map((suggestion, index) => (
                <CommonCard key={index} backgroundColor={Colors.bgBlue50}>
                  <H2
                    text={suggestion.newName}
                    style={{ color: Colors.textBlue800 }}
                  />
                  <H2
                    style={{
                      color: Colors.textBlue800,
                      textAlign: 'justify',
                      fontSize: 15,
                      fontWeight: '400',
                      marginTop: ms(10),
                    }}
                    text={
                      nameNumber === psychicNumber.toString()
                        ? 'Aligns with your psychic number'
                        : nameNumber === destinyNumber.toString()
                        ? 'Aligns with your destiny number'
                        : `Recommended name number ${nameNumber}`
                    }
                  />
                  {Object.keys(suggestion.addedLetters).map((part, idx) => (
                    <H2
                      style={{
                        color: Colors.textBlue700,
                        textAlign: 'justify',
                        fontSize: 15,
                        fontWeight: '400',
                        marginTop: ms(5),
                      }}
                      text={`Added Letters (in ${part} name): ${suggestion.addedLetters[
                        part
                      ].join(', ')}`}
                    />
                  ))}
                </CommonCard>
              ))}
            </View>
          ))}

          <H2
            style={{
              color: Colors.text,
              textAlign: 'left',
              fontSize: 15,
              fontWeight: '500',
              marginTop: ms(10),
            }}
            text={`These suggestions maintain the essence of your original name while creating better numerological harmony.`}
          />
        </CommonBox>
      )}
    </Wrapper>
  );
};

export default NameCorrectionResult;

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
