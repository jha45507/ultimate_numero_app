import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { ms } from 'react-native-size-matters';

import Wrapper from '../../../../Wrapper';
import { Circle } from '../../../../../common/input';
import { H2, H3, Para, Spara } from '../../../../../common/TestTag';
import { fs } from '../../../../../common/fontSize';
import { Colors } from '../../../../../common/color';
import { Information } from '../../../../../common/UsingChaldeanSystemDisclaimer';

const BrandNameResult = ({ route }) => {
    const {
        owner = {},
        psychicNumber = 0,
        destinyNumber = 0,
        nameNumber = 0,
        luckyLetters = [],
        brandNamesResults = [],
    } = route.params.data || {};

    return (
        <Wrapper>
            {/* Header Section */}
            <View style={styles.headerCard}>
                <LinearGradient
                    colors={[Colors.primary, Colors.secondary]}
                    start={{ x: 1, y: 0 }}
                    end={{ x: 0, y: 1 }}
                    style={styles.gradient}
                >
                    <Text style={styles.headerText}>
                        Brand name compatibility analysis for{' '}
                        <Text style={styles.highlight}>{owner.name}</Text>
                    </Text>
                    <Text style={styles.subHeaderText}>
                        Based on numerological analysis of owner details and brand names
                    </Text>
                </LinearGradient>
            </View>

            {/* Owner Numerological Profile */}
            <H2 text="Owner Numerological Profile" />
            <View style={styles.ownerCard}>
                <Text style={styles.ownerName}>{owner.name}</Text>

                <View style={styles.numberRow}>
                    {[
                        { num: nameNumber, label: 'Name Number' },
                        { num: psychicNumber, label: 'Psychic Number' },
                        { num: destinyNumber, label: 'Destiny Number' },
                    ].map(({ num, label }, i) => (
                        <View key={i}>
                            <Circle num={num} />
                            <Spara text={label} fw="600" />
                        </View>
                    ))}
                </View>

                <View style={styles.luckyLetterBox}>
                    <Text style={styles.sectionTitle}>Lucky Letters:</Text>
                    <View style={styles.letterRow}>
                        {luckyLetters.map((letter, idx) => (
                            <View key={idx} style={styles.letterCircle}>
                                <Text style={styles.letterText}>{letter}</Text>
                            </View>
                        ))}
                    </View>
                    <Para text="Starting brand names with these letters is considered auspicious for you." />
                </View>
            </View>

            {/* Brand Names Compatibility */}
            <H2 text="Brand Names Compatibility Analysis" />
            {brandNamesResults.map((result, index) => {
                const { brandName, brandNameNumber, isCompatibleWithDestinyNumber, isCompatibleWithNameNumber, isFirstLetterLucky } = result;
                const bothMatch = isCompatibleWithDestinyNumber && isCompatibleWithNameNumber;
                const isGood = isCompatibleWithDestinyNumber;

                return (
                    <View key={index} style={styles.resultCard}>
                        {/* Brand Summary */}
                        <View style={styles.brandRow}>
                            <View style={styles.brandBox}>
                                <Text style={styles.brandName}>{brandName}</Text>
                                <Circle num={brandNameNumber} />
                            </View>

                            <View style={[styles.tag, isGood ? styles.goodTag : styles.badTag]}>
                                <Text style={isGood ? styles.goodText : styles.badText}>
                                    {bothMatch || isGood ? 'Compatible' : 'Not Compatible'}
                                </Text>
                            </View>
                        </View>

                        {/* Compatibility Breakdown */}
                        <View style={styles.breakdownBox}>
                            <H3 text="Numerological Compatibility:" />
                            <View style={styles.breakdownRow}>
                                {[
                                    {
                                        label: 'Destiny Number',
                                        compatible: isCompatibleWithDestinyNumber,
                                    },
                                    {
                                        label: 'Name Number',
                                        compatible: isCompatibleWithNameNumber,
                                    },
                                ].map(({ label, compatible }, i) => (
                                    <View
                                        key={i}
                                        style={[
                                            styles.breakdownItem,
                                            compatible ? styles.goodBg : styles.badBg,
                                        ]}
                                    >
                                        <Text style={styles.breakdownLabel}>{label}</Text>
                                        <Text style={styles.breakdownValue}>
                                            {compatible ? 'Compatible' : 'Not Compatible'}
                                        </Text>
                                    </View>
                                ))}
                            </View>
                        </View>

                        {/* Recommendations */}
                        <View
                            style={[
                                styles.tipBox,
                                bothMatch
                                    ? styles.goodTip
                                    : !isCompatibleWithDestinyNumber && !isCompatibleWithNameNumber
                                        ? styles.badTip
                                        : styles.warningTip,
                            ]}
                        >
                            <Para
                                text={
                                    bothMatch
                                        ? 'Both your Destiny and Name Numbers align — an ideal combination for visibility, decision-making, and expansion.'
                                        : !isCompatibleWithDestinyNumber && !isCompatibleWithNameNumber
                                            ? 'Neither your Destiny nor Name Number matches. This may create challenges or lack of harmony with your brand’s energy.'
                                            : 'Only one of your numbers aligns. This provides partial support and may slow recognition or growth.'
                                }
                            />
                        </View>

                        {/* First Letter Suggestion */}
                        <View
                            style={[
                                styles.tipBox,
                                isFirstLetterLucky ? styles.goodTip : styles.warningTip,
                            ]}
                        >
                            <H3 text="First Letter Suggestion" />
                            <Para
                                text={`The first letter "${brandName.charAt(0).toUpperCase()}" ${isFirstLetterLucky ? 'matches' : 'does not match'
                                    } your Name and Psychic Number.`}
                            />
                        </View>
                    </View>
                );
            })}

            {/* Disclaimer */}
            <Information
                text="This brand name compatibility analysis is based on numerological principles derived from your personal details."
            />
        </Wrapper>
    );
};

