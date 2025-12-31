import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Wrapper from '../../../Wrapper';
import { Circle, PremiumText } from '../../../../common/input';
import { H2, Para } from '../../../../common/TestTag';
import { moderateScale, ms } from 'react-native-size-matters';
import { fs } from '../../../../common/fontSize';
import Icon from '../../../../common/icons';
import { Colors } from '../../../../common/color';
import { Warning } from '../../../../common/UsingChaldeanSystemDisclaimer';
import { formatDate } from '../../../../utils/dateCalculationFunction';
import CommonCard from '../../../../common/commonCard';
import CommonBox from '../../../../common/commonBox';
const ResultOfCareerGuidance = ({ route }) => {
  const data = route?.params?.data ?? {};
  const { name } = route.params ?? '';
  const { dob } = route.params;
  console.log('Check-dob', dob);

  const destinyNumber = data?.destinyNumber || 0;
  const title = data?.title ?? '';
  const governedby = data?.governedby ?? '';
  const description = Array.isArray(data?.description) ? data.description : [];
  const careers = Array.isArray(data?.careers) ? data.careers : [];

  const firstName = name.split(' ')[0];
  const formattedName = firstName
    ? firstName.charAt(0).toUpperCase() + firstName.slice(1)
    : '';

  return (
    <Wrapper>
      <PremiumText
        text={`Based on the date of birth: ${formatDate(
          dob,
        )}, here's ${formattedName}'s personalized career guidance.`}
      />

      {/* Destiny Number Display */}
      <CommonCard
        text="Your Destiny Number"
        containerStyle={styles.centerAlign}
      >
        <Circle num={destinyNumber} title="Destiny Number" />
        <H2 text={title} style={styles.title} />
        <View style={styles.governView}>
          <Para text={'Governed by '} />
          <Para text={governedby} style={styles.fontWeight} />
        </View>
      </CommonCard>

      {/* Personality Profile */}
      <CommonBox heading={`${formattedName}'s Professional Profile`}>
        {Array.isArray(description) && (
          <>
            {description?.map((point, index) => (
              <View
                key={index}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  paddingHorizontal: 10,
                }}
              >
                <Icon
                  type="FontAwesome"
                  name="check"
                  size={20}
                  color={Colors.textGreen500}
                  style={{ marginRight: 10 }}
                />
                <Para text={point?.replace('He/She', formattedName)} />
              </View>
            ))}
          </>
        )}
      </CommonBox>

      {/* Career Recommendations */}
      <CommonBox heading={'Recommended Career Paths for You'}>
        <Para
          text={`Based on your destiny number ${destinyNumber}, these career paths will align with your natural talents and bring professional fulfillment:`}
        />
        {careers?.map((career, index) => (
          <CommonCard key={index} backgroundColor={Colors.bgGreen50}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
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
                style={{
                  color: Colors.textGreen800,
                  fontSize: fs.sm,
                  fontWeight: '700',
                }}
              />
            </View>
            <Para
              style={{
                color: Colors.textGreen700,
              }}
              text={`This career path aligns perfectly with your destiny number ${destinyNumber} characteristics.`}
            />
          </CommonCard>
        ))}
      </CommonBox>

      <Warning
        text={`${' '}Career guidance is based on numerological analysis of your destiny number.\n\nWhile Destiny Number provides incredible insights, these are suggestive options, not limitations. Your unique passions, talents, and personal experiences also shape his/her ideal career. Use this as a guide to explore paths that truly ignite your child's spirit!`}
      />
    </Wrapper>
  );
};

export default ResultOfCareerGuidance;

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

// const ResultOfCareerGuidance = ({ route }) => {
//     // let data = route.params.data
//     // console.log(route.params.data)
//     const data = route?.params?.data ?? {};

//   const destinyNumber = typeof data.destinyNumber === 'number' ? data.destinyNumber : 0;

//   const title = typeof data.title === 'string' && data.title.trim() ? data.title : '—';

//   const governedby = typeof data.governedby === 'string' && data.governedby.trim() ? data.governedby : '—';

//   const description = safeArray(data.description);
//   const careers = safeArray(data.careers);
//     return (
//         <Wrapper>
//             <PremiumText text={`Based on the date of birth: ${formatDate(dob)}, here's Rahul 's personalized career guidance.`} />
//             <View style={{ elevation: 4, backgroundColor: 'white', borderRadius: ms(5) }}>
//                 <Circle num={data?.destinyNumber} />
//                 <Para text="Destiny Number" style={{ textAlign: 'center' }} />
//                 <H1 text={data?.title} style={{ textAlign: 'center' }} />
//                 <Para text={`Governed by Mars`} style={{ textAlign: 'center', marginTop: -ms(10) }} />
//             </View>
//             <View style={{ elevation: 4, backgroundColor: 'white', borderRadius: ms(5), marginTop: ms(20), padding: ms(15) }}>
//                 <H2 text="Rahul's Professional Profile" />
//                 {data?.description?.map((ele) =>
//                     <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
//                         <Text style={{ color: 'green', fontWeight: '900', fontSize: fs.sl }}>✓</Text>
//                         <View style={{ flex: 1, marginLeft: moderateScale(15) }}>
//                             <Para text={ele} />
//                         </View>
//                     </View>
//                 )}
//             </View>
//             <View style={{ elevation: 4, backgroundColor: 'white', borderRadius: ms(5), marginTop: ms(20), padding: ms(15) }}>
//                 <H2 text="Recommended Career Paths for Rahul" />
//                 <Para text={`Based on your destiny number ${data?.destinyNumber}, these career paths will align with your natural talents and bring professional fulfillment:`} />
//                 {data?.careers?.map((ele) =>
//                     <View style={{ borderRadius: ms(5) }}>
//                         <LinearGradient
//                             colors={["#b8ffb8ff", "#eaffeaff"]}
//                             start={{ x: 1, y: 0 }}
//                             end={{ x: 0, y: 1 }}
//                             style={{ padding: ms(20), marginBottom: ms(25), borderColor: "#3fff69ff", borderWidth: 0.5, borderRadius: ms(5) }}
//                         >
//                             <View style={{ flexDirection: 'row' }}>
//                                 <Icon color="green" name="dot-fill" size={ms(20)} type="Octicons" />
//                                 <Text style={{ marginLeft: ms(15), fontSize: fs.sl, fontWeight: 500, color: "#1e6807ff" }}>{ele}</Text>
//                             </View>
//                             <Para text={`This career path aligns perfectly with your destiny number ${data?.destinyNumber} character`} />
//                         </LinearGradient>
//                     </View>
//                 )}
//             </View>
//             <Warning text={`Career guidance is based on numerological analysis of your destiny number.\n\nWhile Destiny Number provides incredible insights, these are suggestive options, not limitations. His/her unique passions, talents, and personal experiences also shape his/her ideal career. Use this as a guide to explore paths that truly ignite your child's spirit!`} />
//         </Wrapper>
//     )
// }

// export default ResultOfCareerGuidance

// const styles = StyleSheet.create({})
