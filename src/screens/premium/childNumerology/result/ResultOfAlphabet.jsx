import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Wrapper from '../../../Wrapper';
import { LuckyLatters, PremiumText } from '../../../../common/input';
import { H2, Para } from '../../../../common/TestTag';
import { ms } from 'react-native-size-matters';
import {
  LuckyAndAvoid,
  Warning,
} from '../../../../common/UsingChaldeanSystemDisclaimer';
import CommonCard from '../../../../common/commonCard';
import CommonBox from '../../../../common/commonBox';
import { Colors } from '../../../../common/color';
import { formatDate } from '../../../../utils/dateCalculationFunction';

const ResultOfAlphabet = ({ route }) => {
  let data = route.params.data;
  let luckyLetters = data?.luckyLetters;
  let unluckyLetters = data?.unluckyLetters;
  const { dob } = route.params;
  return (
    <Wrapper>
      <PremiumText
        text={`Based on the date of birth: ${formatDate(
          dob,
        )}, here are the lucky and unlucky letters for your baby.`}
      />

      {/* Lucky Letters Section */}
      {luckyLetters.length > 0 && (
        <CommonCard text="Lucky Letters">
          {/* <H2 text="Lucky Letters" /> */}
          <Para text="These letters are fortunate for your baby and can bring positive energy. Consider using these letters when choosing names, as they align well with your baby's numerological profile." />

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'flex-start',
              flexWrap: 'wrap',
            }}
          >
            {luckyLetters?.map((ele, index) => (
              <LuckyLatters
                l={ele}
                key={index}
                b="#eeffeeff"
                c={Colors.textGreen700}
                //c="#2c962cff"
                //bc="#50fc50ff"
                bc={Colors.borderGreen200}
              />
            ))}
          </View>

          <CommonBox
            backgroundColor={Colors.bgGreen50}
            borderColor={Colors.borderGreen200}
          >
            <LuckyAndAvoid
              hc={Colors.textGreen700}
              h="How to use Lucky Letters:"
              i="✓"
              c={Colors.textGreen700}
              t={[
                "Start your baby's name with these letters for maximum benefit",
                'Use these letters prominently in the name',
                "These letters can enhance positive vibrations in your child's life",
              ]}
            />
          </CommonBox>
        </CommonCard>
      )}

      {/* Unlucky Letters Section */}
      {unluckyLetters.length > 0 && (
        <CommonCard text="Letters to Avoid">
          {/* <H2 text="Letters to Avoid" /> */}
          <Para text="These letters may not be favorable for your baby and could create challenges. It's recommended to avoid or minimize the use of these letters in your baby's name." />

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'flex-start',
              flexWrap: 'wrap',
            }}
          >
            {unluckyLetters?.map((ele, index) => (
              <LuckyLatters
                l={ele}
                key={index}
                b="#ffececff"
                c={Colors.textRed700}
                //c="#be0000ff"
                //bc="#ff8686ff"
                bc={Colors.borderRed200}
              />
            ))}
          </View>

          <CommonBox
            backgroundColor={Colors.bgRed50}
            borderColor={Colors.borderRed200}
          >
            <LuckyAndAvoid
              hc={Colors.textRed700}
              h="Why avoid these letters:"
              i="x"
              c={Colors.textRed700}
              t={[
                'These letters may create energetic conflicts',
                'Could lead to delays or challenges in life',
                "May not align with your baby's natural vibrations",
              ]}
            />
          </CommonBox>
        </CommonCard>
      )}

      <Warning
        text={` Lucky letters are based on numerological calculations derived from your baby's date of birth.\n\nWhile these guidelines can be helpful, remember that the love and intention behind choosing a name are equally important. Use this information as guidance while making a decision that feels right for your family.`}
      />
    </Wrapper>
  );
};

export default ResultOfAlphabet;

const styles = StyleSheet.create({});
