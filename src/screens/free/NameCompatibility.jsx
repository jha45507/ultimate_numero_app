import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Wrapper from '../Wrapper'
import { selectUser } from '../../store/userSlice';
import { useSelector } from 'react-redux';
import { selectNumeroInsights } from '../../store/numeroInsightsSlice';
import Icon from '../../common/icons';
import { moderateScale, ms, scale } from 'react-native-size-matters';
import { Colors } from '../../common/color';
import { Circle, Number } from '../../common/input';
import { H2, Para, ParaHighlight } from '../../common/TestTag';
import UsingChaldeanSystemDisclaimer, { Warning } from '../../common/UsingChaldeanSystemDisclaimer';
import { fs } from '../../common/fontSize';
import { formatDate } from '../../utils/dateCalculationFunction';
import CommonCard from '../../common/commonCard';
import CommonBox from '../../common/commonBox';
import InfoIconCard from '../../common/infoIconCard';

const NameCompatibility = () => {
    const insights = useSelector(selectNumeroInsights);
    const user = useSelector(selectUser);

    // Extract user details
    const psychicNumber = insights?.psychicNumber || 0;
    const destinyNumber = insights?.destinyNumber || 0;
    const nameNumberChaldean = user?.userDetails?.nameNumber || 0;
    const nameInterpretation = insights?.nameInterpretation || {};
    const soulUrge = insights?.soulUrge || {};
    const personality = insights?.personality || {};
    const nameNumberPythagorean = user?.userDetails?.pythagoreanNumber || 0; // Hardcoded example, replace with actual data when available

    // Example data for demonstration - replace with actual data in production
    const fullName = user?.fullName || "John Doe"; // Placeholder
    const dateOfBirth = user?.userDetails?.dob || "1st Jan 1900";

    // Vital numbers object for NumberInCircle component
    const vitalNumbers = {
        psychicNumber: psychicNumber,
        destinyNumber: destinyNumber,
        nameNumberChaldean: nameNumberChaldean,
        nameNumberPythagorean: nameNumberPythagorean,
    };

    return (
        <Wrapper>
             <CommonCard containerStyle={{marginTop: moderateScale(0),}}>
                 <View style={[styles.circleRow,{ marginTop: moderateScale(0),}]}>
                    <InfoIconCard iconType="FontAwesome5" iconName="user-alt" title="Full Name" subtitle={fullName}/>
                    <InfoIconCard iconType="Ionicons" iconName="calendar" title="Date of Birth" subtitle={formatDate(dateOfBirth)}/>
                </View>
                {/* CIRCLE BOXES */}
                <View style={styles.circleRow}>
                    <Circle num={vitalNumbers.nameNumberChaldean} title="Name Number (Chaldean)" />
                    <Circle num={vitalNumbers.psychicNumber} title="Psychic Number" />
                    <Circle num={vitalNumbers.destinyNumber} title="Destiny Number" />
                </View>
            </CommonCard>

            {/* Introduction Section */}
            <CommonBox heading="What is Name Number?" >
                <Para style={{marginVertical: moderateScale(0),}} text={`A Name Number is calculated by converting the letters of your full name into numbers using a numerology system . It reveals your outward personality, influence, career path, and how others perceive your energy.`}/>
                <ParaHighlight highlight1={`In Chaldean Numerology`} textAfter={` (used in this app), names are evaluated based on ancient vibrational values.`}/>
                <ParaHighlight  style={{marginVertical: moderateScale(0),}} highlight1={`In Pythagorean Numerology`} textAfter={`, names are analyzed using modern Western values. While we show both, all recommendations in this app are based on the Chaldean system.`}/>
            </CommonBox>

            {/* Name Interpretation */}
            <CommonBox heading="Name Interpretation" >
                {nameInterpretation?.content?.split("$").map((text, index) => (
                  <ParaHighlight key={index}  style={{marginVertical: moderateScale(5),}} highlight1={index === 0 && fullName.split(' ')[0] + ", "} textAfter={text}/>
                ))}
            </CommonBox>

            {/* Additional Key Numbers */}
             <CommonBox heading="Additional Key Numbers in Your Name" >
                <ParaHighlight highlight1={`1.Soul Urge Number (Heart's Desire Number): ${soulUrge?.soulUrgeNumber}\n`} textAfter={soulUrge?.interpretation || "No description available."}/>
                <ParaHighlight highlight1={`2.Personality Number: ${personality?.personalityNumber}\n`} textAfter={personality?.interpretation || "No description available."}/>
            </CommonBox>
            <Warning title={`Important Notice:\n`} text={
                <ParaHighlight
                style={{color:"'#795548'"}}
                textBefore="Our application uses the "
                highlight1="Chaldean numerology system"
                textAfter=" for all name-based calculations. Results and interpretations are based on this system, which may differ from other numerology methods."
                />
                }
            />
        </Wrapper>
    )
}

export default NameCompatibility
const styles = StyleSheet.create({
  circleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: moderateScale(20),
  },
});