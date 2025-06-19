import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import { moderateScale, scale, verticalScale } from 'react-native-size-matters';
import { selectNumeroInsights } from '../../store/numeroInsightsSlice';
import { selectUser } from '../../store/userSlice';
import InsightLayout from './InsightLayout'; // Assume this is wrapped correctly for React Native
import NumberInCircle from '../../components/utils/NumberInCircle';
import ContentCard from '../../components/utils/ContentCard';
import { formatDate } from '../../utils/dateCalculationFunction';

export default function Knowabout() {
    const insights = useSelector(selectNumeroInsights);
    const user = useSelector(selectUser);

    const nameNumber = user?.userDetails?.nameNumber;
    const psychicNumber = user?.userDetails?.psychicNumber;
    const destinyNumber = user?.userDetails?.destinyNumber;

    const psychicNumberCharacteristics = insights?.psychicCharacteristics || {};
    const rulingPlanets = insights?.rulingPlanets || {};

    const vitalNumbers = {
        psychicNumber: insights?.psychicNumber || 1,
        destinyNumber: insights?.destinyNumber || 4,
        nameNumberChaldean: nameNumber || 5,
        nameNumberPythagorean: 6,
    };

    return (
        <InsightLayout title="Your Numerology Profile">
            <ScrollView contentContainerStyle={styles.container}>
                {/* User Info Section */}
                <View style={styles.infoRow}>
                    <View style={styles.infoItem}>
                        <View style={styles.iconCircle}><Text style={styles.iconText}>📝</Text></View>
                        <View>
                            <Text style={styles.label}>Full Name</Text>
                            <Text style={styles.value}>{user?.fullName || 'Unknown'}</Text>
                        </View>
                    </View>

                    <View style={styles.infoItem}>
                        <View style={styles.iconCircle}><Text style={styles.iconText}>🗓️</Text></View>
                        <View>
                            <Text style={styles.label}>Date of Birth</Text>
                            <Text style={styles.value}>{formatDate(user?.userDetails?.dob)}</Text>
                        </View>
                    </View>
                </View>

                {/* Psychic Number Section */}
                <ContentCard heading="Psychic Number">
                    <Text style={styles.para}>
                        Psychic Number is Single Number of date of birth of a person...
                    </Text>

                    <View style={{ marginTop: verticalScale(10) }}>
                        <NumberInCircle number={psychicNumber} size={50} titleStyle={styles.circleTitle} />
                    </View>

                    <Text style={styles.para}>
                        Your psychic number is <Text style={styles.boldText}>{psychicNumber}</Text>, which is ruled by <Text style={styles.boldText}>{rulingPlanets[psychicNumber]?.name}</Text>.
                    </Text>
                    <Text style={styles.para}>
                        {rulingPlanets[psychicNumber]?.description}
                    </Text>
                </ContentCard>

                {/* Destiny Number Section */}
                <ContentCard heading="Destiny Number/Life Path Number">
                    <Text style={styles.para}>
                        Destiny Number is sum total of single number of Date number, Month Number & Year Number...
                    </Text>

                    <View style={{ marginTop: verticalScale(10) }}>
                        <NumberInCircle number={destinyNumber} size={50} titleStyle={styles.circleTitle} />
                    </View>

                    <Text style={styles.para}>
                        Your destiny number is <Text style={styles.boldText}>{destinyNumber}</Text>, which is ruled by <Text style={styles.boldText}>{rulingPlanets[destinyNumber]?.name}</Text>.
                    </Text>
                    <Text style={styles.para}>
                        {rulingPlanets[destinyNumber]?.description}
                    </Text>
                </ContentCard>

                {/* Relationship Section */}
                <ContentCard heading="Relationship Between Your Psychic Number and Destiny Number">
                    <Text style={styles.para}>{insights?.remarkForDOBRelationship}</Text>
                </ContentCard>

                {/* Strengths Section */}
                <ContentCard heading="Your Strengths">
                    {psychicNumberCharacteristics?.psychicStrength?.length > 0 ? (
                        psychicNumberCharacteristics.psychicStrength.map((item, index) => (
                            <View key={index} style={styles.bulletItem}>
                                <Text style={styles.bullet}>✓</Text>
                                <Text style={styles.para}>{item}</Text>
                            </View>
                        ))
                    ) : (
                        <Text style={styles.noData}>No characteristics available for your Psychic Number.</Text>
                    )}
                </ContentCard>

                {/* Areas to Work On */}
                <ContentCard heading="Areas to Work On">
                    {psychicNumberCharacteristics?.psychicAreaToFocus?.length > 0 ? (
                        psychicNumberCharacteristics.psychicAreaToFocus.map((item, index) => (
                            <View key={index} style={styles.bulletItem}>
                                <Text style={styles.bullet}>✓</Text>
                                <Text style={styles.para}>{item}</Text>
                            </View>
                        ))
                    ) : (
                        <Text style={styles.noData}>No characteristics available for your Psychic Number.</Text>
                    )}
                </ContentCard>
            </ScrollView>
        </InsightLayout>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: scale(16),
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: verticalScale(16),
    },
    infoItem: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '48%',
    },
    iconCircle: {
        width: scale(28),
        height: scale(28),
        borderRadius: scale(14),
        backgroundColor: '#FF6B6B',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: scale(8),
    },
    iconText: {
        color: '#fff',
        fontSize: moderateScale(14),
    },
    label: {
        fontSize: moderateScale(12),
        color: '#888',
    },
    value: {
        fontSize: moderateScale(14),
        fontWeight: '600',
    },
    para: {
        fontSize: moderateScale(13),
        textAlign: 'justify',
        marginTop: verticalScale(8),
    },
    boldText: {
        color: '#D97706',
        fontWeight: 'bold',
    },
    bulletItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginTop: verticalScale(8),
    },
    bullet: {
        color: 'green',
        fontSize: moderateScale(16),
        marginRight: scale(6),
    },
    noData: {
        color: '#888',
        marginTop: verticalScale(10),
        fontSize: moderateScale(12),
    },
    circleTitle: {
        fontSize: moderateScale(12),
        textAlign: 'center',
    },
});