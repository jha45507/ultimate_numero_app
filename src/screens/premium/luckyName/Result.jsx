import React from 'react';
import { StyleSheet,View } from 'react-native';
import { moderateScale, ms } from 'react-native-size-matters';
import Wrapper from '../../Wrapper';
import { Circle, PremiumText } from '../../../common/input';
import CommonCard from '../../../common/commonCard';
import { H2, Para } from '../../../common/TestTag';
import { formatDate } from '../../../utils/dateCalculationFunction';
import CommonBox from '../../../common/commonBox';
import HealthCard from '../../../common/healthCard';
import { Colors } from '../../../common/color';

const LuckyNameResult = ({ route }) => {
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
        text={`Based on the date of birth provided, we've analyzed the potential names against numerological compatibility: ${formatDate(
          dob,
        )}`}
      />

      {/* Numerological Analysis */}
      <CommonCard>
        {/* CIRCLE BOXES */}
          <H2 text={'Numerlology Analysis'} style={styles.centerText} />
        <View style={styles.circleRow}>
          <Circle num={psychicNumber} title="Psychic Number" />
          <Circle num={destinyNumber} title="Destiny Number" />
        </View>
      </CommonCard>

      {/* Compatible Names */}
      {compatibleNames?.length > 0 ? (
        <CommonBox heading={'Compatible Names'}>
          <Para style={{marginVertical:moderateScale(0)}} text="These names are compatible with both the psychic and destiny numbers:" />
          {compatibleNames?.map((ele, index) => (
            <HealthCard
              key={index}
              backgroundColor={Colors.bgGreen50}
              iconType="Ionicons"
              iconName="checkmark-circle"
              iconColor={Colors.textGreen600}
              subtitleFontSize={moderateScale(11)}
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
          <Para text="Unfortunately, none of the provided names are compatible." />
        </CommonBox>
      )}

      {/* Not Compatible Names */}
      {semiCompatibleNames?.length > 0 && (
        <CommonBox heading={'Names with Unlucky Starting Letters'}>
          <Para style={{marginVertical:moderateScale(0)}} text="These names are compatible but start with letters that may not be ideal for your numerological profile:" />
          {semiCompatibleNames?.map((ele, index) => (
            <HealthCard
              key={index}
              backgroundColor={Colors.bgOrange50}
              iconType="Ionicons"
              iconName="warning-outline"
              iconColor={Colors.textOrange600}
              subtitleFontSize={moderateScale(11)}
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
       
      )}
     <CommonBox>
        <Para style={{textAlign:'center',fontWeight:'500'}} text={`Total Names Analyzed: ${data?.length} | Compatible Names: ${compatibleNames?.length}`}/>
     </CommonBox>
    </Wrapper>
  );
};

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

export default LuckyNameResult;
