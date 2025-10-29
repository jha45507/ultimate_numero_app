import React from "react";
import { StyleSheet, Text, View } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { ms, moderateScale } from "react-native-size-matters";
import Wrapper from "../../../../Wrapper";
import { fs } from "../../../../../common/fontSize";
import { H2 } from "../../../../../common/TestTag";
import { Colors } from "../../../../../common/color";
import { Circle } from "../../../../../common/input";
import { formatDate } from "../../../../../utils/dateCalculationFunction";
import { Warning } from "../../../../../common/UsingChaldeanSystemDisclaimer";

const WithPartnerLaunchDateAnalysis = ({ route }) => {
    const { partners = [], luckyPartnersDate = [] } = route.params?.data || {};

    const launchDate = partners[0]?.launchDate || "";
    const singleDigitDay = partners[0]?.singleDigitDay || 0;

    const luckyPartners = partners.filter(p => p.isLucky === 1);
    const unluckyPartners = partners.filter(p => p.isLucky === 0);

    return (
        <Wrapper>
            {/* Header */}
            <View style={styles.headerCard}>
                <LinearGradient
                    colors={[Colors.primary, Colors.secondary]}
                    start={{ x: 1, y: 0 }}
                    end={{ x: 0, y: 1 }}
                    style={styles.gradient}
                >
                    <Text style={styles.headerText}>
                        Analysis of your business launch date {formatDate(launchDate)} with
                        your business partners.
                    </Text>
                </LinearGradient>
            </View>

            {/* Launch Date Box */}
            <View style={styles.launchDateBox}>
                <Text style={styles.launchDateText}>
                    <Text style={styles.bold}>Launch Date:</Text> {formatDate(launchDate)} (Single Digit Day:{" "}
                    {singleDigitDay})
                </Text>
            </View>

            {/* Partners Analysis */}
            <H2 text="Partners Compatibility with Launch Date" style={styles.sectionTitle} />
            {partners.map((partner, index) => {
                const isLucky = partner.isLucky === 1;

                return (
                    <View
                        key={index}
                        style={[styles.partnerCard, isLucky ? styles.luckyCard : styles.unluckyCard]}
                    >
                        <View style={styles.partnerInfo}>
                            <Text style={styles.partnerName}>{partner.name}</Text>

                            <View style={styles.numberRow}>
                                <View style={styles.numberBlock}>
                                    <Circle num={partner.psychicNumber} />
                                    <Text style={styles.label}>Psychic Number</Text>
                                </View>
                                <View style={styles.numberBlock}>
                                    <Circle num={partner.destinyNumber} />
                                    <Text style={styles.label}>Destiny Number</Text>
                                </View>
                            </View>

                            <Text style={styles.dobText}>DOB: {formatDate(partner.dateOfBirth)}</Text>
                        </View>

                        {/* Compatibility */}
                        <View style={styles.statusContainer}>
                            <View style={[styles.statusPill, isLucky ? styles.luckyPill : styles.unluckyPill]}>
                                <Text style={[styles.statusText, isLucky ? styles.textGreen : styles.textRed]}>
                                    {isLucky ? "Compatible" : "Not Compatible"} with Launch Date
                                </Text>
                            </View>
                        </View>

                        {/* Recommendation */}
                        <View
                            style={[
                                styles.recommendationBox,
                                isLucky ? styles.recommendationGreen : styles.recommendationRed,
                            ]}
                        >
                            <Text
                                style={[styles.recommendationText, isLucky ? styles.textGreen : styles.textRed]}
                            >
                                <Text style={styles.bold}>
                                    {isLucky ? "Excellent Alignment! " : "Needs Consideration: "}
                                </Text>
                                {isLucky
                                    ? "This partner’s numerological profile aligns well with the launch date — expect harmony and positive outcomes."
                                    : "This partner’s numerological profile doesn’t align with the chosen launch date. Consider alternative dates for better results."}
                            </Text>
                        </View>
                    </View>
                );
            })}

            {/* Summary */}
            <H2 text="Launch Date Summary" style={styles.sectionTitle} />
            <View style={styles.summaryBox}>
                <View style={styles.summaryRow}>
                    <View style={styles.summaryItem}>
                        <Text style={styles.summaryNumber}>{luckyPartners.length}</Text>
                        <Text style={[styles.summaryLabel, styles.textGreen]}>Compatible Partners</Text>
                    </View>
                    <View style={styles.summaryItem}>
                        <Text style={styles.summaryNumber}>{unluckyPartners.length}</Text>
                        <Text style={[styles.summaryLabel, styles.textRed]}>Incompatible Partners</Text>
                    </View>
                </View>
                <Text style={[styles.summaryInfo, styles.textBlue]}>
                    <Text style={styles.bold}>Overall Compatibility:</Text>{" "}
                    {Math.round((luckyPartners.length / partners.length) * 100)}% partners are compatible.
                </Text>
            </View>

            {/* Alternative Lucky Dates */}
            <AlternateDate
                luckyDates={luckyPartnersDate}
                title="Alternative Auspicious Launch Dates"
            />

            {/* Disclaimer */}
            <Warning text="Business launch date compatibility is calculated based on each partner’s numerological profile. While numerological alignment can enhance positive energy and harmony, success also depends on planning, market research, and strong execution." />
        </Wrapper>
    );
};

