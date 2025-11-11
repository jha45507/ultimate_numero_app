import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { scale, moderateScale, verticalScale, ms } from 'react-native-size-matters';
import Wrapper from '../../../Wrapper';
import { H2, Para } from '../../../../common/TestTag';
import { Circle } from '../../../../common/input';
import LinearGradient from 'react-native-linear-gradient';
import { Colors } from '../../../../common/color';
import { fs } from '../../../../common/fontSize';
import { Warning } from '../../../../common/UsingChaldeanSystemDisclaimer';
import { formatDate } from '../../../../utils/dateCalculationFunction';

const Result = ({ route }) => {
    const {
        dateOfBirth = '',
        psychicNumber = 0,
        destinyNumber = 0,
        luckyNumbers = [],
        meetingDates = {}
    } = route.params.data || {};

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    // Convert meetingDates object to array and process results
    const meetingDatesList = Object.values(meetingDates);
    const luckyResults = meetingDatesList.filter((d) => d.isLucky);
    const notLuckyResults = meetingDatesList.filter((d) => !d.isLucky);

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
                        <Text style={styles.highlight}>{formatDate(dateOfBirth)}</Text>, here's the analysis of your
                        potential meeting dates.
                    </Text>
                </LinearGradient>
            </View>

            <View style={{ backgroundColor: 'white', elevation: 4, padding: ms(10), borderRadius: ms(10) }}>
                <H2 text="Your Numerological Profile" />
                <View style={styles.rowCenter}>
                    <View>
                        <Circle num={psychicNumber} />
                        <Para text="Psychic Number" />
                    </View>

                    <View>
                        <Circle num={destinyNumber} />
                        <Para text="Destiny Number" />
                    </View>
                </View>
            </View>

            {/* Lucky Dates Section */}
            {luckyResults.length > 0 && (
                <View>
                    <H2 text="Your Lucky Meeting Dates" style={{ marginVertical: ms(15) }} />
                    <View style={styles.grid}>
                        {luckyResults.map((result, index) => (
                            <View key={index} style={styles.greenCard}>
                                <Text style={styles.greenDate}>{formatDate(result.original)}</Text>
                                <Text style={styles.greenSub}>
                                    Day: {result.day} → Single Digit: {result.singleDigit}
                                </Text>
                                <Text style={styles.greenTag}>Lucky Date</Text>
                            </View>
                        ))}
                    </View>

                    {/* Benefits */}
                    <View style={styles.greenInfoBox}>
                        <Text style={[styles.headingSm, { color: '#166534' }]}>
                            Benefits of these dates:
                        </Text>
                        {[
                            'Enhanced communication and understanding',
                            'Positive energy flow for successful outcomes',
                            'Increased chances of favorable impressions',
                            'Better harmony and mutual respect',
                        ].map((text, i) => (
                            <View key={i} style={styles.listItem}>
                                <Text style={styles.greenBullet}>✓</Text>
                                <Text style={styles.greenText}>{text}</Text>
                            </View>
                        ))}
                    </View>
                </View>
            )}

            {/* Not Lucky Dates Section */}
            {notLuckyResults.length > 0 && (
                <View>
                    <H2 text="Dates to Reconsider" />
                    <View style={styles.grid}>
                        {notLuckyResults.map((result, index) => (
                            <View key={index} style={styles.redCard}>
                                <View style={styles.rowBetween}>
                                    <View>
                                        <Text style={styles.redDate}>{formatDate(result.original)}</Text>
                                        <Text style={styles.redSub}>
                                            Day: {result.day} → Single Digit: {result.singleDigit}
                                        </Text>
                                    </View>
                                    <View style={styles.redTagBox}>
                                        <Text style={styles.redTag}>Not Recommended</Text>
                                    </View>
                                </View>
                            </View>
                        ))}
                    </View>

                    {/* Potential Challenges */}
                    <View style={styles.redInfoBox}>
                        <Text style={[styles.headingSm, { color: '#991b1b' }]}>
                            Potential challenges:
                        </Text>
                        {[
                            'May face communication barriers',
                            'Reduced energy alignment',
                            'Higher chances of misunderstandings',
                        ].map((text, i) => (
                            <View key={i} style={styles.listItem}>
                                <Text style={styles.redBullet}>⚠</Text>
                                <Text style={styles.redText}>{text}</Text>
                            </View>
                        ))}
                    </View>
                </View>
            )}

            {/* Alternate Dates */}
            <View style={{ marginTop: ms(15) }}>
                <AlternateDate luckyDates={luckyNumbers} />
            </View>
            {/* Important Note */}
            <Warning text={`Lucky meeting dates are calculated based on numerological compatibility with your birth date.\n\nWhile numerological guidance can enhance positive energy, the success of meetings also depends on preparation, mutual respect, and clear communication.`} />
        </Wrapper>
    );
}

