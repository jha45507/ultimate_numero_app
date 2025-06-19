import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { useSelector } from 'react-redux';
import { selectNumeroInsights } from '../../store/numeroInsightsSlice';
import { ScaledSheet, moderateScale } from 'react-native-size-matters';
import InsightLayout from './InsightLayout';
import ContentCard from '../../components/utils/ContentCard';
import NumberInCircle from '../../components/utils/NumberInCircle';

export default function TodayPrediction() {
    const insights = useSelector(selectNumeroInsights);
    const today = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    const todayPredictions = insights?.todayPredictions || {
        number: 0,
        positivePoints: [],
        negativePoints: []
    };

    const antiWithPsychic = todayPredictions.antiWithPsychic || false;
    const personalDayNumber = todayPredictions.number || 0;
    const predictionPoints = antiWithPsychic
        ? todayPredictions?.negativePoints?.slice(0, 5)
        : todayPredictions?.positivePoints?.slice(0, 5);

    const shortDesc = antiWithPsychic ? (
        <Text style={styles.paraSm}>
            Your Personal Day Number for {today} is {personalDayNumber}, which doesn’t match well with your Psychic Number. It may not be your lucky day—there could be delays or minor setbacks, so take things slow and stay mindful.
        </Text>
    ) : (
        <Text style={styles.paraSm}>
            Your Personal Day Number for {today} is {personalDayNumber}, which aligns well with your Psychic Number. It’s a lucky day for you—things are likely to go smoothly, and your efforts may bring good results.
        </Text>
    );

    return (
        <InsightLayout title="Today's Prediction">
            <View style={styles.container}>
                <View style={styles.dateWrapper}>
                    <View />
                    <Text style={styles.dateText}>{today}</Text>
                </View>

                <ContentCard customStyle={styles.card}>
                    <View style={styles.rowBetween}>
                        <Text style={styles.headingSm}>Your Personal Day Number</Text>
                        <NumberInCircle
                            number={personalDayNumber}
                            size={moderateScale(56)}
                            titleStyle={{ display: 'none' }}
                        />
                    </View>
                    {shortDesc}
                </ContentCard>

                <ContentCard heading="Today's Predictions" customStyle={styles.card}>
                    {predictionPoints.length > 0 ? (
                        <FlatList
                            data={predictionPoints}
                            keyExtractor={(_, index) => index.toString()}
                            renderItem={({ item }) => (
                                <View style={styles.listItem}>
                                    <Text style={styles.bullet}>✓</Text>
                                    <Text style={styles.paraSm}>{item}</Text>
                                </View>
                            )}
                            ItemSeparatorComponent={() => <View style={styles.separator} />}
                        />
                    ) : (
                        <View style={styles.emptyBox}>
                            <Text style={styles.emptyIcon}>ℹ️</Text>
                            <Text style={styles.paraSm}>
                                Positive predictions will appear here once your profile is complete.
                            </Text>
                        </View>
                    )}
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
        alignItems: 'center',
        marginBottom: '12@vs'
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
    card: {
        gap: '12@vs'
    },
    headingSm: {
        fontSize: '16@ms',
        fontWeight: '600',
        color: '#111827'
    },
    rowBetween: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    paraSm: {
        fontSize: '13@ms',
        color: '#374151'
    },
    listItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: '8@s'
    },
    bullet: {
        color: '#10B981',
        fontSize: '16@ms',
        marginTop: '2@vs'
    },
    separator: {
        height: '8@vs'
    },
    emptyBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F9FAFB',
        padding: '12@vs',
        borderRadius: '8@ms',
        gap: '10@s'
    },
    emptyIcon: {
        color: '#F59E0B',
        fontSize: '20@ms'
    }
});