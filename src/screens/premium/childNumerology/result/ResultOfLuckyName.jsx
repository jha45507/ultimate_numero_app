import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Wrapper from '../../../Wrapper';
import { Circle, PremiumText } from '../../../../common/input';
import { moderateScale, ms } from 'react-native-size-matters';
import { fs } from '../../../../common/fontSize';
import { H2, Para } from '../../../../common/TestTag';
import Icon from '../../../../common/icons';
import { formatDate } from '../../../../utils/dateCalculationFunction';
import CommonCard from '../../../../common/commonCard';
import CommonBox from '../../../../common/commonBox';
import { Colors } from '../../../../common/color';
import HealthCard from '../../../../common/healthCard';

const ResultOfLuckyName = ({ route }) => {
  const data = route?.params?.data || [];
  const { dob } = route.params;

  const compatibleNames = data.filter(
    item => item.isCompatible && item.isFirstLetterLucky,
  );
  const semiCompatibleNames = data.filter(
    item => item.isCompatible && !item.isFirstLetterLucky,
  );
  const psychicNumber = data[0]?.psychicNumber || 0;
  const destinyNumber = data[0]?.destinyNumber || 0;
  return (
    <Wrapper>
      <PremiumText
        text={`We've analyzed the names based on your baby's birth date: ${formatDate(
          dob,
        )}`}
      />

      {/* Numerological Analysis */}
      <CommonCard>
        {/* CIRCLE BOXES */}
        <H2 text={'Numerological Analysis'} style={styles.centerText} />
        <View style={styles.circleRow}>
          <Circle num={psychicNumber} title="Psychic Number" />
          <Circle num={destinyNumber} title="Destiny Number" />
        </View>
      </CommonCard>

      {/* Compatible Names */}
      {compatibleNames.length > 0 ? (
        <CommonBox heading={'Compatible Names'}>
          <Para text="These names are compatible with both the psychic and destiny numbers of your baby:" />
          {compatibleNames.map((ele, index) => (
            <HealthCard
              key={index}
              backgroundColor={Colors.bgGreen50}
              iconType="Ionicons"
              iconName="checkmark-circle"
              iconColor={Colors.textGreen600}
              subtitleFontSize={moderateScale(10)}
              subtitleFontWeight="400"
              title={ele.name}
              subtitle={
                'The name is compatible with both the psychic and destiny numbers.'
              }
              titleColor={Colors.textGreen700}
              subtitleColor={Colors.textGreen700}
              iconSize={25}
              titleFontWeight="500"
            />
          ))}
        </CommonBox>
      ) : (
        <CommonBox heading={'No Compatible Names Found'}>
          <Para text="Unfortunately, none of the provided names are compatible with your baby's numerological profile." />
        </CommonBox>
      )}

      {/* Unlucky Starting Letters */}
      {semiCompatibleNames.length > 0 && (
        <CommonBox heading={'Names with Unlucky Starting Letters'}>
          <Para text="These names are compatible but start with letters that may not be ideal for your baby's numerological profile:" />
          {semiCompatibleNames.map((ele, index) => (
            <HealthCard
              key={index}
              backgroundColor={Colors.bgOrange50}
              iconType="Ionicons"
              iconName="warning-outline"
              iconColor={Colors.textOrange600}
              subtitleFontSize={moderateScale(10)}
              subtitleFontWeight="400"
              title={ele.name}
              subtitle={
                'The name is compatible but starts with an unlucky letter.'
              }
              titleColor={Colors.textOrange600}
              subtitleColor={Colors.textOrange600}
              iconSize={25}
              titleFontWeight="500"
            />
          ))}
        </CommonBox>
        // ) : (
        //  <CommonBox heading={"Names with Unlucky Starting Letters"} >
        //         <Para text="There are no compatible names with unlucky starting letters." />
        //  </CommonBox>
      )}
      <CommonBox>
        <Para style={{textAlign:'center',fontWeight:'500'}} text={`Total Names Analyzed: ${data?.length} | Compatible Names: ${compatibleNames?.length}`}/>
     </CommonBox>
    </Wrapper>
  );
};
export default ResultOfLuckyName;

const styles = StyleSheet.create({
  centerText: {
    textAlign: 'center',
  },
  circleRow: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    marginTop: moderateScale(20),
  },
});


