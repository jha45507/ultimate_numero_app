import React, { useCallback, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { useSelector } from "react-redux";
import { moderateScale, ms, s, vs } from "react-native-size-matters";
import { selectNumeroInsights } from "../../store/numeroInsightsSlice";
import { selectUser } from "../../store/userSlice";
import { H2, Para, Spara, Sparac } from "../../common/TestTag";
import Wrapper from "../Wrapper";
import { Button, Circle } from "../../common/input";
import { RightResult, Warning } from "../../common/UsingChaldeanSystemDisclaimer";
import CommonBox from "../../common/commonBox";
import CommonCard from "../../common/commonCard";
import { Colors } from "../../common/color";
import VastuListCard from "../premium/vastu/Common/vastuListCard";
import StatusBox from "../../common/statusBox";

// const ContentCard = ({ heading, children, style }) => {
//     return (
//         <View style={[styles.card, style]}>
//             <H2 text={heading ? heading : null} />
//             <View style={heading ? styles.withHeading : null}>{children}</View>
//         </View>
//     );
// };

const Passport = ({ navigation, route }) => {
    const [refreshing, setRefreshing] = useState(false);
    const insights = useSelector(selectNumeroInsights);
    const user = useSelector(selectUser);

    const passportAnalysis = insights?.passportNumberAnalysis || null;
    const destinyNumber = user?.userDetails?.destinyNumber;

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        // simulate refresh or trigger API re-fetch
        setTimeout(() => setRefreshing(false), 1200);
    }, []);

    // If no passport analysis data
    if (!passportAnalysis) {
        return (
            <Wrapper refreshing={refreshing} onRefresh={onRefresh}>
                {/* <ContentCard heading="Passport Number Not Available">
                    <View style={styles.centeredBox}>
                        <Text style={styles.bigIcon}>📄</Text>
                        <Text style={styles.heading}>No Passport Number Found</Text>
                    </View>
                    <Para text="To get your Passport number analysis, please update your Passport number in your profile settings." />
                </ContentCard> */}
                <CommonBox heading="Passport Number Not Available" containerStyle={{alignItems:'center'}}>
                    <Text style={styles.bigIcon}>📄</Text>
                    <Text style={styles.heading}>No Passport Number Found</Text>
                    <Para style={{textAlign:'center'}} text="To get your Passport number analysis, please update your Passport number in your profile settings." />
                </CommonBox>
                <Button text="Update Profile" onPress={() => navigation.navigate('Drawer', { screen: 'Tabs', params: { screen: 'ProfileScreen' } })} />
            </Wrapper>
        );
    }

    const { passportNumber, totalSum, singleDigitSum, isDestinyCompatible,message } =
        passportAnalysis;

    return (
        <Wrapper refreshing={refreshing} onRefresh={onRefresh}>
             {/* Passport Number Display */}
            <CommonBox heading="Your Passport  Number"  containerStyle={{ marginTop: ms(0),}}>
                <CommonCard backgroundColor={Colors.bgGray100}>
                    <H2 style={{textAlign:'center', color:Colors.labelColor,fontWeight:'700'}} text={passportNumber ? passportNumber.replace(/(\d{4})(\d{4})(\d{4})/g,"$1 $2 $3"): "Not Available"}/>
                </CommonCard>
            </CommonBox>

            {/* Numerological Analysis */}
             <CommonBox heading="Numerological Breakdown" >
               <View style={styles.row}>
                    <View style={styles.circleBox}>
                        <Sparac text="Total Sum" />
                        <Circle num={totalSum} title="Sum of all digits"/>
                    </View>
                    <View style={styles.circleBox}>
                        <Sparac text="Single Digit Sum" />
                        <Circle num={singleDigitSum} title="Reduced to single digit"  />
                    </View>
                </View>
            </CommonBox>

             {/* Compatibility Analysis */}
            <CommonBox heading="Compatibility with Your Numbers">
                <Para style={{ marginVertical: moderateScale(0),fontWeight:'700',color: isDestinyCompatible ? Colors.textGreen700 : Colors.textRed700 }} text={isDestinyCompatible ? '✓ Compatible' : '✗ Not Compatible'} />
                <VastuListCard
                title={"Destiny Number Compatibility"}
                subtitle={`Your destiny number is ${destinyNumber}`}
                leftText={destinyNumber}
                showArrow={false}
              />
            </CommonBox>

            {/* Overall Compatibility */}
            <CommonBox heading="Overall Assessment">
                 <StatusBox
                    text={isDestinyCompatible ? '✓ Your Passport Number is Compatible' : '✗ Your Passport Number is Not Compatible'}
                    textColor={isDestinyCompatible ? Colors.textGreen700 : Colors.textRed700}
                    containerBorderColor={isDestinyCompatible ? Colors.borderGreen300 : Colors.borderRed300}
                    containerColor={isDestinyCompatible ? Colors.bgGreen100 : Colors.bgRed100}
                    showIcon={false}
                    textStyle={{fontSize:ms(12)}}
                    containerStyle={{ marginHorizontal:ms(0),padding:ms(10) }}
                 />
                {isDestinyCompatible ? (                        
                    <Warning showIcon={false} borderColor={Colors.bgGreen50} backgroundColor={Colors.bgGreen100} titleColor={Colors.textGreen700} textColor={Colors.textGreen700} title={`✓ Compatible Result\n`} text={message}/>
                ) : (
                    <Warning showIcon={false} borderColor={Colors.bgRed50} backgroundColor={Colors.bgRed100} titleColor={Colors.textRed700} textColor={Colors.textRed700} title={`⚠ Not Compatible Result\n`}text={message}/>
                )}
            </CommonBox>
            {/* Passport Number Display */}
            {/* <ContentCard heading="Your Passport Number">
                <View style={styles.centeredBox}>
                    <View style={styles.aadharBox}>
                        <Text style={styles.aadharText}>
                            {passportNumber
                                ? passportNumber.replace(
                                    /(\d{4})(\d{4})(\d{4})/g,
                                    "$1 $2 $3"
                                )
                                : "Not Available"}
                        </Text>
                    </View>
                </View>
            </ContentCard> */}

            {/* Numerological Analysis */}
            {/* <ContentCard heading="Numerological Breakdown">
                <View style={styles.row}>
                    <View style={styles.circleBox}>
                        <Sparac text="Total Sum" />
                        <Circle num={totalSum} />
                        <Spara text="Sum of all digits" />
                    </View>
                    <View style={styles.circleBox}>
                        <Sparac text="Single Digit Sum" />
                        <Circle num={singleDigitSum} />
                        <Spara text="Reduced to single digit" />
                    </View>
                </View>
            </ContentCard>

            <ContentCard heading="Compatibility with Your Numbers">
                <View style={{ alignItems: 'center' }}>
                    <Circle num={destinyNumber} />
                    <Sparac text="Destiny Number Compatibility" />
                    <Spara text={`Your destiny number is ${destinyNumber}`} />
                    <Text
                        style={[
                            styles.compatibilityStatus,
                            { color: isDestinyCompatible ? "green" : "red" },
                        ]}
                    >
                        {isDestinyCompatible ? "Compatible" : "Not Compatible"}
                    </Text>
                </View>
            </ContentCard>

            <ContentCard>
                <View style={styles.centeredBox}>
                    <View
                        style={[
                            styles.overallBadge,
                            { backgroundColor: isDestinyCompatible ? "green" : "red" },
                        ]}
                    >
                        <Text style={styles.overallBadgeText}>
                            {isDestinyCompatible
                                ? "Your Passport Number is Compatible"
                                : "Your Passport Number is Not Compatible"}
                        </Text>
                    </View>
                </View>

                {isDestinyCompatible ? (
                    <RightResult text="✓ Compatible Result" text1="Your passport number is compatible with your destiny number. This suggests that you are likely to have positive travel experiences, adapt well to new environments, and achieve success during international ventures." />
                ) : (
                    <>
                        <RightResult color="#ffcdd2" text="⚠ Not Compatible Result" text1="Your passport number is not compatible with your destiny number. This may lead to travel delays, stress, or obstacles in foreign plans. You may need to take extra care while planning international moves." />
                    </>
                )}
            </ContentCard> */}
        </Wrapper>
    );
};

