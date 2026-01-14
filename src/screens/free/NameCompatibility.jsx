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
                     <Circle num={vitalNumbers.nameNumberChaldean} title="Name Number" />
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
                  <ParaHighlight key={index}  style={{marginVertical: moderateScale(5),}} highlight1={index === 0 && fullName + ", "} textAfter={text}/>
                ))}
            </CommonBox>

            {/* Additional Key Numbers */}
             <CommonBox heading="Additional Key Numbers in Your Name" >
                <ParaHighlight highlight1={`1.Soul Urge Number (Heart's Desire Number): ${soulUrge?.soulUrgeNumber}\n`} textAfter={soulUrge?.interpretation || "No description available."}/>
                <ParaHighlight highlight1={`2.Personality Number: ${personality?.personalityNumber}\n`} textAfter={personality?.interpretation || "No description available."}/>
            </CommonBox>
            <Warning title={`Important Notice\n`} text={
                <ParaHighlight
                style={{color:"'#795548'"}}
                textBefore="Our application uses the "
                highlight1="Chaldean numerology system"
                textAfter=" for all name-based calculations. Results and interpretations are based on this system, which may differ from other numerology methods."
                />
                }
            />

             {/* <UsingCxhaldeanSystemDisclaimer /> */}
            {/* <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{ backgroundColor: Colors.primary, padding: moderateScale(10), borderRadius: moderateScale(25) }}>
                        <Icon color={Colors.secondary} name="user-alt" size={scale(20)} style="" type="FontAwesome5" />
                    </View>
                    <View style={{ marginLeft: moderateScale(10) }}>
                        <Text style={{ fontSize: scale(12), fontWeight: 500, color: Colors.text }}>Full Name</Text>
                        <Text style={{ fontSize: scale(14), fontWeight: 'bold', color: Colors.heading }}>{fullName}</Text>
                    </View>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{ backgroundColor: Colors.primary, padding: moderateScale(10), borderRadius: moderateScale(25) }}>
                        <Icon color={Colors.secondary} name="calendar" size={scale(20)} style="" type="Ionicons" />
                    </View>
                    <View style={{ marginLeft: moderateScale(10) }}>
                        <Text style={{ fontSize: scale(12), fontWeight: 500, color: Colors.text }}>Date of Birth</Text>
                        <Text style={{ fontSize: scale(14), fontWeight: 'bold', color: Colors.heading }}>{formatDate(dateOfBirth)}</Text>
                    </View>
                </View>
            </View> */}

            {/* <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: moderateScale(20), elevation: 2, backgroundColor: 'white', paddingBottom: ms(10), paddingHorizontal: ms(10), borderRadius: ms(10) }}>
                <View>
                    <Circle num={vitalNumbers.nameNumberChaldean} />
                    <Text style={{ fontSize: fs.s, fontWeight: 500 }}><Text>Name Number</Text></Text>
                </View>
                <View>
                    <Circle num={vitalNumbers.psychicNumber} />
                    <Text style={{ fontSize: fs.s, fontWeight: 500 }}>Psychic Number</Text>
                </View>

                <View>
                    <Circle num={vitalNumbers.destinyNumber} />
                    <Text style={{ fontSize: fs.s, fontWeight: 500 }}>Destiny Number</Text>
                </View>
            </View> */}

            {/* <View style={{ elevation: 2, backgroundColor: 'white', marginTop: moderateScale(20), borderRadius: moderateScale(15), paddingTop: moderateScale(8) }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-evenly', marginVertical: moderateScale(15) }}>
                    <Number num={vitalNumbers.psychicNumber} text="Psychic Number" />
                    <Number num={vitalNumbers.destinyNumber} text="Destiny Number" />
                </View>

                <View style={{ flexDirection: 'row', justifyContent: 'space-evenly', marginVertical: moderateScale(15) }}>
                    <Number num={vitalNumbers.nameNumberChaldean} text="Name Number (Chaldean)" />
                    <Number num={vitalNumbers.nameNumberPythagorean} text="Name Number (Pythagorean)" />
                </View>
            </View> */}
{/* 
            <View style={{ elevation: 2, backgroundColor: 'white', padding: moderateScale(15), borderRadius: moderateScale(10), marginTop: moderateScale(20) }}>
                <H2 text="What is Name Number?" />
                <Para text="A Name Number is calculated by converting the letters of your full name into numbers using a numerology system . It reveals your outward personality, influence, career path, and how others perceive your energy." />
                <Text
                    style={{
                        fontSize: scale(14),
                        fontWeight: 600,
                        marginVertical: moderateScale(10),
                        color: Colors.text,
                        lineHeight: 25,
                        textAlign: 'justify',
                    }}
                >
                    In Chaldean Numerology
                    <Para text=" (used in this app), names are evaluated based on ancient vibrational values." />
                </Text>

                <Text
                    style={{
                        fontSize: scale(14),
                        fontWeight: 600,
                        marginVertical: moderateScale(10),
                        color: Colors.text,
                        lineHeight: 25,
                        textAlign: 'justify',
                    }}
                >
                    In Pythagorean Numerology,
                    <Para text=" names are analyzed using modern Western values. While we show both, all recommendations in this app are based on the Chaldean system." />
                </Text>
            </View>

            <View style={{ elevation: 2, backgroundColor: 'white', padding: moderateScale(15), borderRadius: moderateScale(10), marginTop: moderateScale(20) }}>
                <H2 text="Name Interpretation" />
                {nameInterpretation?.content?.split("$").map((text, index) => (
                    <Text
                        style={{
                            fontSize: scale(14),
                            fontWeight: 600,
                            marginVertical: moderateScale(10),
                            color: Colors.text,
                            lineHeight: 25,
                            textAlign: 'justify',
                        }}
                    >
                        {index === 0 && fullName + " "}
                        <Para text={text} />
                    </Text>
                ))}
            </View>

            <View style={{ elevation: 2, backgroundColor: 'white', padding: moderateScale(15), borderRadius: moderateScale(10), marginTop: moderateScale(20) }}>
                <H2 text="Additional Key Numbers in Your Name" />

                <View style={{ marginTop: moderateScale(20) }}>
                    <Text style={{ fontSize: scale(15), fontWeight: 600, color: Colors.text }}>1. Soul Urge Number (Heart's Desire Number): {soulUrge?.soulUrgeNumber}</Text>
                    <Para text={soulUrge?.interpretation || "No description available."} />
                </View>

                <View style={{ marginTop: moderateScale(20) }}>
                    <Text style={{ fontSize: scale(15), fontWeight: 600, color: Colors.text }}>2. Personality Number: {personality?.personalityNumber}</Text>
                    <Para text={personality?.interpretation || "No description available."} />
                </View>
            </View> */}

           
            {/* <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: moderateScale(15) }}>
                <Circle num={vitalNumbers.destinyNumber} />
                <Circle num={vitalNumbers.nameNumberChaldean} />
                <Circle num={vitalNumbers.nameNumberPythagorean} />
                <Circle num={vitalNumbers.nameNumberPythagorean} />
            </View> */}
        </Wrapper>
    )
}

export default NameCompatibility
const styles = StyleSheet.create({
  centerText: { textAlign: 'center' },
  circleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    //alignItems: 'center',
    marginTop: moderateScale(20),
  },
});