const AlternateDate = ({ title = "Alternative Lucky Dates", luckyDates = [] }) => {

    // Generate alternative dates based on lucky numbers
    const generateAlternativeDates = () => {
        const alternatives = [];
        const today = new Date();

        for (let i = 1; i <= 30; i++) {
            const futureDate = new Date(today);
            futureDate.setDate(today.getDate() + i);
            const day = futureDate.getDate();
            const singleDigit =
                day > 9
                    ? day
                        .toString()
                        .split('')
                        .reduce((sum, digit) => sum + parseInt(digit), 0)
                    : day;

            if (luckyDates.includes(singleDigit) && alternatives.length < 6) {
                alternatives.push({
                    date: futureDate.toISOString().split('T')[0],
                    day: day,
                    singleDigit: singleDigit,
                    compatibility: luckyDates.includes(singleDigit)
                        ? 'Excellent'
                        : 'Good',
                });
            }
        }

        return alternatives;
    };

    const alternativeDates = generateAlternativeDates();

    if (alternativeDates.length === 0) return null;

    return (
        <View style={styles.cardContainer}>
            <H2 text={title} style={{ marginVertical: ms(10) }} />
            <FlatList
                data={alternativeDates}
                numColumns={2}
                keyExtractor={(item, index) => index.toString()}
                columnWrapperStyle={styles.columnWrapper}
                renderItem={({ item }) => (
                    <View style={styles.dateBox}>
                        <Text style={styles.dateText}>{formatDate(item.date)}</Text>
                        <Text style={styles.subText}>
                            Day: {item.day} → Single Digit: {item.singleDigit}
                        </Text>
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>{item.compatibility}</Text>
                        </View>
                    </View>
                )}
            />

            <View style={styles.infoBox}>
                <Text style={styles.infoTitle}>Why these dates are lucky:</Text>
                <Text style={styles.infoText}>
                    These alternative dates have single digits ({luckyDates.join(', ')})
                    that match your lucky numbers, ensuring positive energy alignment and
                    successful outcomes.
                </Text>
            </View>
        </View>
    );
};

export default Result

