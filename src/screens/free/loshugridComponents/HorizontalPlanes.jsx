import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { moderateScale, scale, verticalScale } from 'react-native-size-matters';

const HorizontalPlanes = ({ planes }) => {
    if (!planes || planes.length === 0) return null;

    const filteredPlanes = planes.filter(plane => plane.count === 0 || plane.count === 3);
    if (filteredPlanes.length === 0) return null;

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Horizontal Planes Analysis</Text>

            <ScrollView contentContainerStyle={styles.listContainer} nestedScrollEnabled>
                {filteredPlanes.map((plane) => {
                    const isPresent = plane.count === 3;
                    const isAbsent = plane.count === 0;

                    return (
                        <View
                            key={`plane-row-${plane.row}`}
                            style={[
                                styles.card,
                                isPresent ? styles.presentCard : isAbsent ? styles.absentCard : styles.neutralCard,
                            ]}
                        >
                            <View style={styles.headerRow}>
                                <Text style={styles.planeTitle}>
                                    {plane.arrowData?.arrowName || `Horizontal Plane ${plane.row}`}
                                </Text>

                                <View style={styles.numRow}>
                                    {plane.values.map((num, idx) => (
                                        <View
                                            key={`plane-num-${plane.row}-${idx}`}
                                            style={[
                                                styles.numberBubble,
                                                plane.presentNumbers.includes(num)
                                                    ? styles.numberBubbleActive
                                                    : styles.numberBubbleInactive,
                                            ]}
                                        >
                                            <Text
                                                style={[
                                                    styles.numberText,
                                                    plane.presentNumbers.includes(num)
                                                        ? styles.numberTextActive
                                                        : styles.numberTextInactive,
                                                ]}
                                            >
                                                {num}
                                            </Text>
                                        </View>
                                    ))}
                                </View>
                            </View>

                            {isPresent && plane.arrowData?.present?.length > 0 && (
                                <View style={styles.arrowSection}>
                                    <Text style={styles.arrowTitlePresent}>Present Arrow</Text>
                                    {plane.arrowData.present.map((item, idx) => (
                                        <Text key={`present-${plane.row}-${idx}`} style={styles.arrowText}>
                                            • {item}
                                        </Text>
                                    ))}
                                </View>
                            )}

                            {isAbsent && plane.arrowData?.absent?.length > 0 && (
                                <View style={styles.arrowSection}>
                                    <Text style={styles.arrowTitleAbsent}>
                                        {plane.arrowData.missingArrowName || 'Missing Arrow'}
                                    </Text>
                                    {plane.arrowData.absent.map((item, idx) => (
                                        <Text key={`absent-${plane.row}-${idx}`} style={styles.arrowText}>
                                            • {item}
                                        </Text>
                                    ))}
                                </View>
                            )}
                        </View>
                    );
                })}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: verticalScale(16),
        padding: scale(12),
        borderWidth: 2,
        borderColor: '#e5e7eb',
        borderRadius: moderateScale(12),
    },
    heading: {
        fontSize: moderateScale(16),
        fontWeight: '600',
        marginBottom: verticalScale(10),
    },
    listContainer: {
        paddingBottom: verticalScale(10),
    },
    card: {
        borderRadius: moderateScale(10),
        padding: scale(12),
        marginBottom: verticalScale(12),
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
        backgroundColor: '#fff',
    },
    presentCard: {
        backgroundColor: '#e6f4ea',
        borderColor: '#86efac',
        borderWidth: 1,
    },
    absentCard: {
        backgroundColor: '#fee2e2',
        borderColor: '#f87171',
        borderWidth: 1,
    },
    neutralCard: {
        backgroundColor: '#f9fafb',
        borderColor: '#d1d5db',
        borderWidth: 1,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        marginBottom: verticalScale(8),
    },
    planeTitle: {
        fontSize: moderateScale(14),
        fontWeight: '500',
        color: '#111827',
        marginBottom: verticalScale(6),
        flexShrink: 1,
    },
    numRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    numberBubble: {
        width: scale(32),
        height: scale(32),
        borderRadius: scale(16),
        alignItems: 'center',
        justifyContent: 'center',
        marginHorizontal: scale(2),
        marginBottom: verticalScale(4),
    },
    numberBubbleActive: {
        backgroundColor: '#3b82f6',
    },
    numberBubbleInactive: {
        backgroundColor: '#e5e7eb',
    },
    numberText: {
        fontSize: moderateScale(13),
        fontWeight: '500',
    },
    numberTextActive: {
        color: '#fff',
    },
    numberTextInactive: {
        color: '#6b7280',
    },
    arrowSection: {
        marginTop: verticalScale(6),
    },
    arrowTitlePresent: {
        fontSize: moderateScale(13),
        fontWeight: '600',
        color: '#15803d',
        marginBottom: verticalScale(4),
    },
    arrowTitleAbsent: {
        fontSize: moderateScale(13),
        fontWeight: '600',
        color: '#b91c1c',
        marginBottom: verticalScale(4),
    },
    arrowText: {
        fontSize: moderateScale(12),
        color: '#374151',
        lineHeight: verticalScale(18),
        marginBottom: verticalScale(4),
    },
});

export default HorizontalPlanes;