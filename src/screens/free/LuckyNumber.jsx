import React from 'react';
import { useSelector } from 'react-redux';
import { View, Text, FlatList } from 'react-native';
import { moderateScale, verticalScale, scale } from 'react-native-size-matters';
import { selectNumeroInsights } from '../../store/numeroInsightsSlice';
import InsightLayout from './InsightLayout';
import ContentCard from '../../components/utils/ContentCard';
import NumberInCircle from '../../components/utils/NumberInCircle';
import { sortDatesList } from '../../utils/helper';

export default function LuckyNumber() {
    const insights = useSelector(selectNumeroInsights);
    const sortedLuckyNumbers = sortDatesList(insights?.luckyNumbers);
    const sortedFriendlyShortTerm = sortDatesList(insights?.friendlyShortTerm);
    const sortedFriendlyLongTerm = sortDatesList(insights?.friendlyLongTerm);
    const sortedAntiNumbers = sortDatesList(insights?.antiNumbers);

    const renderNumberSeries = (num) => (
        <Text style={{ fontWeight: '500', color: '#2c3e50' }}>
            {num}, {num + 9}, {num + 18}, {num + 27}, {num + 36}...
        </Text>
    );

    const renderNumberBlock = (num, index, bgColor = '#ecfdf5') => (
        <View key={index} style={{ flexDirection: 'row', marginBottom: verticalScale(10), gap: scale(10) }}>
            <View
                style={{
                    backgroundColor: bgColor,
                    borderRadius: 50,
                    minWidth: scale(40),
                    height: scale(40),
                    alignItems: 'center',
                    justifyContent: 'center',
                }}>
                <Text style={{ fontWeight: 'bold' }}>{num}</Text>
            </View>
            <View>
                {renderNumberSeries(num)}
                <Text style={{ fontSize: moderateScale(12), color: '#6b7280' }}>
                    For finding more numbers in this series, go on adding 9
                </Text>
            </View>
        </View>
    );

    const renderListItems = (items) =>
        items?.map((num, index) => (
            <View key={index} style={{ flexDirection: 'row', alignItems: 'flex-start', marginBottom: verticalScale(8) }}>
                <Text style={{ color: 'green', marginRight: scale(5) }}>✓</Text>
                <Text style={{ fontSize: moderateScale(13), textAlign: 'justify', flex: 1 }}>{num}</Text>
            </View>
        ));

    return (
        <InsightLayout title="Lucky Numbers & Days">
            <View style={{ paddingBottom: verticalScale(20) }}>

                {/* Lucky Numbers Section */}
                <ContentCard heading="Your Lucky Numbers">
                    <Text style={{ fontSize: moderateScale(13), textAlign: 'justify' }}>
                        These dates are lucky for you...getting married.
                    </Text>

                    <View style={{ marginTop: verticalScale(12) }}>
                        {sortedLuckyNumbers?.length > 0 ? (
                            sortedLuckyNumbers.map((num, index) => (
                                <View key={index} style={{ flexDirection: 'row', marginBottom: verticalScale(10) }}>
                                    <NumberInCircle number={num} size={scale(48)} />
                                    <View style={{ marginLeft: scale(10) }}>
                                        {renderNumberSeries(num)}
                                        <Text style={{ fontSize: moderateScale(12), color: '#6b7280' }}>
                                            For finding more numbers in this series, go on adding 9
                                        </Text>
                                    </View>
                                </View>
                            ))
                        ) : (
                            <Text style={{ color: '#6b7280' }}>No lucky numbers available</Text>
                        )}
                    </View>

                    <Text style={{ fontWeight: '500', marginTop: verticalScale(10), textAlign: 'justify' }}>
                        Use these dates freely for any purpose. They support your energy.
                    </Text>

                    <View style={{ marginTop: verticalScale(10) }}>
                        {renderListItems([
                            'Schedule launches, interviews, investments, and travel on lucky dates.',
                            'Use lucky numbers for critical codes, IDs, and decisions.',
                            'Be observant - when the numbers appear unexpectedly, they often signal green lights from the universe.',
                            'Numbers aren\'t random. They\'re codes - aligned or misaligned...',
                        ])}
                    </View>
                </ContentCard>

                {/* Friendly with Psychic */}
                {sortedFriendlyShortTerm?.length > 0 && (
                    <ContentCard heading="Numbers Friendly With Psychic Number">
                        <Text style={{ fontSize: moderateScale(13), textAlign: 'justify', marginBottom: verticalScale(10) }}>
                            ...Temporary work, like short meetings...
                        </Text>
                        {sortedFriendlyShortTerm.map((num, index) => renderNumberBlock(num, index))}
                    </ContentCard>
                )}

                {/* Friendly with Destiny */}
                {sortedFriendlyLongTerm?.length > 0 && (
                    <ContentCard heading="Numbers Friendly With Destiny Number">
                        <Text style={{ fontSize: moderateScale(13), textAlign: 'justify', marginBottom: verticalScale(10) }}>
                            ...plan big decisions like marriage, buying property...
                        </Text>
                        {sortedFriendlyLongTerm.map((num, index) => renderNumberBlock(num, index))}
                        <Text style={{ fontSize: moderateScale(13), fontWeight: '500', marginTop: verticalScale(8) }}>
                            Use these dates/numbers for life-changing or long-term decisions.
                        </Text>
                    </ContentCard>
                )}

                {/* Anti Numbers */}
                {sortedAntiNumbers?.length > 0 && (
                    <ContentCard heading="Numbers Not Aligned With You">
                        <Text style={{ fontSize: moderateScale(13), textAlign: 'justify', marginBottom: verticalScale(10) }}>
                            These dates not favorable for you...
                        </Text>
                        {sortedAntiNumbers.map((num, index) => renderNumberBlock(num, index, '#fef2f2'))}
                    </ContentCard>
                )}

                {/* Lucky Days */}
                <ContentCard heading="Your Lucky Days">
                    <Text style={{ fontSize: moderateScale(13), textAlign: 'justify', marginBottom: verticalScale(10) }}>
                        Lucky days align with your personal vibration...
                    </Text>

                    <View
                        style={{
                            backgroundColor: '#fff',
                            padding: scale(12),
                            borderRadius: scale(8),
                            borderWidth: 1,
                            borderColor: '#f3f4f6',
                            marginBottom: verticalScale(10),
                            flexDirection: 'row',
                            alignItems: 'center',
                        }}>
                        <View
                            style={{
                                width: scale(40),
                                height: scale(40),
                                borderRadius: scale(20),
                                backgroundColor: '#6366f1',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginRight: scale(10),
                            }}>
                            <Text style={{ color: 'white', fontSize: scale(18) }}>📅</Text>
                        </View>
                        <View>
                            <Text style={{ fontSize: moderateScale(12), color: '#6b7280' }}>
                                Most favorable day(s) of the week
                            </Text>
                            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: scale(6), marginTop: verticalScale(4) }}>
                                {Array.isArray(insights?.luckyDay) && insights?.luckyDay.length > 0 ? (
                                    insights.luckyDay.map((day, index) => (
                                        <Text key={index} style={{ fontWeight: '500', color: '#2563eb' }}>
                                            {day}
                                        </Text>
                                    ))
                                ) : (
                                    <Text style={{ color: '#6b7280' }}>Not available</Text>
                                )}
                            </View>
                        </View>
                    </View>

                    <Text style={{ fontSize: moderateScale(13), textAlign: 'justify' }}>
                        Ideal for key decisions, presentations, meetings, and new beginnings.
                    </Text>
                </ContentCard>
            </View>
        </InsightLayout>
    );
}