export default WithPartnerLaunchDateAnalysis;

/* ---------------- ALTERNATE DATE ---------------- */
const AlternateDate = ({ title = "Alternative Lucky Dates", luckyDates = [] }) => {
    const today = new Date();
    const alternatives = [];

    for (let i = 1; i <= 30; i++) {
        const future = new Date(today);
        future.setDate(today.getDate() + i);

        const day = future.getDate();
        const singleDigit = day > 9 ? day.toString().split("").reduce((a, b) => a + +b, 0) : day;

        if (luckyDates.includes(singleDigit) && alternatives.length < 6) {
            alternatives.push({
                date: future.toISOString().split("T")[0],
                day,
                singleDigit,
            });
        }
    }

    if (!alternatives.length) return null;

    return (
        <View style={styles.altContainer}>
            <H2 text={title} />
            <View style={styles.grid}>
                {alternatives.map((alt, i) => (
                    <View key={i} style={styles.altCard}>
                        <Text style={styles.dateText}>{formatDate(alt.date)}</Text>
                        <Text style={styles.subText}>
                            Day: {alt.day} → Single Digit: {alt.singleDigit}
                        </Text>
                        <View style={styles.tag}>
                            <Text style={styles.tagText}>Excellent</Text>
                        </View>
                    </View>
                ))}
            </View>

            <View style={styles.infoBox}>
                <Text style={styles.infoTitle}>
                    <Text style={styles.bold}>Why these dates are lucky:</Text>
                </Text>
                <Text style={styles.infoText}>
                    These dates have single digits ({luckyDates.join(", ")}) matching your lucky
                    numbers — supporting positive alignment and success.
                </Text>
            </View>
        </View>
    );
};

