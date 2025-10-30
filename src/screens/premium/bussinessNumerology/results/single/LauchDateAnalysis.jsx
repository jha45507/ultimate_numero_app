import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { ms } from 'react-native-size-matters';

import Wrapper from '../../../../Wrapper';
import { Circle } from '../../../../../common/input';
import { H2, Spara } from '../../../../../common/TestTag';
import { formatDate } from '../../../../../utils/dateCalculationFunction';
import { Colors } from '../../../../../common/color';
import { fs } from '../../../../../common/fontSize';
import { Warning } from '../../../../../common/UsingChaldeanSystemDisclaimer';

// ✅ Main Component
const LaunchDateAnalysis = ({ route }) => {
    const {
        dateOfBirth = '',
        psychicNumber = 0,
        destinyNumber = 0,
        commonLuckyDates = [],
        luckyDatesResults = [],
    } = route.params.data || {};

    const luckyResults = luckyDatesResults.filter(date => date.isLucky);
    const notLuckyResults = luckyDatesResults.filter(date => !date.isLucky);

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
                        Based on your birth date{' '}
                        <Text style={styles.highlight}>{formatDate(dateOfBirth)}</Text>, here’s the analysis of
                        your potential business launch dates.
                    </Text>
                </LinearGradient>
            </View>

            {/* Profile Section */}
            <View>
                <H2 text="Your Numerological Profile" />
                <View style={styles.profileCard}>
                    <View style={styles.profileItem}>
                        <Circle num={psychicNumber} />
                        <Spara text="Your Psychic Number" fw="600" style={styles.centerText} />
                    </View>
                    <View style={styles.profileItem}>
                        <Circle num={destinyNumber} />
                        <Spara text="Your Destiny Number" fw="600" style={styles.centerText} />
                    </View>
                </View>
            </View>

            {/* Lucky Dates */}
            {luckyResults.length > 0 && (
                <View style={[styles.sectionCard, styles.greenSection]}>
                    <H2 text="Your Lucky Launch Dates" style={styles.sectionHeader} />

                    <View style={styles.flexWrap}>
                        {luckyResults.map((result, index) => (
                            <View key={index} style={styles.luckyCard}>
                                <Text style={styles.luckyDate}>{formatDate(result.date)}</Text>
                                <Text style={styles.luckyDetail}>Single Digit Day: {result.singleDigitDay}</Text>
                                <View style={styles.luckyBadge}>
                                    <Text style={styles.luckyBadgeText}>Lucky Launch Date</Text>
                                </View>
                            </View>
                        ))}
                    </View>

                    <View style={styles.greenInfoBox}>
                        <Text style={styles.greenInfoTitle}>Benefits of these launch dates:</Text>
                        <Text style={styles.greenInfoText}>
                            These dates offer strong and supportive energy, encouraging stable beginnings,
                            smooth progress, and long-term success.
                        </Text>
                    </View>
                </View>
            )}

            {/* Not Lucky Dates */}
            {notLuckyResults.length > 0 && (
                <View style={styles.sectionCard}>
                    <H2 text="Dates to Reconsider" style={styles.sectionHeader} />

                    {notLuckyResults.map((result, index) => (
                        <View key={index} style={styles.unluckyCard}>
                            <View style={styles.rowBetween}>
                                <View>
                                    <Text style={styles.unluckyDate}>{formatDate(result.date)}</Text>
                                    <Text style={styles.unluckyDetail}>
                                        Single Digit Day: {result.singleDigitDay}
                                    </Text>
                                </View>
                                <View style={styles.unluckyBadge}>
                                    <Text style={styles.unluckyBadgeText}>Not Recommended</Text>
                                </View>
                            </View>
                        </View>
                    ))}

                    <View style={styles.redInfoBox}>
                        <Text style={styles.redInfoTitle}>Potential challenges:</Text>
                        <Text style={styles.redInfoText}>
                            This date may result in delays or resistance in the early stages. You may face
                            unplanned challenges. For better results, consider taking major actions (launch,
                            expansion, signing contracts) on more suitable dates.
                        </Text>
                    </View>
                </View>
            )}

            {/* Alternate Dates */}
            <AlternateDate luckyDates={commonLuckyDates} title="Suggested Auspicious Dates" />

            {/* Disclaimer */}
            <Warning text="Lucky business launch dates are calculated based on numerological compatibility with your birth date." />
        </Wrapper>
    );
};

// ✅ Alternate Dates Component
export const AlternateDate = ({ title = 'Alternative Lucky Dates', luckyDates = [] }) => {
    const today = new Date();
    const alternatives = [];

    for (let i = 1; i <= 30; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        const day = date.getDate();
        const singleDigit = day > 9 ? [...day.toString()].reduce((a, b) => a + +b, 0) : day;

        if (luckyDates.includes(singleDigit) && alternatives.length < 6) {
            alternatives.push({
                date: date.toISOString().split('T')[0],
                day,
                singleDigit,
                compatibility: 'Excellent',
            });
        }
    }

    if (!alternatives.length) return null;

    return (
        <View style={[styles.sectionCard, styles.blueSection]}>
            <H2 text={title} style={styles.sectionHeader} />

            <View style={styles.flexWrap}>
                {alternatives.map((alt, index) => (
                    <View key={index} style={styles.altCard}>
                        <Text style={styles.altDate}>{formatDate(alt.date)}</Text>
                        <Text style={styles.altDetail}>
                            Day: {alt.day} → Single Digit: {alt.singleDigit}
                        </Text>
                        <View style={styles.altBadge}>
                            <Text style={styles.altBadgeText}>{alt.compatibility}</Text>
                        </View>
                    </View>
                ))}
            </View>

            <View style={styles.blueInfoBox}>
                <Text style={styles.blueInfoTitle}>Why these dates are lucky:</Text>
                <Text style={styles.blueInfoText}>
                    These alternative dates have single digits ({luckyDates.join(', ')}) that match your lucky
                    numbers, ensuring positive energy alignment and successful outcomes.
                </Text>
            </View>
        </View>
    );
};

