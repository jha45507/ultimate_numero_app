import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { scale, verticalScale, moderateScale, ms } from 'react-native-size-matters';
import LinearGradient from 'react-native-linear-gradient';
import Wrapper from '../../../Wrapper';
import { Circle, Scircle } from '../../../../common/input';
import { fs } from '../../../../common/fontSize';
import { Colors } from '../../../../common/color';
import { H2, Para } from '../../../../common/TestTag';
import { Warning } from '../../../../common/UsingChaldeanSystemDisclaimer';

const Result = ({ route }) => {
    const {
        houseNumber = '',
        houseNumbersDigits = [],
        totalSum = 0,
        singleDigitSum = 0,
        husbandPsychicNumber = 0,
        husbandDestinyNumber = 0,
        wifePsychicNumber = 0,
        wifeDestinyNumber = 0,
        isFriendlyWithPsychic = false,
        isFriendlyWithDestiny = false,
        isFriendlyWithBoth = false,
    } = route.params?.data || {};

    const compatibilityStyles = useMemo(
        () => ({
            bg: isFriendlyWithBoth ? '#ecfdf5' : '#fff1f2',
            text: isFriendlyWithBoth ? 'Perfect for Married Life' : 'Requires Attention',
            color: isFriendlyWithBoth ? '#065f46' : '#991b1b',
            border: isFriendlyWithBoth ? '#bbf7d0' : '#fecaca',
            emoji: isFriendlyWithBoth ? '✓' : '✕',
        }),
        [isFriendlyWithBoth]
    );

    return (
        <Wrapper>
            {/* Header */}
            <LinearGradient
                colors={[Colors.primary, Colors.secondary]}
                start={{ x: 1, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={styles.gradient}
            >
                <Text style={styles.headerText}>
                    Here's the numerological analysis for house number{' '}
                    <Text style={styles.highlight}>{houseNumber}</Text> for your married life
                </Text>
            </LinearGradient>

            {/* Number Calculation */}
            <H2 text="Number Calculation" style={styles.sectionHeader} />
            <View style={styles.card}>
                <Para text={`Extracted numbers from ${houseNumber}:`} style={{ textAlign: 'center' }} />
                <View style={styles.rowWrap}>
                    {houseNumbersDigits.map((digit, index) => (
                        <React.Fragment key={index}>
                            <Para text={digit} />
                            {index < houseNumbersDigits.length - 1 && <Para text=" + " />}
                        </React.Fragment>
                    ))}
                    <Para text={` = ${totalSum}, Reduced to single digit = ${singleDigitSum}`} />
                </View>

                <View style={styles.centerRow}>
                    <Para text="House Number Value" style={styles.centerText} />
                    <Scircle num={singleDigitSum} />
                </View>
            </View>

            {/* Partners' Numbers */}
            <H2 text="Partners' Numerological Profile" style={styles.sectionHeader} />

            <View>
                {/* Husband */}
                <View style={[styles.partnerBox, styles.husbandBox]}>
                    <Text style={[styles.partnerTitle, styles.husbandText]}>Husband</Text>
                    <View style={styles.partnerNumbersRow}>
                        <View>
                            <Circle num={husbandPsychicNumber} />
                            <Para text="Psychic Number" />
                        </View>
                        <View>
                            <Circle num={husbandDestinyNumber} />
                            <Para text="Destiny Number" />
                        </View>
                    </View>
                </View>

                {/* Wife */}
                <View style={[styles.partnerBox, styles.wifeBox]}>
                    <Text style={[styles.partnerTitle, styles.wifeText]}>Wife</Text>
                    <View style={styles.partnerNumbersRow}>
                        <View>
                            <Circle num={wifePsychicNumber} />
                            <Para text="Psychic Number" />
                        </View>
                        <View>
                            <Circle num={wifeDestinyNumber} />
                            <Para text="Destiny Number" />
                        </View>
                    </View>
                </View>
            </View>

            {/* Overall Compatibility */}
            <H2 text="Overall House Compatibility for Marriage" style={styles.sectionHeader} />
            <View style={[styles.compatibilityBox, { backgroundColor: compatibilityStyles.bg, borderColor: compatibilityStyles.border }]}>
                <View style={styles.centerRow}>
                    <View style={[styles.compatibilityPill, { backgroundColor: compatibilityStyles.bg, borderColor: compatibilityStyles.border }]}>
                        <Text style={[styles.compatibilityText, { color: compatibilityStyles.color }]}>
                            {compatibilityStyles.emoji} {compatibilityStyles.text}
                        </Text>
                    </View>
                </View>

                {isFriendlyWithBoth ? (
                    <View>
                        <Text style={[styles.smallPara, styles.successText]}>
                            Excellent! House number {houseNumber} (sum = {singleDigitSum}) is perfectly compatible with both partners’ numerological profiles for married life.
                        </Text>
                        <View style={[styles.benefitsBox, styles.successBg]}>
                            <Text style={[styles.benefitsHeading, styles.successText]}>Benefits for married life:</Text>
                            {[
                                'Promotes harmony and understanding between partners',
                                'Supports financial prosperity and stability',
                                'Enhances family growth and happiness',
                                'Creates positive energy flow for both partners',
                                'Excellent foundation for a successful marriage',
                            ].map((text, i) => (
                                <View key={i} style={styles.benefitItem}>
                                    <Text style={[styles.benefitBullet, styles.successText]}>✓</Text>
                                    <Text style={[styles.smallPara, styles.successText]}>{text}</Text>
                                </View>
                            ))}
                        </View>
                    </View>
                ) : (
                    <View>
                        <Text style={[styles.smallPara, styles.errorText]}>
                            House number {houseNumber} (sum = {singleDigitSum}) may not provide optimal harmony for your married life based on your combined numerological profiles.
                        </Text>
                        <View style={[styles.benefitsBox, styles.errorBg]}>
                            <Text style={[styles.benefitsHeading, styles.errorText]}>Potential challenges:</Text>
                            {[
                                'May require extra effort to maintain marital harmony',
                                'Could affect financial stability and growth',
                                'Might create energy imbalances between partners',
                                "May not fully support both partners' life goals",
                            ].map((text, i) => (
                                <View key={i} style={styles.benefitItem}>
                                    <Text style={[styles.benefitBullet, styles.errorText]}>⚠</Text>
                                    <Text style={[styles.smallPara, styles.errorText]}>{text}</Text>
                                </View>
                            ))}
                        </View>
                    </View>
                )}
            </View>

            {/* Individual Compatibility */}
            <H2 text="Individual Compatibility Analysis" style={styles.sectionHeader} />
            <View>
                <View style={[styles.individualBox, isFriendlyWithPsychic ? styles.successBg : styles.errorBg]}>
                    <Text style={styles.individualHeading}>Psychic Number Compatibility</Text>
                    <View style={styles.centerRow}>
                        <View style={[styles.pill, isFriendlyWithPsychic ? styles.successBg : styles.errorBg]}>
                            <Text style={[styles.pillText, { color: isFriendlyWithPsychic ? '#065f46' : '#991b1b' }]}>
                                {isFriendlyWithPsychic ? 'Compatible' : 'Not Compatible'}
                            </Text>
                        </View>
                    </View>
                    <Text style={[styles.smallPara, { color: isFriendlyWithPsychic ? '#065f46' : '#7f1d1d' }]}>
                        {isFriendlyWithPsychic
                            ? 'House number supports your immediate needs and daily harmony.'
                            : 'House number may not align with your immediate emotional needs.'}
                    </Text>
                </View>

                <View style={[styles.individualBox, isFriendlyWithDestiny ? styles.successBg : styles.errorBg]}>
                    <Text style={styles.individualHeading}>Destiny Number Compatibility</Text>
                    <View style={styles.centerRow}>
                        <View style={[styles.pill, isFriendlyWithDestiny ? styles.successBg : styles.errorBg]}>
                            <Text style={[styles.pillText, { color: isFriendlyWithDestiny ? '#065f46' : '#991b1b' }]}>
                                {isFriendlyWithDestiny ? 'Compatible' : 'Not Compatible'}
                            </Text>
                        </View>
                    </View>
                    <Text style={[styles.smallPara, { color: isFriendlyWithDestiny ? '#065f46' : '#7f1d1d' }]}>
                        {isFriendlyWithDestiny
                            ? 'House number supports your long-term goals and life purpose.'
                            : 'House number may not align with your long-term aspirations.'}
                    </Text>
                </View>
            </View>

            {/* Final Recommendation */}
            <H2 text="Final Recommendation" style={styles.sectionHeader} />
            <View style={[styles.finalBox, { backgroundColor: compatibilityStyles.bg, borderColor: compatibilityStyles.border }]}>
                <Text style={[styles.finalHeading, { color: compatibilityStyles.color }]}>
                    {isFriendlyWithBoth ? 'Highly Recommended for Marriage' : 'Consider Alternative Options'}
                </Text>
                <Text style={[styles.smallPara, { color: compatibilityStyles.color }]}>
                    {isFriendlyWithBoth
                        ? `House number ${houseNumber} creates perfect harmony between both partners and will support a prosperous, happy married life.`
                        : `Consider exploring other house options that provide better compatibility for optimal marital harmony.`}
                </Text>
            </View>

            <Warning text="This analysis considers both partners’ numerological compatibility with the house number. While numerology provides guidance, always consider practical factors like location, budget, and personal preferences when choosing your marital home." />
        </Wrapper>
    );
};

export default Result;

const styles = StyleSheet.create({
    gradient: { borderRadius: ms(5), paddingVertical: ms(15), paddingHorizontal: ms(15) },
    headerText: { color: '#fff', fontSize: fs.m, textAlign: 'justify', lineHeight: ms(22), fontWeight: '500' },
    highlight: { color: '#3fff86ff', fontWeight: '700' },
    sectionHeader: { marginVertical: ms(15) },
    card: { backgroundColor: '#fff', elevation: 4, padding: ms(10), borderRadius: ms(10) },
    rowWrap: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
    centerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
    centerText: { textAlign: 'center', marginRight: ms(10) },
    smallPara: { fontSize: fs.sm, lineHeight: ms(20), textAlign: 'justify' },
    partnerBox: { padding: ms(10), borderRadius: ms(10), borderWidth: 1, elevation: 4 },
    husbandBox: { backgroundColor: '#eff6ff', borderColor: '#dbeafe', marginBottom: ms(15) },
    wifeBox: { backgroundColor: '#fff1f2', borderColor: '#fecaca' },
    partnerTitle: { fontSize: fs.m, fontWeight: '600', textAlign: 'center', marginBottom: verticalScale(8) },
    partnerNumbersRow: { flexDirection: 'row', justifyContent: 'space-evenly', alignItems: 'center' },
    husbandText: { color: '#1e3a8a' },
    wifeText: { color: '#9f1239' },
    compatibilityBox: { padding: ms(10), borderRadius: ms(10), borderWidth: 1, elevation: 4 },
    compatibilityPill: { paddingHorizontal: moderateScale(16), paddingVertical: moderateScale(8), borderRadius: 999, borderWidth: 1 },
    compatibilityText: { fontWeight: '600', fontSize: fs.m },
    benefitsBox: { padding: ms(10), borderRadius: ms(8) },
    benefitsHeading: { fontSize: fs.m, fontWeight: '600', marginBottom: verticalScale(8) },
    benefitItem: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: verticalScale(6) },
    benefitBullet: { marginRight: scale(8), fontSize: moderateScale(16), width: moderateScale(20), textAlign: 'center' },
    individualBox: { padding: moderateScale(12), borderRadius: moderateScale(10), borderWidth: 1, marginBottom: ms(15), elevation: 4 },
    individualHeading: { fontSize: fs.m, fontWeight: '600', textAlign: 'center', marginBottom: verticalScale(8) },
    pill: { paddingHorizontal: moderateScale(10), paddingVertical: moderateScale(6), borderRadius: 999 },
    pillText: { fontWeight: '600', fontSize: fs.m },
    finalBox: { padding: moderateScale(12), borderRadius: moderateScale(10), borderWidth: 1, elevation: 4 },
    finalHeading: { fontSize: moderateScale(16), fontWeight: '700', textAlign: 'center', marginBottom: ms(6) },
    successText: { color: '#065f46' },
    errorText: { color: '#7f1d1d' },
    successBg: { backgroundColor: '#ecfdf5', borderColor: '#bbf7d0' },
    errorBg: { backgroundColor: '#fff1f2', borderColor: '#fecaca' },
});
