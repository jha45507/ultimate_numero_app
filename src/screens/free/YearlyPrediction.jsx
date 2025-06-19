import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { useSelector } from 'react-redux';
import { ScaledSheet, moderateScale } from 'react-native-size-matters';

import { selectNumeroInsights } from '../../store/numeroInsightsSlice';
import InsightLayout from './InsightLayout';
import ContentCard from '../../components/utils/ContentCard';
import NumberInCircle from '../../components/utils/NumberInCircle';
import { generateNumberRange, getMonthName } from '../../utils/helper';

export default function YearlyPrediction() {
    const insights = useSelector(selectNumeroInsights);
    const currentYear = new Date().getFullYear();

    const yearlyPrediction = insights?.yearlyPredictions || {
        number: 0,
        antiWithPsychic: false,
        universalYear: currentYear,
        relationship: { positive: '', negative: '' },
        career: { positive: '', negative: '' },
        finance: { positive: '', negative: '' },
        health: { positive: '', negative: '' },
    };

    const personalYearNumber = yearlyPrediction.number || 0;
    const antiWithPsychic = yearlyPrediction.antiWithPsychic || false;
    const universalYearAntiWithPsychic = yearlyPrediction.universalYearAntiWithPsychic || false;
    const universalYear = yearlyPrediction.universalYear || currentYear;
    const luckyMonths = insights?.luckyMonths || [];

    const universalYearSum = universalYear
        .toString()
        .split('')
        .reduce((sum, digit) => sum + parseInt(digit), 0);

    const getVibrationText = (isAnti) => (isAnti ? 'unfavorably' : 'favorably');
    const getOverallText = (isAnti) => (isAnti ? 'not good' : 'good');

    return (
        <InsightLayout title="Yearly Prediction">
            <View style={styles.container}>
                <View style={styles.dateWrapper}>
                    <View />
                    <Text style={styles.dateText}>{currentYear}</Text>
                </View>

                <ContentCard>
                    <View style={styles.rowBetween}>
                        <Text style={styles.headingSm}>Your Personal Year Number</Text>
                        <NumberInCircle number={personalYearNumber} size={moderateScale(56)} titleStyle={{ display: 'none' }} />
                    </View>

                    <Text style={styles.paraSm}>
                        Universal Year for {universalYear} comes to {universalYearSum} ({universalYear.toString().split('').join('+')}={universalYearSum}), which vibrates {getVibrationText(universalYearAntiWithPsychic)} with your Psychic number.
                    </Text>

                    <Text style={[styles.paraSm, styles.mt3]}>
                        Your Personal Year for {universalYear} comes {personalYearNumber} (d+m+year), which vibrates {getVibrationText(antiWithPsychic)} with your Psychic number.
                    </Text>

                    <Text style={[styles.paraSm, styles.mt3]}>
                        Hence we can say that overall year {universalYear} will be {getOverallText(antiWithPsychic)} for you.
                    </Text>

                    <Text style={[styles.paraSm, styles.note]}>
                        Note: Your Personal Year has a stronger influence on your life than the Universal Year.
                    </Text>
                </ContentCard>

                <ContentCard heading="Lucky Months">
                    <Text style={styles.paraSm}>These months are specially aligned for this year.</Text>

                    <View style={styles.monthList}>
                        {luckyMonths.length > 0 ? (
                            generateNumberRange(luckyMonths, 12)?.map((monthNum, index) => (
                                <View key={index} style={styles.monthItem}>
                                    <NumberInCircle number={monthNum} size={moderateScale(40)} />
                                    <Text style={styles.monthName}>{getMonthName(monthNum)}</Text>
                                </View>
                            ))
                        ) : (
                            <Text style={[styles.paraSm, styles.empty]}>No lucky months available</Text>
                        )}
                    </View>

                    <Text style={[styles.paraSm, styles.mt3]}>
                        Plan important activities and decisions during these months for better outcomes.
                    </Text>
                </ContentCard>

                <ContentCard heading="Yearly Predictions Overview">
                    <Text style={styles.paraSm}>
                        Below are the yearly predictions for year {universalYear} based upon vibration of your personal year number with your Psychic number.
                    </Text>
                </ContentCard>

                <ContentCard heading="Personal & Relationships">
                    <Text style={styles.paraSm}>
                        {antiWithPsychic
                            ? yearlyPrediction.relationship?.negative || 'No prediction available'
                            : yearlyPrediction.relationship?.positive || 'No prediction available'}
                    </Text>
                </ContentCard>

                <ContentCard heading="Career & Work">
                    <Text style={styles.paraSm}>
                        {antiWithPsychic
                            ? yearlyPrediction.career?.negative || 'No prediction available'
                            : yearlyPrediction.career?.positive || 'No prediction available'}
                    </Text>
                </ContentCard>

                <ContentCard heading="Finance">
                    <Text style={styles.paraSm}>
                        {antiWithPsychic
                            ? yearlyPrediction.finance?.negative || 'No prediction available'
                            : yearlyPrediction.finance?.positive || 'No prediction available'}
                    </Text>
                </ContentCard>

                <ContentCard heading="Health & Wellbeing">
                    <Text style={styles.paraSm}>
                        {antiWithPsychic
                            ? yearlyPrediction.health?.negative || 'No prediction available'
                            : yearlyPrediction.health?.positive || 'No prediction available'}
                    </Text>
                </ContentCard>
            </View>
        </InsightLayout>
    );
}

const styles = ScaledSheet.create({
    container: {
        padding: '16@s',
        gap: '16@vs'
    },
    dateWrapper: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    dateText: {
        fontSize: '12@ms',
        fontWeight: '500',
        color: '#3B82F6',
        backgroundColor: '#DBEAFE',
        paddingVertical: '4@vs',
        paddingHorizontal: '12@s',
        borderRadius: '999@ms'
    },
    headingSm: {
        fontSize: '16@ms',
        fontWeight: '600',
        color: '#111827'
    },
    paraSm: {
        fontSize: '13@ms',
        color: '#374151',
        textAlign: 'justify'
    },
    rowBetween: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '8@vs'
    },
    note: {
        color: '#6B7280',
        fontStyle: 'italic',
        marginTop: '12@vs'
    },
    mt3: {
        marginTop: '12@vs'
    },
    monthList: {
        marginTop: '12@vs',
        gap: '12@vs'
    },
    monthItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: '12@s'
    },
    monthName: {
        fontSize: '14@ms',
        fontWeight: '500',
        color: '#2563EB'
    },
    empty: {
        color: '#6B7280',
        marginTop: '8@vs'
    }
});