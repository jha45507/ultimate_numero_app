import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { moderateScale, ms } from 'react-native-size-matters';
import Wrapper from '../../../../Wrapper';
import LinearGradient from 'react-native-linear-gradient';
import { Colors } from '../../../../../common/color';
import { fs } from '../../../../../common/fontSize';
import { Warning } from '../../../../../common/UsingChaldeanSystemDisclaimer';
import { H2 } from '../../../../../common/TestTag';

const HiringResults = ({ route }) => {
    const {
        ownerDob = '',
        empDob = '',
        brandName = '',
        businessAddress = '',
        isLuckyHiring = false,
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
                        Hiring compatibility analysis for{' '}
                        <Text style={styles.highlight}>{brandName}</Text>
                    </Text>
                </LinearGradient>
            </View>

            {/* Recommendation Card */}
            <View
                style={[
                    styles.card,
                    isLuckyHiring ? styles.greenCard : styles.redCard,
                ]}
            >
                <View style={styles.recommendationBox}>
                    <Text
                        style={[
                            styles.recommendationText,
                            isLuckyHiring ? styles.greenText : styles.redText,
                        ]}
                    >
                        {isLuckyHiring ? 'Recommended for Hiring' : 'Not Recommended for Hiring'}
                    </Text>
                </View>

                <Text
                    style={[
                        styles.description,
                        isLuckyHiring ? styles.greenText : styles.redText,
                    ]}
                >
                    {isLuckyHiring
                        ? "Congratulations! The candidate’s energy aligns with your business. They're an excellent choice for a senior role. For maximum success, choose a lucky joining date aligned with their destiny and psychic numbers."
                        : "The candidate doesn’t meet the minimum compatibility score. Misalignments may cause communication or adaptation issues. For senior roles, consider someone whose energy aligns better with your brand for long-term harmony."}
                </Text>
            </View>

            {/* Business & Employee Details */}
            <H2 text="Business & Employee Details" style={{ marginVertical: ms(10) }} />
            <View style={styles.card}>
                {/* Business Info */}
                <View style={[styles.infoBox, { backgroundColor: '#E0F2FE' }]}>
                    <Text style={[styles.infoHeader, { color: '#075985' }]}>
                        Business Information
                    </Text>
                    <Text style={styles.label}>Brand Name</Text>
                    <Text style={styles.value}>{brandName}</Text>

                    <Text style={styles.label}>Business Address</Text>
                    <Text style={styles.value}>{businessAddress || 'N/A'}</Text>

                    <Text style={styles.label}>Owner DOB</Text>
                    <Text style={styles.value}>{ownerDob}</Text>
                </View>

                {/* Employee Info */}
                <View style={[styles.infoBox, { backgroundColor: '#DCFCE7' }]}>
                    <Text style={[styles.infoHeader, { color: '#166534' }]}>
                        Employee Information
                    </Text>
                    <Text style={styles.label}>Employee DOB</Text>
                    <Text style={styles.value}>{empDob}</Text>

                    <View
                        style={[
                            styles.statusTag,
                            isLuckyHiring ? styles.greenTag : styles.redTag,
                        ]}
                    >
                        <Text
                            style={[
                                styles.statusText,
                                isLuckyHiring ? styles.greenTextDark : styles.redTextDark,
                            ]}
                        >
                            {isLuckyHiring ? 'Can be Hired' : 'Not Recommended'}
                        </Text>
                    </View>
                </View>
            </View>

            {/* Note Section */}
            <Warning text="This analysis provides numerological insights to guide hiring decisions. Always consider qualifications, experience, and overall fit when finalizing." />
        </Wrapper>
    );
}

export default HiringResults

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
    container: {
        padding: moderateScale(16),
        backgroundColor: '#FFFFFF',
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: moderateScale(20),
    },
    message: {
        fontSize: moderateScale(14),
        color: '#374151',
        textAlign: 'center',
        marginBottom: moderateScale(12),
    },
    primaryButton: {
        backgroundColor: '#2563EB',
        paddingVertical: moderateScale(10),
        paddingHorizontal: moderateScale(20),
        borderRadius: moderateScale(8),
    },
    buttonText: {
        color: '#FFF',
        fontSize: moderateScale(14),
        fontWeight: '600',
    },
    title: {
        textAlign: 'center',
        fontSize: moderateScale(16),
        color: '#111827',
        marginBottom: moderateScale(16),
    },
    bold: {
        fontWeight: '700',
    },
    card: {
        backgroundColor: '#FFF',
        borderRadius: moderateScale(10),
        padding: moderateScale(14),
        marginBottom: moderateScale(16),
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    greenCard: {
        backgroundColor: '#ECFDF5',
        borderColor: '#A7F3D0',
    },
    redCard: {
        backgroundColor: '#FEF2F2',
        borderColor: '#FECACA',
    },
    recommendationBox: {
        alignSelf: 'center',
        paddingVertical: moderateScale(8),
        paddingHorizontal: moderateScale(16),
        borderRadius: moderateScale(20),
        borderWidth: 1,
        marginBottom: moderateScale(8),
    },
    recommendationText: {
        fontSize: moderateScale(14),
        fontWeight: '600',
    },
    greenText: {
        color: '#15803D',
        borderColor: '#86EFAC',
    },
    redText: {
        color: '#B91C1C',
        borderColor: '#FCA5A5',
    },
    description: {
        fontSize: fs.m,
        lineHeight: moderateScale(25),
        textAlign: 'justify',
        fontWeight: 400
    },
    sectionTitle: {
        fontSize: moderateScale(15),
        fontWeight: '600',
        color: '#1E3A8A',
        textAlign: 'center',
        marginBottom: moderateScale(10),
    },
    infoBox: {
        borderRadius: moderateScale(8),
        padding: moderateScale(12),
        marginBottom: moderateScale(14),
        borderWidth: 1,
        borderColor: '#CBD5E1',
    },
    infoHeader: {
        fontSize: moderateScale(14),
        fontWeight: '700',
        marginBottom: moderateScale(8),
        textAlign: 'center',
    },
    label: {
        fontSize: moderateScale(12),
        color: '#4B5563',
        textAlign: 'center',
    },
    value: {
        fontSize: moderateScale(13),
        fontWeight: '600',
        color: '#111827',
        textAlign: 'center',
        marginBottom: moderateScale(6),
    },
    statusTag: {
        alignSelf: 'center',
        borderRadius: moderateScale(20),
        paddingVertical: moderateScale(4),
        paddingHorizontal: moderateScale(12),
        marginTop: moderateScale(8),
    },
    greenTag: {
        backgroundColor: '#BBF7D0',
    },
    redTag: {
        backgroundColor: '#FECACA',
    },
    statusText: {
        fontSize: moderateScale(12),
        fontWeight: '600',
    },
    greenTextDark: {
        color: '#166534',
    },
    redTextDark: {
        color: '#991B1B',
    },
    noteCard: {
        backgroundColor: '#FEF3C7',
        borderColor: '#FCD34D',
    },
    noteText: {
        color: '#92400E',
        fontSize: moderateScale(12),
        lineHeight: moderateScale(18),
    },
});