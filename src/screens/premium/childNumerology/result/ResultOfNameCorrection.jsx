import React from 'react';
import { StyleSheet, Text, View, FlatList } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { moderateScale, ms } from 'react-native-size-matters';
import Wrapper from '../../../Wrapper';
import { Circle, PremiumText } from '../../../../common/input';
import { fs } from '../../../../common/fontSize';
import { H2, Para } from '../../../../common/TestTag';
import { findAddedLetters } from '../../../../utils/helper';

const ResultOfNameCorrection = ({ route }) => {
    const data = route?.params?.data || {};
    console.log(data)
    const isCompatible = data?.isCompatible || false;
    const suggestions = data?.suggestions || {};
    const psychicNumber = data?.psychicNumber;
    const destinyNumber = data?.destinyNumber;
    const name = data?.name || "";

    // ✅ Make sure findAddedLetters is a function, not a boolean
    // const findAddedLetters =
    //     typeof data?.findAddedLetters === 'function'
    //         ? data.findAddedLetters
    //         : () => ({});

    // if (isCompatible || Object.keys(suggestions).length === 0) return null;

    return (
        <Wrapper>
            <PremiumText text="We've analyzed your name based on your birth date: 26 Sep 2025" />

            {/* Numbers Summary */}
            <View style={styles.numberRow}>
                <View>
                    <Circle num={data?.nameNumber} />
                    <Text style={styles.numberLabel}>Name Number</Text>
                </View>

                <View>
                    <Circle num={psychicNumber} />
                    <Text style={styles.numberLabel}>Psychic Number</Text>
                </View>

                <View>
                    <Circle num={destinyNumber} />
                    <Text style={styles.numberLabel}>Destiny Number</Text>
                </View>
            </View>

            {/* Compatibility Result */}
            {isCompatible ? (
                <View style={styles.card}>
                    <H2 text="Name Compatibility Analysis" />
                    <View style={styles.successBox}>
                        <Text style={styles.successName}>{data?.name}</Text>
                        <Para
                            style={styles.successPara}
                            text="Congratulations! Your name is perfectly compatible with your date of birth."
                        />
                        <Para
                            style={styles.successPara}
                            text="Your name vibrates harmoniously with both your psychic and destiny numbers, creating a balanced energy flow throughout your life."
                        />
                    </View>
                </View>
            ) : (
                <View style={styles.card}>
                    <H2 text="Name Compatibility Analysis" />
                    <View style={styles.warningBox}>
                        <Text style={styles.warningName}>{data?.name}</Text>
                        <Para
                            style={styles.warningPara}
                            text="Your name is not fully aligned with your numerological profile."
                        />
                        <Para
                            style={styles.warningPara}
                            text={`This misalignment may be causing subtle blockages or challenges in your life path.\n\nConsider the correction suggestions below.`}
                        />
                    </View>
                </View>
            )}

            {/* Suggestions Section */}
            <View style={{ marginTop: ms(20) }}>
                <H2 text="Name Correction Suggestions" />
                <Para text="Consider these name variations that better align with your numerological profile:" />

                {Object.entries(suggestions).map(([nameNumber, namesList]) => (
                    <View key={nameNumber} style={styles.sectionContainer}>
                        <View style={styles.numberHeader}>
                            <Circle num={parseInt(nameNumber)} />
                            <Text style={styles.heading}>Name Number {nameNumber}</Text>
                        </View>

                        <FlatList
                            data={namesList}
                            keyExtractor={(item, index) => `${nameNumber}-${index}`}
                            renderItem={({ item }) => (
                                <LinearGradient
                                    colors={['#EFF6FF', '#EEF2FF']}
                                    style={styles.suggestionCard}
                                >
                                    <View style={styles.cardContent}>
                                        <View>
                                            <Text style={styles.suggestionText}>{item}</Text>
                                            <Text style={styles.subText}>
                                                {nameNumber === psychicNumber?.toString()
                                                    ? 'Aligns with your psychic number'
                                                    : nameNumber === destinyNumber?.toString()
                                                        ? 'Aligns with your destiny number'
                                                        : `Recommended name number ${nameNumber}`}
                                            </Text>

                                            {Object.keys(findAddedLetters(name, item) || {})?.map(
                                                (part, idx) => (
                                                    <Text key={idx} style={styles.subText}>
                                                        Added Letters (in {part} name):{' '}
                                                        {findAddedLetters(name, item)[part].join(', ')}
                                                    </Text>
                                                )
                                            )}
                                        </View>
                                    </View>
                                </LinearGradient>
                            )}
                        />
                    </View>
                ))}

                <Text style={styles.footerText}>
                    These suggestions maintain the essence of your original name while creating better numerological harmony.
                </Text>
            </View>
        </Wrapper>
    );
};

export default ResultOfNameCorrection;

const styles = StyleSheet.create({
    numberRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        elevation: 2,
        backgroundColor: 'white',
        paddingBottom: ms(10),
        paddingHorizontal: ms(10),
        borderRadius: ms(10),
    },
    numberLabel: {
        fontSize: fs.s,
        fontWeight: '500',
        textAlign: 'center',
        marginTop: 4,
    },
    card: {
        backgroundColor: 'white',
        borderRadius: ms(5),
        elevation: 4,
        marginTop: ms(20),
        padding: ms(15),
    },
    successBox: {
        backgroundColor: '#e8ffeb',
        borderRadius: ms(5),
        padding: ms(10),
        marginTop: ms(10),
    },
    successName: {
        fontSize: fs.xl,
        color: 'green',
        fontWeight: '600',
    },
    successPara: {
        color: 'green',
        fontWeight: '500',
    },
    warningBox: {
        backgroundColor: '#fff8db',
        borderRadius: ms(5),
        padding: ms(10),
        marginTop: ms(10),
    },
    warningName: {
        fontSize: fs.xl,
        color: 'orange',
        fontWeight: '600',
    },
    warningPara: {
        color: 'orange',
        fontWeight: '500',
    },
    sectionTitle: {
        fontSize: moderateScale(16),
        fontWeight: '600',
        color: '#111',
        marginBottom: moderateScale(6),
    },
    description: {
        fontSize: moderateScale(13),
        color: '#333',
        marginBottom: moderateScale(8),
    },
    sectionContainer: {
        marginTop: moderateScale(16),
    },
    numberHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: moderateScale(10),
    },
    heading: {
        fontSize: moderateScale(15),
        fontWeight: '600',
        marginLeft: moderateScale(10),
        color: '#111',
    },
    suggestionCard: {
        borderRadius: moderateScale(12),
        borderWidth: 1,
        borderColor: 'rgba(59,130,246,0.3)',
        padding: moderateScale(12),
        marginBottom: moderateScale(10),
    },
    cardContent: {
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    suggestionText: {
        fontSize: moderateScale(14),
        fontWeight: '600',
        color: '#1E3A8A',
    },
    subText: {
        fontSize: moderateScale(12),
        color: '#2563EB',
        marginTop: moderateScale(4),
    },
    footerText: {
        fontSize: moderateScale(12),
        color: '#6B7280',
        marginTop: moderateScale(10),
        fontStyle: 'italic',
    },
});