// ✅ Styles
const styles = StyleSheet.create({
    headerCard: {
        backgroundColor: 'white',
        borderRadius: ms(8),
        elevation: 4,
        marginBottom: ms(15),
    },
    gradient: { borderRadius: ms(8), padding: ms(15) },
    headerText: {
        color: 'white',
        fontSize: fs.m,
        lineHeight: ms(22),
        fontWeight: '500',
        textAlign: 'justify',
    },
    highlight: { color: '#09FF00', fontWeight: '600' },

    profileCard: {
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        backgroundColor: 'white',
        elevation: 3,
        borderRadius: ms(10),
        paddingVertical: ms(10),
        marginVertical: ms(15),
    },
    profileItem: { alignItems: 'center' },
    centerText: { textAlign: 'center' },

    sectionCard: { marginVertical: ms(10) },
    sectionHeader: { marginBottom: ms(10) },

    flexWrap: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },

    greenSection: {},
    // greenSection: { backgroundColor: '#ECFDF5', borderColor: '#A7F3D0' },
    luckyCard: {
        width: '48%',
        backgroundColor: '#D1FAE5',
        borderColor: '#A7F3D0',
        borderRadius: ms(8),
        borderWidth: 1,
        padding: ms(10),
        marginBottom: ms(10),
    },
    luckyDate: { fontSize: fs.sl, fontWeight: 'bold', color: '#065F46' },
    luckyDetail: { fontSize: fs.m, color: '#047857', marginVertical: 3 },
    luckyBadge: {
        backgroundColor: '#A7F3D0',
        borderRadius: 20,
        alignSelf: 'center',
        paddingVertical: 4,
        paddingHorizontal: 10,
    },
    luckyBadgeText: { fontSize: fs.s, color: '#065F46', fontWeight: '600' },
    greenInfoBox: {
        backgroundColor: '#D1FAE5',
        borderRadius: ms(8),
        padding: ms(10),
    },
    greenInfoTitle: { fontSize: fs.sl, fontWeight: '600', color: '#065F46' },
    greenInfoText: { fontSize: fs.m, color: '#065F46', lineHeight: ms(20), textAlign: 'justify' },

    unluckyCard: {
        backgroundColor: '#FEE2E2',
        borderColor: '#FECACA',
        borderWidth: 1,
        borderRadius: ms(8),
        padding: ms(10),
        marginBottom: ms(10),
    },
    rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    unluckyDate: { fontSize: fs.sl, fontWeight: 'bold', color: '#991B1B' },
    unluckyDetail: { fontSize: fs.m, color: '#B91C1C' },
    unluckyBadge: {
        backgroundColor: '#FCA5A5',
        borderRadius: 20,
        paddingVertical: 4,
        paddingHorizontal: 10,
    },
    unluckyBadgeText: { fontSize: fs.s, color: '#7F1D1D', fontWeight: '600' },
    redInfoBox: { backgroundColor: '#FEE2E2', padding: ms(10), borderRadius: ms(8) },
    redInfoTitle: { fontSize: fs.sl, fontWeight: '600', color: '#991B1B' },
    redInfoText: {
        fontSize: fs.m,
        color: '#B91C1C',
        lineHeight: ms(25),
        textAlign: 'justify',
    },

    blueSection: { backgroundColor: '#EFF6FF', borderColor: '#BFDBFE' },
    altCard: {
        width: '48%',
        backgroundColor: '#DBEAFE',
        borderColor: '#BFDBFE',
        borderRadius: ms(8),
        borderWidth: 1,
        padding: ms(10),
        marginBottom: ms(10),
    },
    altDate: { fontSize: fs.sl, fontWeight: 'bold', color: '#1E40AF', textAlign: 'center' },
    altDetail: { fontSize: fs.m, color: '#1D4ED8', textAlign: 'center', marginVertical: 3 },
    altBadge: {
        backgroundColor: '#BFDBFE',
        borderRadius: 20,
        alignSelf: 'center',
        paddingVertical: 4,
        paddingHorizontal: 10,
    },
    altBadgeText: { fontSize: fs.s, color: '#1E3A8A', fontWeight: '600' },
    blueInfoBox: { backgroundColor: '#DBEAFE', padding: ms(10), borderRadius: ms(8) },
    blueInfoTitle: { fontSize: fs.sl, fontWeight: '600', color: '#1D4ED8' },
    blueInfoText: {
        fontSize: fs.m,
        color: '#1D4ED8',
        lineHeight: ms(25),
        textAlign: 'justify',
    },
});

export default LaunchDateAnalysis;