/* ---------------- STYLES ---------------- */
const styles = StyleSheet.create({
    bold: { fontWeight: "bold" },
    headerCard: {
        backgroundColor: "#fff",
        borderRadius: ms(5),
        elevation: 4,
        marginBottom: ms(15),
    },
    gradient: {
        borderRadius: ms(5),
        paddingVertical: ms(15),
        paddingHorizontal: ms(15),
    },
    headerText: {
        color: "#fff",
        fontSize: fs.m,
        textAlign: "justify",
        lineHeight: ms(22),
        fontWeight: "500",
    },
    launchDateBox: {
        backgroundColor: "#EFF6FF",
        borderColor: "#BFDBFE",
        borderWidth: 1,
        borderRadius: 8,
        padding: ms(10),
        marginVertical: ms(10),
    },
    launchDateText: {
        color: "#1E3A8A",
        fontSize: fs.m,
        textAlign: "center",
    },
    sectionTitle: { marginBottom: ms(15) },
    partnerCard: {
        borderRadius: 10,
        padding: ms(10),
        marginBottom: ms(15),
    },
    luckyCard: { backgroundColor: "#ECFDF5", borderColor: "#A7F3D0", borderWidth: 1 },
    unluckyCard: { backgroundColor: "#FEF2F2", borderColor: "#FECACA", borderWidth: 1 },
    partnerInfo: {
        backgroundColor: "#fff",
        borderRadius: 8,
        padding: ms(10),
        borderWidth: 1,
        borderColor: "#E5E7EB",
    },
    partnerName: {
        fontSize: moderateScale(15),
        fontWeight: "bold",
        color: "#111827",
        marginBottom: ms(8),
        textAlign: "center",
    },
    numberRow: { flexDirection: "row", justifyContent: "space-around", marginBottom: ms(10) },
    numberBlock: { alignItems: "center" },
    label: { fontSize: fs.sm, color: "#6B7280", marginTop: ms(4) },
    dobText: { fontSize: fs.sm, color: "#6B7280", textAlign: "center" },
    statusContainer: { alignItems: "center", marginTop: ms(8) },
    statusPill: { borderRadius: 30, paddingVertical: ms(6), paddingHorizontal: ms(15), borderWidth: 1 },
    luckyPill: { backgroundColor: "#D1FAE5", borderColor: "#A7F3D0" },
    unluckyPill: { backgroundColor: "#FEE2E2", borderColor: "#FECACA" },
    statusText: { fontWeight: "600", fontSize: fs.m },
    textGreen: { color: "#065F46" },
    textRed: { color: "#991B1B" },
    textBlue: { color: "#1E40AF" },
    recommendationBox: { borderWidth: 1, borderRadius: 8, padding: ms(10), marginTop: ms(8) },
    recommendationGreen: { backgroundColor: "#D1FAE5", borderColor: "#A7F3D0" },
    recommendationRed: { backgroundColor: "#FEE2E2", borderColor: "#FECACA" },
    recommendationText: { fontSize: fs.m, lineHeight: ms(22), textAlign: "justify" },
    summaryBox: {
        backgroundColor: "#EFF6FF",
        borderWidth: 1,
        borderColor: "#BFDBFE",
        borderRadius: 8,
        padding: ms(10),
    },
    summaryRow: { flexDirection: "row", justifyContent: "space-around", marginBottom: ms(10) },
    summaryItem: { alignItems: "center" },
    summaryNumber: { fontSize: moderateScale(20), fontWeight: "bold" },
    summaryLabel: { fontSize: fs.sm },
    summaryInfo: { textAlign: "justify", fontSize: fs.m, lineHeight: ms(22) },
    altContainer: { marginTop: ms(10) },
    grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", marginBottom: ms(10) },
    altCard: {
        width: "48%",
        backgroundColor: "#DBEAFE",
        borderColor: "#BFDBFE",
        borderWidth: 1,
        borderRadius: ms(10),
        padding: ms(10),
        marginBottom: ms(10),
        alignItems: "center",
    },
    dateText: { fontSize: moderateScale(14), fontWeight: "bold", color: "#1E40AF", marginBottom: ms(5) },
    subText: { fontSize: moderateScale(12), color: "#1E3A8A", marginBottom: ms(5), textAlign: "center" },
    tag: { backgroundColor: "#BFDBFE", borderRadius: ms(20), paddingVertical: ms(3), paddingHorizontal: ms(10) },
    tagText: { fontSize: moderateScale(12), color: "#1E3A8A", fontWeight: "600" },
    infoBox: { backgroundColor: "#DBEAFE", borderRadius: ms(10), padding: ms(10) },
    infoTitle: { fontSize: fs.m, color: "#1E3A8A", marginBottom: ms(4) },
    infoText: { fontSize: fs.m, color: "#1E3A8A", lineHeight: ms(22), textAlign: "justify" },
});