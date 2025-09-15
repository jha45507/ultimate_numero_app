import React, { useState, useCallback } from "react";
import {
    View,
    Text,
    StyleSheet,
} from "react-native";
import { useSelector } from "react-redux";
import { ms, s, vs } from "react-native-size-matters";
import { selectNumeroInsights } from "../../store/numeroInsightsSlice";
import { selectUser } from "../../store/userSlice";
import { useNavigation } from "@react-navigation/native";
import { Button, Circle, Scircle } from "../../common/input";
import Wrapper from "../Wrapper";
import { H2, Para, Spara, Sparac } from "../../common/TestTag";
import { RightResult } from "../../common/UsingChaldeanSystemDisclaimer";

const ContentCard = ({ heading, children, style }) => {
    return (
        <View style={[styles.card, style]}>
            <H2 text={heading ? heading : null} />
            <View style={heading ? styles.withHeading : null}>{children}</View>
        </View>
    );
};

const Adhar = () => {
    const insights = useSelector(selectNumeroInsights);
    const user = useSelector(selectUser);
    const adharAnalysis = insights?.adharNumberAnalysis || null;
    const destinyNumber = user?.userDetails?.destinyNumber;
    const navigation = useNavigation();

    const [refreshing, setRefreshing] = useState(false);

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        // simulate refresh or trigger API re-fetch
        setTimeout(() => setRefreshing(false), 1200);
    }, []);

    if (!adharAnalysis) {
        return (
            <Wrapper refreshing={refreshing} onRefresh={onRefresh}>
                <ContentCard heading="Aadhaar Number Not Available">
                    <View style={styles.centeredBox}>
                        <Text style={styles.bigIcon}>📄</Text>
                        <Text style={styles.heading}>No Aadhaar Number Found</Text>
                    </View>
                    <Para text="To get your Aadhaar number analysis, please update your Aadhaar number in your profile settings." />
                    <Button text="Update Profile" onPress={() => navigation.navigate("Profile")} />
                </ContentCard>
            </Wrapper>
        );
    }

    const {
        adhaarNumber,
        totalSum,
        singleDigitSum,
        isDestinyCompatible,
        isCompatible,
    } = adharAnalysis;

    return (

        <Wrapper refreshing={refreshing} onRefresh={onRefresh}>
            {/* Aadhaar Number Display */}
            <ContentCard heading="Your Aadhaar Number">
                <View style={styles.centeredBox}>
                    <View style={styles.aadharBox}>
                        <Text style={styles.aadharText}>
                            {adhaarNumber
                                ? adhaarNumber.replace(
                                    /(\d{4})(\d{4})(\d{4})/g,
                                    "$1 $2 $3"
                                )
                                : "Not Available"}
                        </Text>
                    </View>
                </View>
            </ContentCard>

            {/* Numerological Analysis */}
            <ContentCard heading="Numerological Breakdown">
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
                            { backgroundColor: isCompatible ? "green" : "red" },
                        ]}
                    >
                        <Text style={styles.overallBadgeText}>
                            {isCompatible
                                ? "Your Aadhaar Number is Compatible"
                                : "Your Aadhaar Number is Not Compatible"}
                        </Text>
                    </View>
                </View>

                {isCompatible ? (
                    <RightResult text="✓ Compatible Result" text1="Your Aadhaar number is compatible with your destiny number. This alignment supports your personal identity, legal recognition, and life journey." />
                ) : (
                    <>
                        <RightResult color="#ffcdd2" text="⚠ Not Compatible Result" text1=" Your Aadhaar number is not compatible with your destiny number. Energetically it may lead to delays or blockages in recognition or processing." />

                        <RightResult color="#ffbbc2ff" text="Recommendation:" text1={`• Limit Aadhaar usage in personal identity docs where alternatives exist.\n• Prefer Passport, Voter ID, or PAN for better alignment.`} />
                    </>
                )}
            </ContentCard>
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

export default Adhar;