const styles = StyleSheet.create({
    headerCard: {
        backgroundColor: 'white',
        borderRadius: ms(5),
        elevation: 5,
        marginBottom: ms(15),
    },
    headerText: {
        color: 'white',
        fontSize: fs.m,
        textAlign: 'justify',
        lineHeight: ms(22),
        fontWeight: '500',
    },
    gradient: { borderRadius: ms(5), paddingVertical: ms(15), paddingHorizontal: ms(15) },
    highlight: {
        fontSize: fs.m,
        color: 'rgba(9, 255, 0, 1)', fontWeight: '600'
    },
    scrollContainer: {
        paddingBottom: verticalScale(30),
    },
    centeredContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: verticalScale(40),
    },
    paraMd: {
        fontSize: moderateScale(14),
        color: '#374151',
        textAlign: 'center',
        marginBottom: verticalScale(10),
    },
    primaryButton: {
        backgroundColor: '#4f46e5',
        paddingVertical: verticalScale(10),
        paddingHorizontal: scale(20),
        borderRadius: moderateScale(6),
    },
    buttonText: {
        color: '#fff',
        fontWeight: '600',
    },
    textCenter: {
        alignItems: 'center',
        marginBottom: verticalScale(20),
    },
    paraSm: {
        fontSize: moderateScale(13),
        color: '#374151',
        textAlign: 'center',
        marginBottom: verticalScale(10),
    },
    bold: {
        fontWeight: '700',
    },
    rowCenter: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: scale(20),
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: scale(10),
        marginBottom: verticalScale(10),
    },
    greenCard: {
        flex: 1,
        backgroundColor: '#dcfce7',
        borderColor: '#bbf7d0',
        borderWidth: 1,
        borderRadius: moderateScale(8),
        padding: moderateScale(10),
        alignItems: 'center',
    },
    greenDate: {
        fontSize: fs.m,
        fontWeight: '600',
        color: '#166534',
    },
    greenSub: {
        fontSize: fs.sm,
        color: '#15803d',
        marginVertical: verticalScale(4),
    },
    greenTag: {
        fontSize: moderateScale(12),
        fontWeight: '600',
        backgroundColor: '#86efac',
        color: '#14532d',
        borderRadius: moderateScale(20),
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(4),
    },
    greenInfoBox: {
        backgroundColor: '#dcfce7',
        borderRadius: moderateScale(8),
        padding: moderateScale(10),
        marginTop: verticalScale(10),
    },
    headingSm: {
        fontSize: fs.m,
        fontWeight: '600',
        marginBottom: verticalScale(6),
    },
    listItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: verticalScale(4),
    },
    greenBullet: {
        color: '#15803d',
        fontSize: fs.sl,
        marginRight: scale(6),
    },
    greenText: {
        color: '#15803d',
        fontSize: fs.m,
        // flex: 1,
    },
    redCard: {
        flex: 1,
        backgroundColor: '#fee2e2',
        borderColor: '#fecaca',
        borderWidth: 1,
        borderRadius: moderateScale(8),
        padding: moderateScale(10),
    },
    rowBetween: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    redDate: {
        fontSize: moderateScale(14),
        fontWeight: '700',
        color: '#991b1b',
    },
    redSub: {
        fontSize: moderateScale(12),
        color: '#b91c1c',
    },
    redTagBox: {
        backgroundColor: '#fecaca',
        borderRadius: moderateScale(20),
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(4),
    },
    redTag: {
        color: '#7f1d1d',
        fontSize: moderateScale(12),
        fontWeight: '600',
    },
    redInfoBox: {
        backgroundColor: '#fee2e2',
        borderRadius: moderateScale(8),
        padding: moderateScale(10),
        marginTop: verticalScale(10),
    },
    redBullet: {
        color: '#b91c1c',
        fontSize: fs.xl,
        fontWeight: 'bold',
        marginRight: scale(6),
    },
    redText: {
        color: '#991b1b',
        fontSize: fs.sm,
        flex: 1,
    },
    noteContainer: {
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    noteIcon: {
        fontSize: moderateScale(20),
        color: '#f59e0b',
        marginRight: scale(8),
    },
    noteContent: {
        flex: 1,
    },
    noteText: {
        fontSize: moderateScale(12),
        color: '#92400e',
        marginBottom: verticalScale(4),
    },
    cardContainer: {
        backgroundColor: '#EBF5FF',
        borderColor: '#BFDBFE',
    },
    columnWrapper: {
        justifyContent: 'space-between',
        marginBottom: verticalScale(10),
    },
    dateBox: {
        flex: 1,
        backgroundColor: '#DBEAFE',
        borderWidth: 1,
        borderColor: '#BFDBFE',
        borderRadius: moderateScale(10),
        padding: moderateScale(12),
        margin: scale(5),
        alignItems: 'center',
    },
    dateText: {
        fontSize: moderateScale(14),
        fontWeight: 'bold',
        color: '#1E40AF',
        marginBottom: verticalScale(6),
        textAlign: 'center',
    },
    subText: {
        fontSize: moderateScale(12),
        color: '#1D4ED8',
        marginBottom: verticalScale(6),
        textAlign: 'center',
    },
    badge: {
        backgroundColor: '#BFDBFE',
        borderRadius: 20,
        paddingVertical: verticalScale(4),
        paddingHorizontal: scale(10),
    },
    badgeText: {
        color: '#1E3A8A',
        fontWeight: '600',
        fontSize: moderateScale(12),
        textAlign: 'center',
    },
    infoBox: {
        backgroundColor: '#DBEAFE',
        borderRadius: moderateScale(10),
        padding: moderateScale(12),
        marginTop: verticalScale(10),
    },
    infoTitle: {
        fontWeight: 'bold',
        color: '#1E3A8A',
        marginBottom: verticalScale(4),
        fontSize: fs.m,
    },
    infoText: {
        color: '#1E3A8A',
        fontSize: fs.sm,
        lineHeight: moderateScale(20),
        textAlign: 'justify'
    },
});