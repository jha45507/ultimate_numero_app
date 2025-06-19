import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Modal } from 'react-native';
import { useSelector } from 'react-redux';
import { selectNumeroInsights } from '../../store/numeroInsightsSlice';
import { selectNumeroData } from '../../store/numeroDataSlice';
import { getNumberByIndex, findNumeroDataByNumber } from '../../utils/helper';
import { moderateScale, scale, verticalScale } from 'react-native-size-matters';
import InsightLayout from './InsightLayout';
import CommonPlanes from './loShuGridPageComponents/CommonPlanes';
import ContentModal from './loShuGridPageComponents/ContentModal';

export default function LoshuGrid() {
    const insights = useSelector(selectNumeroInsights);
    const numeroData = useSelector(selectNumeroData);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedNumber, setSelectedNumber] = useState(null);
    const [selectedNumeroData, setSelectedNumeroData] = useState(null);
    const [selectedFrequency, setSelectedFrequency] = useState(0);

    const loShuData = insights?.loShuGridData || {
        grid: [[0, 0, 0], [0, 0, 0], [0, 0, 0]],
        spouseGrid: [[0, 0, 0], [0, 0, 0], [0, 0, 0]],
        uniqueSpouseNumbers: [],
        missingNumbers: [1, 2, 3, 4, 5, 6, 7, 8, 9],
        presentNumbers: [],
        numberFrequency: {},
        horizontalPlanes: [],
        verticalPlanes: [],
        diagonalPlanes: [],
        smallArrows: [],
        userDobDigits: [],
    };

    const displayRepeatedNumbers = (cell) => {
        const frequency = loShuData.numberFrequency[cell] || 0;
        if (frequency <= 1) return <Text>{cell}</Text>;
        return (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' }}>
                {Array(frequency).fill(cell).map((num, idx) => (
                    <Text key={`${cell}-${idx}`} style={{ fontSize: moderateScale(12) }}>{num}</Text>
                ))}
            </View>
        );
    };

    const getNumberColor = (num) => {
        if (num === 0) return { backgroundColor: '#f3f4f6', color: '#9ca3af' };
        if (!loShuData.userDobDigits.includes(num)) return { backgroundColor: '#fef08a', color: '#92400e' };
        return { backgroundColor: '#3b82f6', color: 'white' };
    };

    const handleCellClick = (rowIndex, colIndex) => {
        const cellValue = getNumberByIndex(rowIndex, colIndex);
        if (cellValue) {
            const numeroDataForNumber = findNumeroDataByNumber(numeroData, cellValue);
            const frequency = loShuData.numberFrequency[cellValue] || loShuData.presentNumbers.filter(num => num === cellValue).length;
            setSelectedNumber(cellValue);
            setSelectedNumeroData(numeroDataForNumber);
            setSelectedFrequency(frequency);
            setIsModalOpen(true);
        }
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedNumber(null);
        setSelectedNumeroData(null);
        setSelectedFrequency(0);
    };

    return (
        <InsightLayout title="Lo Shu Grid">
            <ScrollView contentContainerStyle={{ padding: scale(10) }}>
                <View style={{ alignItems: 'center', marginBottom: verticalScale(16) }}>
                    <TouchableOpacity style={{ padding: scale(10), backgroundColor: '#4f46e5', borderRadius: scale(8) }}>
                        <Text style={{ color: 'white', fontWeight: '600' }}>Learn About Lo Shu Grid</Text>
                    </TouchableOpacity>
                </View>

                <View style={{ padding: scale(10), backgroundColor: 'white', borderRadius: scale(10), marginBottom: verticalScale(16) }}>
                    <Text style={{ textAlign: 'center', fontSize: moderateScale(16), fontWeight: '700' }}>Your Lo Shu Grid</Text>
                    <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', padding: scale(10) }}>
                        {loShuData.grid.map((row, rowIndex) => (
                            row.map((cell, colIndex) => {
                                const { backgroundColor, color } = getNumberColor(cell);
                                return (
                                    <TouchableOpacity
                                        key={`${rowIndex}-${colIndex}`}
                                        onPress={() => handleCellClick(rowIndex, colIndex)}
                                        style={{
                                            width: scale(50), height: scale(50), margin: scale(5),
                                            justifyContent: 'center', alignItems: 'center', backgroundColor,
                                            borderRadius: scale(8), borderWidth: 1, borderColor: '#bfdbfe'
                                        }}
                                    >
                                        <Text style={{ fontSize: moderateScale(18), color, fontWeight: '700' }}>
                                            {displayRepeatedNumbers(cell)}
                                        </Text>
                                    </TouchableOpacity>
                                );
                            })
                        ))}
                    </View>
                    <Text style={{ textAlign: 'center', marginTop: scale(8), fontSize: moderateScale(12), color: '#4b5563' }}>
                        Tap a number to see insights and remedies
                    </Text>
                </View>

                {loShuData.missingNumbers.length > 0 && !loShuData?.uniqueSpouseNumbers?.length && (
                    <View style={{ marginBottom: verticalScale(16) }}>
                        <Text style={{ fontSize: moderateScale(14), fontWeight: '600', color: '#b91c1c', marginBottom: scale(6) }}>Missing Numbers</Text>
                        <Text style={{ color: '#6b7280', marginBottom: scale(6) }}>
                            You're missing the numbers {loShuData.missingNumbers.join(', ')}. These indicate growth opportunities.
                        </Text>
                        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' }}>
                            {loShuData.missingNumbers.map(num => (
                                <TouchableOpacity
                                    key={`missing-${num}`}
                                    onPress={() => {
                                        const data = findNumeroDataByNumber(numeroData, num);
                                        setSelectedNumber(num);
                                        setSelectedNumeroData(data);
                                        setSelectedFrequency(loShuData.numberFrequency[num] || 0);
                                        setIsModalOpen(true);
                                    }}
                                    style={{ paddingHorizontal: scale(12), paddingVertical: scale(6), margin: scale(4), backgroundColor: '#fecaca', borderRadius: scale(20) }}
                                >
                                    <Text style={{ color: '#991b1b', fontWeight: '600' }}>{num}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                )}

                {loShuData.uniqueSpouseNumbers?.length > 0 && (
                    <View style={{ marginBottom: verticalScale(16) }}>
                        <Text style={{ fontSize: moderateScale(14), fontWeight: '600', color: '#b91c1c', marginBottom: scale(6) }}>Spouse Balancing Missing Numbers</Text>
                        <Text style={{ color: '#6b7280', marginBottom: scale(6) }}>
                            You're missing {loShuData.missingNumbers?.join(', ')}, but your spouse has {loShuData?.uniqueSpouseNumbers?.join(', ')}. You're truly missing:
                        </Text>
                        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' }}>
                            {loShuData.missingNumbers.filter(num => !loShuData.uniqueSpouseNumbers.includes(num)).map(num => (
                                <TouchableOpacity
                                    key={`spouse-${num}`}
                                    onPress={() => {
                                        const data = findNumeroDataByNumber(numeroData, num);
                                        setSelectedNumber(num);
                                        setSelectedNumeroData(data);
                                        setSelectedFrequency(loShuData.numberFrequency[num] || 0);
                                        setIsModalOpen(true);
                                    }}
                                    style={{ paddingHorizontal: scale(12), paddingVertical: scale(6), margin: scale(4), backgroundColor: '#fecaca', borderRadius: scale(20) }}
                                >
                                    <Text style={{ color: '#991b1b', fontWeight: '600' }}>{num}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                )}

                <CommonPlanes
                    horizontalPlanes={loShuData.horizontalPlanes}
                    verticalPlanes={loShuData.verticalPlanes}
                    diagonalPlanes={loShuData.diagonalPlanes}
                    smallArrows={loShuData.smallArrows}
                />

                <ContentModal
                    isOpen={isModalOpen}
                    onClose={closeModal}
                    numeroData={selectedNumeroData}
                    frequency={selectedFrequency}
                    number={selectedNumber}
                />
            </ScrollView>
        </InsightLayout>
    );
}