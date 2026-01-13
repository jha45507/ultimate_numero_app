import React from "react";
import {
    View,
    Text,
    StyleSheet,
} from "react-native";
import { useSelector } from "react-redux";
import { moderateScale, ms, s, vs } from "react-native-size-matters";
import { selectNumeroInsights } from "../../store/numeroInsightsSlice";
import { selectUser } from "../../store/userSlice";
import { Button, Circle } from "../../common/input";
import Wrapper from "../Wrapper";
import { H2, Para, Spara, Sparac } from "../../common/TestTag";
import { RightResult, Warning } from "../../common/UsingChaldeanSystemDisclaimer";
import CommonBox from "../../common/commonBox";
import { Colors } from "../../common/color";
import VastuListCard from "../premium/vastu/Common/vastuListCard";
import StatusBox from "../../common/statusBox";
import CommonCard from "../../common/commonCard";
import Icon from "../../common/icons";
import { fs } from "../../common/fontSize";

const Adhar = ({ navigation }) => {
    const insights = useSelector(selectNumeroInsights);
    const user = useSelector(selectUser);

    const adharAnalysis = insights?.adharNumberAnalysis || null;
    const destinyNumber = user?.userDetails?.destinyNumber;

    const {
        adhaarNumber,
        totalSum,
        singleDigitSum,
        isDestinyCompatible,
        message
    } = adharAnalysis || {};

    if (!adharAnalysis) {
        return (
            <Wrapper>
                {/* <ContentCard heading="Aadhaar Number Not Available">
                    <View style={styles.centeredBox}>
                        <Text style={styles.bigIcon}>📄</Text>
                        <Text style={styles.heading}>No Aadhaar Number Found</Text>
                        <Para text="To get your Aadhaar number analysis, please update your Aadhaar number in your profile settings." />
                    </View>
                </ContentCard> */}
                 <CommonBox heading="Aadhaar Number Not Available" containerStyle={{alignItems:'center'}}>
                    <Text style={styles.bigIcon}>📄</Text>
                    <Text style={styles.heading}>No Aadhaar Number Found</Text>
                    <Para style={{textAlign:'center'}} text="To get your Aadhaar number analysis, please update your Aadhaar number in your profile settings." />
                </CommonBox>

                <Button
                    text="Update Profile"
                    onPress={() =>
                        navigation.navigate("Drawer", {
                            screen: "Tabs",
                            params: { screen: "ProfileScreen" },
                        })
                    }
                />
            </Wrapper>
        );
    }

    return (
        <Wrapper>
            {/* Aadhaar Number Display */}
             {/* Passport Number Display */}
            <CommonBox heading="Your Aadhaar  Number" containerStyle={{ marginTop: ms(0),}} >
                <CommonCard backgroundColor={Colors.bgGray100}>
                    <H2 style={{textAlign:'center', color:Colors.labelColor,fontWeight:'700'}} text={adhaarNumber ? adhaarNumber.replace(/(\d{4})(\d{4})(\d{4})/g,"$1 $2 $3"): "Not Available"}/>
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
                    text={isDestinyCompatible ? '✓ Your Aadhaar Number is Compatible' : '✗ Your Aadhaar Number is Not Compatible'}
                    textColor={isDestinyCompatible ? Colors.textGreen700 : Colors.textRed700}
                    containerBorderColor={isDestinyCompatible ? Colors.borderGreen300 : Colors.borderRed300}
                    containerColor={isDestinyCompatible ? Colors.bgGreen100 : Colors.bgRed100}
                    showIcon={false}
                    textStyle={{fontSize:ms(12)}}
                    containerStyle={{ marginHorizontal:ms(10),padding:ms(10) }}
                 />
                {isDestinyCompatible ? (                        
                    <Warning showIcon={false} borderColor={Colors.bgGreen50} backgroundColor={Colors.bgGreen100} titleColor={Colors.textGreen700} textColor={Colors.textGreen700} title={`✓ Compatible Result\n`} text={message}/>
                ) : (
                    <>
                    <CommonBox heading={`⚠ Not Compatible Result`} titleColor={Colors.textRed700} borderColor={Colors.borderRed200} backgroundColor={Colors.bgRed50}>
                        {/* <H2 text={`⚠ Not Compatible Result`} style={{color:Colors.textRed700}}/> */}
                        <Para text={message} style={{marginVertical: moderateScale(0),color:Colors.textRed700}}/>
                        {/* <Warning showIcon={false} borderColor={Colors.bgRed50} backgroundColor={Colors.bgRed100} titleColor={Colors.textRed700} textColor={Colors.textRed700} title={`Recommendation:\n`} text={`• If possible, limit its usage in personal identity documents, profiles, or travel where alternatives like Passport, Voter ID, or PAN are accepted.\n• When asked to provide identity proof, consider using documents that are numerologically more aligned.`}/> */}
                        <CommonCard text={`Recommendation:`} textColor={Colors.textRed700} backgroundColor={Colors.bgRed100}>
                             {
                                ["If possible, limit its usage in personal identity documents, profiles, or travel where alternatives like Passport, Voter ID, or PAN are accepted.","When asked to provide identity proof, consider using documents that are numerologically more aligned."].map((ele) => (
                                    <View style={{ flexDirection: 'row',marginVertical: moderateScale(10),width:'90%',alignItems:'flex-start' }} key={ele}>
                                        <Icon color={Colors.textRed700} name="dot-single" size={ms(25)} type="Entypo" />
                                        <Para text={ele} style={{color: Colors.textRed700,marginVertical: moderateScale(0),lineHeight:18,}}/>
                                    </View>
                                ))
                            }

                        </CommonCard>
                        
                    </CommonBox>
                    {/* <Warning showIcon={false} borderColor={Colors.bgRed50} backgroundColor={Colors.bgRed100} titleColor={Colors.textRed700} textColor={Colors.textRed700} title={`⚠ Not Compatible Result\n`}text={message}/>
                    <Warning showIcon={false} borderColor={Colors.bgRed50} backgroundColor={Colors.bgRed100} titleColor={Colors.textRed700} textColor={Colors.textRed700} title={`⚠ Not Compatible Result\n`}text={message}/> */}
                    </>
                )}
            </CommonBox>
            {/* <ContentCard heading="Your Aadhaar Number">
                <View style={styles.centeredBox}>
                    <View style={styles.aadharBox}>
                        <Text style={styles.aadharText}>
                            {adhaarNumber
                                ? adhaarNumber.replace(/(\d{4})(\d{4})(\d{4})/g, "$1 $2 $3")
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
            </ContentCard> */}

            {/* Compatibility */}
            {/* <ContentCard heading="Compatibility with Your Numbers">
                <View style={styles.centeredBox}>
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
            </ContentCard> */}

            {/* Overall Result */}
            {/* <ContentCard>
                <View style={styles.centeredBox}>
                    <View
                        style={[
                            styles.overallBadge,
                            { backgroundColor: isDestinyCompatible ? "green" : "red" },
                        ]}
                    >
                        <Text style={styles.overallBadgeText}>
                            {isDestinyCompatible
                                ? "Your Aadhaar Number is Compatible"
                                : "Your Aadhaar Number is Not Compatible"}
                        </Text>
                    </View>
                </View>

                {isDestinyCompatible ? (
                    <RightResult
                        text="✓ Compatible Result"
                        text1="Your Aadhaar number is compatible with your destiny number. This alignment supports your personal identity, legal recognition, and life journey."
                    />
                ) : (
                    <>
                        <RightResult
                            color="#ffcdd2"
                            text="⚠ Not Compatible Result"
                            text1="Your Aadhaar number is not compatible with your destiny number. Energetically it may lead to delays or blockages in recognition or processing."
                        />

                        <RightResult
                            color="#ffbbc2ff"
                            text="Recommendation:"
                            text1={`• Limit Aadhaar usage in personal identity docs where alternatives exist.\n• Prefer Passport, Voter ID, or PAN for better alignment.`}
                        />
                    </>
                )}
            </ContentCard> */}
        </Wrapper>
    );
}

// const ContentCard = ({ heading, children }) => {
//     return (
//         <View style={[styles.card]}>
//             <H2 text={heading} />
//             {children}
//         </View>
//     );
// };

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
    destinyCircle: {},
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
        backgroundColor: "#fff",
        borderRadius: 12,
        padding: 16,
        marginVertical: 8,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    // card: {
    //     borderWidth: 1,
    //     borderColor: "#e5e7eb", // gray-200
    //     padding: ms(20),
    //     borderRadius: ms(10),
    //     backgroundColor: "#fff",
    //     marginBottom: vs(10),
    //     elevation: 4
    // },
    heading: {
        fontSize: ms(14),
        fontWeight: "600",
        color: "#333",
    },
    withHeading: {
        paddingTop: ms(6),
    }
});

export default Adhar;