const styles = StyleSheet.create({
    centeredBox: {
        alignItems: "center",
        paddingBottom: vs(12),
    },
    bigIcon: { fontSize: s(60), color: "#aaa", marginBottom: vs(10) },
    subText: { fontSize: ms(12), color: "#666", marginVertical: vs(6) },
    updateBtn: {
        backgroundColor: "#6200EE",
        paddingVertical: vs(10),
        paddingHorizontal: s(20),
        borderRadius: ms(8),
        marginTop: vs(12),
    },
    updateBtnText: { color: "#fff", fontWeight: "600" },
    aadharBox: {
        backgroundColor: "#f5f5f5",
        padding: s(12),
        borderRadius: ms(6),
        marginTop: vs(8),
    },
    aadharText: {
        fontSize: ms(16),
        fontWeight: "bold",
        letterSpacing: 1,
        color: "#333",
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-evenly",
        marginVertical: vs(10),
    },
    circleBox: { alignItems: "center" },
    noteText: { fontSize: ms(11), color: "#777", marginTop: vs(4) },
    compatibilityBox: {
        flexDirection: "row",
        justifyContent: "space-between",
        backgroundColor: "#f9f9f9",
        padding: s(10),
        borderRadius: ms(8),
        alignItems: "center",
    },
    destinyCircle: {
        // width: ms(32),
        // height: ms(32),
        // borderRadius: ms(16),
        // backgroundColor: "#6200EE",
        // alignItems: "center",
        // justifyContent: "center",
        // marginRight: s(8),
    },
    destinyText: { color: "#fff", fontWeight: "700" },
    compatibilityTitle: { fontSize: ms(13), fontWeight: "500", color: "#444" },
    compatibilityStatus: { fontSize: ms(12), fontWeight: "600", textAlign: 'center' },
    overallBadge: {
        borderRadius: ms(20),
        paddingHorizontal: s(16),
        paddingVertical: vs(6),
        marginBottom: vs(10),
    },
    overallBadgeText: { color: "#fff", fontWeight: "600" },
    resultBoxGreen: {
        backgroundColor: "#E8F5E9",
        borderColor: "#A5D6A7",
        borderWidth: 1,
        padding: s(12),
        borderRadius: ms(8),
        // marginTop: vs(10),
    },
    resultBoxRed: {
        backgroundColor: "#FFEBEE",
        borderColor: "#EF9A9A",
        borderWidth: 1,
        padding: s(12),
        borderRadius: ms(8),
        marginTop: vs(10),
    },
    resultHeading: { fontWeight: "600", marginBottom: vs(6), color: "#333" },
    resultText: { fontSize: ms(12), color: "#555", lineHeight: vs(16) },
    recommendBox: {
        backgroundColor: "#FFCDD2",
        padding: s(8),
        borderRadius: ms(6),
        marginTop: vs(8),
    },
    recommendHeading: { fontWeight: "600", color: "#B71C1C", marginBottom: vs(4) },
    card: {
        borderWidth: 1,
        borderColor: "#e5e7eb", // gray-200
        padding: ms(20),
        borderRadius: ms(10),
        backgroundColor: "#fff",
        marginBottom: vs(10),
        elevation: 4
    },
    heading: {
        fontSize: ms(14),
        fontWeight: "600",
        color: "#333",
    },
    withHeading: {
        paddingTop: vs(6),
    }
});

export default Passport;
