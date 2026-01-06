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

      {/* 
            <View style={styles.card}>
                <H2 text="Compatible Names" style={{ marginVertical: ms(10) }} />
                <Para text="These names are compatible with both the psychic and destiny numbers of your baby:" />

                {compatibleNames.length > 0 ? (
                    compatibleNames.map((ele, idx) => (
                        <NameCard
                            key={idx}
                            name={ele.name}
                            color="#49d11fff"
                            bgColor="#ccffcbff"
                            borderColor="green"
                            icon="done"
                            iconType="MaterialIcons"
                            description="The name is compatible with both the psychic and destiny numbers."
                        />
                    ))
                ) : (
                    <Para text="Unfortunately, none of the provided names are compatible with your baby's numerological profile." />
                )}
            </View> */}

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

      {/* <View style={styles.card}>
                <H2 text="Names with Unlucky Starting Letters" style={{ marginVertical: ms(10) }} />
                <Para text="These names are compatible but start with letters that may not be ideal for your baby's numerological profile:" />

                {semiCompatibleNames.length > 0 ? (
                    semiCompatibleNames.map((ele, idx) => (
                        <NameCard
                            key={idx}
                            name={ele.name}
                            color="#ffd000ff"
                            bgColor="#feffabff"
                            borderColor="#ffd000ff"
                            icon="warning-outline"
                            iconType="Ionicons"
                            description="The name is compatible but starts with an unlucky letter."
                        />
                    ))
                ) : (
                    <Para text="There are no compatible names with unlucky starting letters." />
                )}
            </View> */}
    </Wrapper>
  );
};

const NameCard = ({
  name,
  color,
  bgColor,
  borderColor,
  icon,
  iconType,
  description,
}) => (
  <View style={styles.nameWrapper}>
    <View
      style={[styles.nameContainer, { borderColor, backgroundColor: bgColor }]}
    >
      <View style={styles.nameRow}>
        <View style={[styles.iconCircle, { backgroundColor: color }]}>
          <Icon color="white" name={icon} size={ms(18)} type={iconType} />
        </View>
        <Text style={styles.nameText}>{name}</Text>
      </View>
      <Para text={description} />
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    marginTop: moderateScale(20),
    elevation: 2,
    backgroundColor: 'white',
    paddingBottom: ms(10),
    paddingHorizontal: ms(10),
    borderRadius: ms(10),
  },
  centerText: {
    //marginVertical: ms(10),
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  numBlock: {
    alignItems: 'center',
  },
  numLabel: {
    fontSize: fs.sm,
    fontWeight: '500',
    marginTop: ms(5),
  },
  nameWrapper: {
    paddingVertical: ms(20),
    paddingHorizontal: ms(10),
  },
  nameContainer: {
    borderWidth: 0.5,
    borderRadius: ms(10),
    paddingHorizontal: ms(10),
    paddingTop: ms(10),
    justifyContent: 'center',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    borderRadius: ms(25),
    width: ms(25),
    height: ms(25),
    alignItems: 'center',
    justifyContent: 'center',
  },
  nameText: {
    marginLeft: ms(10),
    fontSize: fs.xl,
  },
  circleRow: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    marginTop: moderateScale(20),
  },
});

export default ResultOfLuckyName;
