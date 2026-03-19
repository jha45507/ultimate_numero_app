import { StyleSheet, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import Wrapper from '../../Wrapper';
import { Circle, PremiumText } from '../../../common/input';
import { H2, Para } from '../../../common/TestTag';
import { fs } from '../../../common/fontSize';
import { Colors } from '../../../common/color';
import { Warning } from '../../../common/UsingChaldeanSystemDisclaimer';
import { moderateScale, ms } from 'react-native-size-matters';
import { useSelector } from 'react-redux';
import { selectNumeroInsights } from '../../../store/numeroInsightsSlice';
import { selectUser } from '../../../store/userSlice';
import { formatDate } from '../../../utils/dateCalculationFunction';
import axios from 'axios';
import { API } from '@env';
import CommonCard from '../../../common/commonCard';
import CommonBox from '../../../common/commonBox';
import Icon from '../../../common/icons';

const CareerGuidanceResult = ({route}) => {
  //const insights = useSelector(selectNumeroInsights);
  const user = useSelector(selectUser);
  // const dob = insights?.dob || '';
  const name = user?.fullName || '';
  //const [careerData, setCareerData] = useState({});
  const {dob} = route.params || {};
  const careerData = route?.params?.data || {};

  // useEffect(() => {
  //   const fetchCareerData = async () => {
  //     try {
  //       const { data } = await axios.get(`${API}careers/dob/${dob}`);
  //       if (data?.success) {
  //         setCareerData(data?.data || {});
  //       } else {
  //         setCareerData({});
  //       }
  //     } catch (error) {
  //       console.error('Error fetching career data:', error);
  //       setCareerData({});
  //     }
  //   };
  //   fetchCareerData();
  // }, [dob, name]);

  const firstName = name.split(' ')[0];
  const formattedName = firstName
    ? firstName.charAt(0).toUpperCase() + firstName.slice(1)
    : '';

  return (
    <Wrapper>
      <PremiumText
        text={`Based on the date of birth: ${formatDate(
          dob,
        )}, here's your personalized career guidance.`}
      />

      {/* Destiny Number Display */}
      <CommonCard
        text="Your Destiny Number"
        containerStyle={styles.centerAlign}
      >
        <Circle num={careerData?.destinyNumber} title="Destiny Number" />
        <H2 text={careerData?.title} style={styles.title} />
        <View style={styles.governView}>
          <Para text={'Governed by '} />
          <Para text={careerData?.governedby} style={styles.fontWeight} />
        </View>
      </CommonCard>

      {/* Personality Profile */}
      <CommonBox heading={'Your Professional Profile'}>
        {Array.isArray(careerData?.description) && (
          <>
            {careerData?.description?.map((point, index) => (
              <View
                key={index}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  width:'95%'
                  //justifyContent: 'center',
                  //paddingHorizontal: 10,
                }}
              >
                <Icon
                  type="FontAwesome"
                  name="check"
                  size={20}
                  color={Colors.textGreen500}
                  style={{ marginRight: 10 }}
                />
                <Para text={point?.replace('He/She', formattedName).replace("he/she", formattedName.toLowerCase())} />
              </View>
            ))}
          </>
        )}
      </CommonBox>

      {/* Career Recommendations */}
      <CommonBox heading={'Recommended Career Paths for You'}>
        <Para
          text={`Based on your destiny number ${careerData?.destinyNumber}, these career paths will align with your natural talents and bring professional fulfillment:`}
        />
        {careerData?.careers?.map((career, index) => (
          <CommonCard key={index} backgroundColor={Colors.bgGreen50}>
            <View style={{ flexDirection: 'row', alignItems: 'center',width:'95%' }}>
              <View
                style={{
                  width: moderateScale(12),
                  height: moderateScale(12),
                  borderRadius: 40,
                  backgroundColor: Colors.textGreen500,
                  marginRight: ms(10),
                }}
              ></View>
              <H2
                text={career}
                style={{ color: Colors.textGreen800, fontSize: fs.sm,fontWeight:'700' }}
              />
            </View>
            {/* <Para
              style={{
                color: Colors.textGreen700,
              }}
              text={`This career path aligns perfectly with your destiny number ${careerData?.destinyNumber} characteristics.`}
            /> */}
          </CommonCard>
        ))}
      </CommonBox>

      <Warning
        text={`${' '}Career guidance is based on numerological analysis of your destiny number.\n\nWhile Destiny Number provides incredible insights, these are suggestive options, not limitations. Your unique passions, talents, and personal experiences also shape his/her ideal career. Use this as a guide to explore paths that truly ignite your spirit!`}
      />
    </Wrapper>
  );
};

export default CareerGuidanceResult;

const styles = StyleSheet.create({
  centerText: { textAlign: 'center' },
  centerAlign: { alignItems: 'center' },
  title: {
    textAlign: 'center',
    paddingTop: ms(20),
    fontSize: fs.l,
  },
  governView: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  fontWeight: {
    fontWeight: '700',
  },
});
