import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useSelector } from 'react-redux';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import { selectNumeroInsights } from '../../store/numeroInsightsSlice';
import { selectUser } from '../../store/userSlice';
import InsightLayout from './InsightLayout';
import ContentCard from '../../components/utils/ContentCard';
import NumberInCircle from '../../components/utils/NumberInCircle';
import UsingChaldeanSystemDisclaimer from '../../components/disclaimer/UsingChaldeanSystemDisclaimer';
import { formatDate } from '../../utils/dateCalculationFunction';

export default function NameCompatibility() {
    const insights = useSelector(selectNumeroInsights);
    const user = useSelector(selectUser);

    const psychicNumber = insights?.psychicNumber || 0;
    const destinyNumber = insights?.destinyNumber || 0;
    const nameNumberChaldean = user?.userDetails?.nameNumber || 0;
    const nameNumberPythagorean = user?.userDetails?.pythagoreanNumber || 0;
    const nameInterpretation = insights?.nameInterpretation || {};
    const soulUrge = insights?.soulUrge || {};
    const personality = insights?.personality || {};

    const fullName = user?.fullName || 'John Doe';
    const dateOfBirth = user?.userDetails?.dob || '1st Jan 1900';

    return (
        <InsightLayout title="Name Compatibility">
            <ScrollView contentContainerStyle={styles.container}>

                {/* Personal Info */}
                <View style={styles.infoContainer}>
                    <View style={styles.infoBox}>
                        <View style={styles.iconCircle}>
                            <Text style={styles.icon}>📝</Text>
                        </View>
                        <View>
                            <Text style={styles.label}>Full Name</Text>
                            <Text style={styles.value}>{fullName}</Text>
                        </View>
                    </View>

                    <View style={styles.infoBox}>
                        <View style={styles.iconCircle}>
                            <Text style={styles.icon}>🗓️</Text>
                        </View>
                        <View>
                            <Text style={styles.label}>Date of Birth</Text>
                            <Text style={styles.value}>{formatDate(dateOfBirth)}</Text>
                        </View>
                    </View>
                </View>

                {/* Number Circles */}
                <View style={styles.numberGrid}>
                    <NumberInCircle number={psychicNumber} title="Psychic Number" size={60} titleStyle={styles.circleTitle} />
                    <NumberInCircle number={destinyNumber} title="Destiny Number" size={60} titleStyle={styles.circleTitle} />
                    <NumberInCircle number={nameNumberChaldean} title="Name Number (Chaldean)" size={60} titleStyle={styles.circleTitle} />
                    <NumberInCircle number={nameNumberPythagorean} title="Name Number (Pythagorean)" size={60} titleStyle={styles.circleTitle} />
                </View>

                {/* What is Name Number */}
                <ContentCard heading="What is Name Number?">
                    <Text style={styles.paragraph}>
                        A Name Number is calculated by converting the letters of your full name into numbers using a numerology system. It reveals your outward personality, influence, career path, and how others perceive your energy.
                    </Text>

                    <Text style={[styles.paragraph, styles.mt2]}>
                        <Text style={styles.bold}>In Chaldean Numerology</Text> (used in this app), names are evaluated based on ancient vibrational values.
                    </Text>

                    <Text style={[styles.paragraph, styles.mt2]}>
                        <Text style={styles.bold}>In Pythagorean Numerology</Text>, names are analyzed using modern Western values. While we show both, all recommendations in this app are based on the Chaldean system.
                    </Text>
                </ContentCard>

                {/* Name Interpretation */}
                <ContentCard heading="Name Interpretation">
                    {nameInterpretation?.content?.split('$').map((text, index) => (
                        <Text key={index} style={[styles.paragraph, styles.mt2]}>
                            {index === 0 && (
                                <Text style={styles.bold}>{fullName.split(' ')[0]}, </Text>
                            )}
                            {text}
                        </Text>
                    ))}
                </ContentCard>

                {/* Additional Key Numbers */}
                <ContentCard heading="Additional Key Numbers in Your Name">
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>
                            1. Soul Urge Number (Heart's Desire Number): {soulUrge?.soulUrgeNumber}
                        </Text>
                        <Text style={styles.paragraph}>
                            {soulUrge?.interpretation || 'No description available.'}
                        </Text>
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>
                            2. Personality Number: {personality?.personalityNumber}
                        </Text>
                        <Text style={styles.paragraph}>
                            {personality?.interpretation || 'No description available.'}
                        </Text>
                    </View>
                </ContentCard>

                <UsingChaldeanSystemDisclaimer />

            </ScrollView>
        </InsightLayout>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: scale(16),
        paddingBottom: verticalScale(40),
    },
    infoContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: verticalScale(20),
        flexWrap: 'wrap',
        gap: scale(12),
    },
    infoBox: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '48%',
    },
    iconCircle: {
        width: scale(40),
        height: scale(40),
        borderRadius: scale(20),
        backgroundColor: '#3B82F6',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: scale(10),
    },
    icon: {
        fontSize: moderateScale(18),
        color: '#fff',
    },
    label: {
        fontSize: moderateScale(10),
        color: '#6B7280',
    },
    value: {
        fontSize: moderateScale(13),
        fontWeight: '500',
    },
    numberGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: scale(12),
        marginBottom: verticalScale(24),
    },
    circleTitle: {
        textAlign: 'center',
        fontSize: moderateScale(10),
    },
    paragraph: {
        fontSize: moderateScale(12),
        lineHeight: moderateScale(18),
        textAlign: 'justify',
        color: '#111827',
    },
    mt2: {
        marginTop: verticalScale(8),
    },
    bold: {
        fontWeight: 'bold',
    },
    section: {
        marginBottom: verticalScale(12),
    },
    sectionTitle: {
        fontSize: moderateScale(13),
        fontWeight: '600',
        marginBottom: verticalScale(4),
    },
});