export default BrandNameResult;

const styles = StyleSheet.create({
    headerCard: {
        backgroundColor: 'white',
        borderRadius: ms(5),
        elevation: 5,
        marginBottom: ms(15),
    },
    gradient: { borderRadius: ms(5), paddingVertical: ms(15), paddingHorizontal: ms(15) },
    headerText: {
        color: 'white',
        fontSize: fs.m,
        textAlign: 'justify',
        lineHeight: ms(22),
        fontWeight: '500',
    },
    subHeaderText: {
        color: 'white',
        fontSize: fs.m,
        textAlign: 'justify',
        lineHeight: ms(22),
        fontWeight: '500',
        marginTop: ms(5),
    },
    highlight: { color: 'rgba(9, 255, 0, 1)', fontWeight: '600' },

    ownerCard: {
        backgroundColor: '#EFF6FF',
        // padding: ms(16),
        borderRadius: ms(8),
        marginVertical: ms(15),
    },
    ownerName: {
        fontSize: fs.l,
        fontWeight: '600',
        color: '#1E40AF',
        textAlign: 'center',
        marginBottom: ms(12),
    },
    numberRow: {
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        marginBottom: ms(12),
    },
    luckyLetterBox: {
        backgroundColor: '#DBEAFE',
        padding: ms(12),
        borderRadius: ms(8),
    },
    sectionTitle: {
        color: '#1E3A8A',
        fontWeight: '500',
        marginBottom: ms(8),
        fontSize: fs.m,
    },
    letterRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
    letterCircle: {
        backgroundColor: '#BFDBFE',
        width: ms(32),
        height: ms(32),
        borderRadius: ms(16),
        alignItems: 'center',
        justifyContent: 'center',
        margin: 4,
    },
    letterText: { color: '#1E3A8A', fontWeight: '600' },

    resultCard: {
        backgroundColor: '#F9FAFB',
        borderRadius: ms(8),
        marginBottom: ms(20),
    },
    brandRow: {
        backgroundColor: 'white',
        padding: ms(20),
        elevation: 4,
        borderRadius: ms(10),
        marginTop: ms(10),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-evenly',
    },
    brandBox: { alignItems: 'center' },
    brandName: { fontSize: fs.xl, fontWeight: '500', color: Colors.primary },

    tag: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
    goodTag: { backgroundColor: '#DCFCE7' },
    badTag: { backgroundColor: '#FEE2E2' },
    goodText: { color: '#166534', fontWeight: '600' },
    badText: { color: '#991B1B', fontWeight: '600' },

    breakdownBox: {
        backgroundColor: '#fff',
        borderRadius: ms(8),
        padding: ms(10),
        marginTop: ms(10),
    },
    breakdownRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: ms(15),
    },
    breakdownItem: {
        padding: ms(8),
        borderRadius: ms(6),
        width: '45%',
        alignItems: 'center',
    },
    breakdownLabel: { fontWeight: '500', fontSize: fs.sm },
    breakdownValue: { fontSize: fs.s },
    goodBg: { backgroundColor: '#D1FAE5' },
    badBg: { backgroundColor: '#FECACA' },

    tipBox: { borderRadius: ms(8), padding: ms(12), marginTop: ms(10) },
    goodTip: { backgroundColor: '#ECFDF5' },
    badTip: { backgroundColor: '#FEF2F2' },
    warningTip: { backgroundColor: '#FEF9C3' },
});
