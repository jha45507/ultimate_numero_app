import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import { moderateScale, scale, verticalScale } from 'react-native-size-matters';
import { selectNumeroInsights } from '../../store/numeroInsightsSlice';
import InsightLayout from './InsightLayout';
import ContentCard from '../../components/utils/ContentCard';

export default function LuckyColor() {
    const insights = useSelector(selectNumeroInsights);
    const psychicNumber = insights?.psychicNumber || 0;
    const luckyColors = insights?.luckyColour || [];
    const planetName = insights?.rulingPlanets?.[psychicNumber]?.name || '';

    return (
        <InsightLayout title="Lucky Colors">
            <View style={styles.container}>

                {/* Intro Text */}
                <ContentCard>
                    <Text style={styles.para}>
                        Based on your Psychic Number <Text style={styles.boldText}>{psychicNumber}</Text> (Ruled by <Text style={styles.boldText}>{planetName}</Text>), the
                        following colors are calibrated to enhance your productivity, decision-making, and
                        emotional alignment.
                    </Text>
                </ContentCard>

                {/* Lucky Colors Section */}
                <ContentCard heading="Your Lucky Colors">
                    <Text style={styles.para}>
                        Lucky colors are specific to your numerological profile and can enhance your energy vibration.
                        These colors resonate with your personal frequency and can attract positive energies when used in
                        your daily life.
                    </Text>

                    <View style={styles.colorWrap}>
                        {luckyColors.length > 0 ? (
                            luckyColors.map((color, index) => (
                                <View key={index} style={styles.colorItem}>
                                    <View
                                        style={[
                                            styles.colorCircle,
                                            { backgroundColor: getColorValue(color) }
                                        ]}
                                    />
                                    <Text style={styles.colorLabel}>{color}</Text>
                                </View>
                            ))
                        ) : (
                            <Text style={styles.noData}>No lucky colors available</Text>
                        )}
                    </View>
                </ContentCard>

                {/* Usage Tips Section */}
                <ContentCard heading="How to Maximize Impact">
                    {[
                        'Align key activities with your lucky days.',
                        'Wear or carry your power colours during crucial engagements.',
                        'Avoid conflicting colours/days when clarity and confidence matter most.'
                    ].map((item, index) => (
                        <View key={index} style={styles.bulletRow}>
                            <Text style={styles.bulletMark}>✓</Text>
                            <Text style={styles.bulletText}>{item}</Text>
                        </View>
                    ))}
                </ContentCard>
            </View>
        </InsightLayout>
    );
}

// Helper: Maps color name to actual color value or fallback
const getColorValue = (color) => {
    const map = {
        Red: '#EF4444',
        Blue: '#3B82F6',
        'Light Blue': '#93C5FD',
        Green: '#22C55E',
        'Light Green': '#86EFAC',
        Yellow: '#FACC15',
        Orange: '#FB923C',
        Purple: '#A855F7',
        Pink: '#F472B6',
        Brown: '#92400E',
        White: '#F3F4F6',
        Black: '#1F2937',
        Gray: '#6B7280',
        Golden: '#D97706',
        Silver: '#D1D5DB',
        Turquoise: '#99F6E4',
        'Light Brown': '#FBBF24',
        Khakhi: '#B45309',
        'All Shades of Red': '#DC2626',
    };
    return map[color] || color.toLowerCase();
};

const styles = StyleSheet.create({
    container: {
        padding: scale(16),
    },
    para: {
        fontSize: moderateScale(13),
        textAlign: 'justify',
        marginBottom: verticalScale(8),
    },
    boldText: {
        fontWeight: 'bold',
        color: '#D97706',
    },
    colorWrap: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: scale(16),
        justifyContent: 'flex-start',
        marginTop: verticalScale(10),
    },
    colorItem: {
        alignItems: 'center',
        width: scale(80),
        marginBottom: verticalScale(10),
    },
    colorCircle: {
        width: scale(50),
        height: scale(50),
        borderRadius: scale(25),
        borderWidth: 1,
        borderColor: '#ccc',
        shadowColor: '#000',
        shadowOffset: { width: 1, height: 1 },
        shadowOpacity: 0.15,
        shadowRadius: 2,
        elevation: 3,
    },
    colorLabel: {
        marginTop: verticalScale(6),
        fontSize: moderateScale(12),
        textAlign: 'center',
        fontWeight: '600',
    },
    noData: {
        color: '#999',
        fontSize: moderateScale(12),
        marginTop: verticalScale(10),
    },
    bulletRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginTop: verticalScale(10),
    },
    bulletMark: {
        color: 'green',
        fontSize: moderateScale(16),
        marginRight: scale(8),
    },
    bulletText: {
        fontSize: moderateScale(13),
        textAlign: 'justify',
        flex: 1,
    },
});