import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useSelector } from 'react-redux';
import { selectNumeroInsights } from '../../store/numeroInsightsSlice';
import InsightLayout from './InsightLayout';
import ContentCard from '../../components/utils/ContentCard';
import NumberInCircle from '../../components/utils/NumberInCircle';
import { ScaledSheet, moderateScale } from 'react-native-size-matters';

export default function MonthlyPrediction() {
    const insights = useSelector(selectNumeroInsights);

    const currentMonth = new Date().toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
    });

    const monthPrediction = insights?.monthlyPredictions || {
        number: 0,
        personal: { positive: '', negative: '' },
        career: { positive: '', negative: '' },
        finance: { positive: '', negative: '' },
        health: { positive: '', negative: '' },
    };

    const personalMonthNumber = monthPrediction.number || 0;
    const antiWithPsychic = monthPrediction.antiWithPsychic || false;

    const universalMonth = monthPrediction?.universalMonth || new Date().getMonth() + 1;
    const universalMonthSum = universalMonth.toString().split('').reduce((sum, digit) => sum + parseInt(digit), 0);
    const universalMonthAntiWithPsychic = monthPrediction.universalMonthAntiWithPsychic || false;

    const luckyDates = insights?.luckyDates || [];

    const title = antiWithPsychic ? monthPrediction?.negativeTitle : monthPrediction?.positiveTitle;

    const shortDescText = antiWithPsychic
        ? `Your personal month number for ${currentMonth} comes to ${personalMonthNumber}, which does not vibrate well with your Psychic Number. So, this month may bring some challenges or delays.`
        : `Your personal month number for ${currentMonth} comes to ${personalMonthNumber}, which vibrates nicely with your Psychic Number. So, overall, this month will be lucky for you.`;

    const getVibrationText = (isAnti) => (isAnti ? 'unfavorably' : 'favorably');

    return (
        <InsightLayout title="Monthly Prediction">
            <ScrollView contentContainerStyle={styles.container}>
                <View style={styles.dateTagContainer}>
                    <Text style={styles.dateTag}>{currentMonth}</Text>
                </View>

                <ContentCard>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.heading}>Your Personal Month Number</Text>
                        <NumberInCircle number={personalMonthNumber} size={moderateScale(56)} />
                    </View>

                    <Text style={styles.para}>
                        Universal Month for {currentMonth} comes to {universalMonthSum} (
                        {universalMonth.toString().split('').join('+')}={universalMonthSum}), which vibrates{' '}
                        {getVibrationText(universalMonthAntiWithPsychic)} with your Psychic number.
                    </Text>

                    <Text style={[styles.para, styles.marginTop]}>{shortDescText}</Text>
                    <Text style={[styles.para, styles.marginTop]}>{title}</Text>
                </ContentCard>

                <ContentCard heading="Lucky Dates">
                    <Text style={styles.para}>These dates are specially aligned for this month.</Text>
                    <View style={styles.datesContainer}>
                        {luckyDates.length > 0 ? (
                            luckyDates.map((num, index) => (
                                <NumberInCircle key={index} number={num} size={moderateScale(40)} />
                            ))
                        ) : (
                            <Text style={styles.paraMuted}>No lucky numbers available</Text>
                        )}
                    </View>
                    <Text style={styles.paraMuted}>Mark these dates in your calendar for important activities and decisions.</Text>
                </ContentCard>

                <ContentCard heading="Personal & Relationships">
                    <Text style={styles.para}>
                        {antiWithPsychic
                            ? monthPrediction.relationship?.negative || 'No prediction available'
                            : monthPrediction.relationship?.positive || 'No prediction available'}
                    </Text>
                </ContentCard>

                <ContentCard heading="Career & Work">
                    <Text style={styles.para}>
                        {antiWithPsychic
                            ? monthPrediction.career?.negative || 'No prediction available'
                            : monthPrediction.career?.positive || 'No prediction available'}
                    </Text>
                </ContentCard>

                <ContentCard heading="Finance">
                    <Text style={styles.para}>
                        {antiWithPsychic
                            ? monthPrediction.finance?.negative || 'No prediction available'
                            : monthPrediction.finance?.positive || 'No prediction available'}
                    </Text>
                </ContentCard>

                <ContentCard heading="Health & Wellbeing">
                    <Text style={styles.para}>
                        {antiWithPsychic
                            ? monthPrediction.health?.negative || 'No prediction available'
                            : monthPrediction.health?.positive || 'No prediction available'}
                    </Text>
                </ContentCard>
            </ScrollView>
        </InsightLayout>
    );
}

const styles = ScaledSheet.create({
    container: {
        padding: '16@s',
    },
    dateTagContainer: {
        alignItems: 'flex-end',
        marginBottom: '12@vs',
    },
    dateTag: {
        fontSize: '12@ms',
        backgroundColor: '#E0F2FE',
        color: '#0284C7',
        paddingVertical: '4@vs',
        paddingHorizontal: '12@s',
        borderRadius: '20@s',
        fontWeight: '600',
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '10@vs',
    },
    heading: {
        fontSize: '16@ms',
        fontWeight: '600',
        color: '#1E293B',
    },
    para: {
        fontSize: '13@ms',
        color: '#334155',
        textAlign: 'justify',
    },
    paraMuted: {
        fontSize: '13@ms',
        color: '#64748B',
        fontStyle: 'italic',
    },
    marginTop: {
        marginTop: '10@vs',
    },
    datesContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: '8@s',
        marginTop: '12@vs',
        marginBottom: '10@vs',
    },
});