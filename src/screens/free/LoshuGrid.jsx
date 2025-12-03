import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import Wrapper from '../Wrapper'
import Icon from '../../common/icons'
import { Colors } from '../../common/color'
import LinearGradient from 'react-native-linear-gradient'
import { moderateScale, scale, verticalScale } from 'react-native-size-matters'
import { selectNumeroData } from '../../store/numeroDataSlice'
import { selectNumeroInsights } from '../../store/numeroInsightsSlice'
import { useSelector } from 'react-redux'
import CommonPlanes from './loshugridComponents/CommonPlanes'
import { H2, H2C, Para } from '../../common/TestTag'
import ContentModal from './loshugridComponents/ContentModal'
import { findNumeroDataByNumber, getNumberByIndex } from '../../utils/helper'
import { selectUser } from '../../store/userSlice'
import { formatDate } from '../../utils/dateCalculationFunction'

const LoshuGrid = ({ navigation }) => {
    const insights = useSelector(selectNumeroInsights);
    const numeroData = useSelector(selectNumeroData);
    const user = useSelector(selectUser);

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
    };

    const standardGrid = loShuData.standardGrid || [[0, 0, 0], [0, 0, 0], [0, 0, 0]];

    const displayRepeatedNumbers = (cell) => {
        if (!cell) return null;
        const frequency = loShuData.numberFrequency[cell] || 0;
        if (frequency <= 1) return cell;
        return (
            <View style={{ flexDirection: 'row' }}>
                {Array(frequency).fill(cell).map((num, idx) => (
                    <Text style={{ fontSize: scale(24), fontWeight: 'bold', color: 'white' }} key={`${cell}-${idx}`}>{num}</Text>
                ))}
            </View>
        );
    };

    const getNumberColor = (num) => {
        if (num === 0) return "bg-gray-100 text-gray-400";
        if (!loShuData.userDobDigits.includes(num)) return "bg-gradient-to-br from-yellow-100 to-yellow-300 text-yellow-800";
        return "bg-gradient-to-br from-blue-500 to-blue-700 text-white";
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
    }

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedNumber(null);
        setSelectedNumeroData(null);
        setSelectedFrequency(0);
    }

    // Example data for demonstration - replace with actual data in production
    const fullName = user?.fullName || "John Doe"; // Placeholder
    const dateOfBirth = user?.userDetails?.dob || "1st Jan 1900";

    // console.log(loShuData?.uniqueSpouseNumbers)
    // console.log(!loShuData?.uniqueSpouseNumbers?.length > 0)

    return (
        <Wrapper>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{ backgroundColor: Colors.primary, padding: moderateScale(10), borderRadius: moderateScale(25) }}>
                        <Icon color={Colors.secondary} name="user-alt" size={scale(20)} style="" type="FontAwesome5" />
                    </View>
                    <View style={{ marginLeft: moderateScale(10) }}>
                        <Text style={{ fontSize: scale(12), fontWeight: 500, color: Colors.text }}>Full Name</Text>
                        <Text style={{ fontSize: scale(14), fontWeight: 'bold', color: Colors.heading }}>{fullName}</Text>
                    </View>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{ backgroundColor: Colors.primary, padding: moderateScale(10), borderRadius: moderateScale(25) }}>
                        <Icon color={Colors.secondary} name="calendar" size={scale(20)} style="" type="Ionicons" />
                    </View>
                    <View style={{ marginLeft: moderateScale(10) }}>
                        <Text style={{ fontSize: scale(12), fontWeight: 500, color: Colors.text }}>Date of Birth</Text>
                        <Text style={{ fontSize: scale(14), fontWeight: 'bold', color: Colors.heading }}>{formatDate(dateOfBirth)}</Text>
                    </View>
                </View>
            </View>

            <TouchableOpacity style={{ marginVertical: moderateScale(20) }} onPress={() => navigation.navigate('AboutGrid')} >
                <LinearGradient
                    style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: moderateScale(0), borderRadius: moderateScale(10) }}
                    colors={[Colors.primary, Colors.secondary]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
                >
                    <View style={{padding:moderateScale(8),flexDirection:'row'}}>
                    <Icon color="white" name="info" size={scale(25)} type="MaterialIcons"/>
                    <Text style={{ marginLeft: moderateScale(10),paddingTop:moderateScale(2), fontSize: scale(16), color: 'white', fontWeight: 'bold' }}>Learn Aboute Lo Shu Grid</Text>
                </View>
                </LinearGradient>
            </TouchableOpacity>

            <View style={styles.container}>
                <View style={styles.gridWrapper}>
                    <H2 text="Your Lo Shu Grid" style={{ textAlign: 'center' }} />
                    <View style={styles.grid}>
                        {loShuData.grid.map((row, rowIndex) => (
                            <View key={`row-${rowIndex}`} style={styles.row}>
                                {row.map((cell, colIndex) => {
                                    const { backgroundColor, color } = getNumberColor(cell);
                                    const isEmpty = !cell;
                                    return (
                                        <TouchableOpacity
                                            key={`cell-${rowIndex}-${colIndex}`}
                                            onPress={() => handleCellClick(rowIndex, colIndex)}
                                            activeOpacity={0.8}
                                            style={[styles.cell, isEmpty ? { backgroundColor: 'gray', opacity: 0.5 } : { backgroundColor: Colors.primary }]}
                                        // disabled={isEmpty}
                                        >
                                            <Text style={[styles.cellText, { color: 'white' }]}>
                                                {displayRepeatedNumbers(cell) || standardGrid[rowIndex][colIndex]}
                                            </Text>
                                        </TouchableOpacity>
                                    );
                                })}
                            </View>
                        ))}
                    </View>
                    <Para text="Click on the above number to see the number details & remedies." />
                </View>

                {loShuData.missingNumbers.length > 0 && !loShuData?.uniqueSpouseNumbers?.length && (
                    <View style={styles.missingSection}>
                        <H2C text="Missing Numbers" color="#b91c1c" />
                        <Para
                            text={`You're missing the numbers ${loShuData.missingNumbers.join(', ')}. These gaps in your Lo Shu Grid indicate areas of potential growth and development.`}
                        />
                        <View style={styles.missingNumbersContainer}>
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
                                    style={styles.missingNumberBadge}
                                >
                                    <Text style={styles.missingNumberText}>{num}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                )}

                {loShuData.uniqueSpouseNumbers && loShuData.uniqueSpouseNumbers.length > 0 && (
                    <View style={styles.missingSection}>
                        <H2C text="Missing Numbers" color="#b91c1c" />
                        <Para
                            text={`You're missing the numbers ${loShuData.missingNumbers.join(', ')}. Since your spouse has ${loShuData?.uniqueSpouseNumbers?.join(", ")}, these gaps are partially balanced. You are actually missing these number(s).`}
                        />

                        <View style={styles.missingNumbersContainer}>
                            {loShuData.missingNumbers?.filter(num => !loShuData.uniqueSpouseNumbers?.includes(num))?.map(num => (
                                <TouchableOpacity
                                    key={`missing-${num}`}
                                    onPress={() => {
                                        const data = findNumeroDataByNumber(numeroData, num);
                                        setSelectedNumber(num);
                                        setSelectedNumeroData(data);
                                        setSelectedFrequency(loShuData.numberFrequency[num] || 0);
                                        setIsModalOpen(true);
                                    }}
                                    style={styles.missingNumberBadge}
                                >
                                    <Text style={styles.missingNumberText}>{num}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                )}
            </View>

            <View>
                <CommonPlanes
                    horizontalPlanes={loShuData.horizontalPlanes}
                    verticalPlanes={loShuData.verticalPlanes}
                    diagonalPlanes={loShuData.diagonalPlanes}
                    smallArrows={loShuData.smallArrows}
                />
            </View>

            {/* Content Modal */}
            <ContentModal
                isOpen={isModalOpen}
                onClose={closeModal}
                numeroData={selectedNumeroData}
                frequency={selectedFrequency}
                number={selectedNumber}
            />
        </Wrapper >
    )
}

export default LoshuGrid

const styles = StyleSheet.create({
    container: {
        marginTop: moderateScale(20),
        padding: moderateScale(15),
        backgroundColor: 'white',
        elevation: 2,
        borderRadius: moderateScale(8),
    },
    gridWrapper: {
        padding: scale(10),
        backgroundColor: 'white',
        borderRadius: scale(10),
        marginBottom: verticalScale(16)
    },
    title: {
        textAlign: 'center',
        fontSize: moderateScale(16),
        fontWeight: '700',
        marginBottom: verticalScale(10)
    },
    grid: {
        justifyContent: 'center',
        paddingVertical: scale(15),
        paddingHorizontal: scale(10),
        borderRadius: moderateScale(5),
        gap: verticalScale(8),
        marginVertical: moderateScale(20),
        elevation: 2,
        backgroundColor: 'white'
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: scale(10)
    },
    cell: {
        width: scale(75),
        height: scale(75),
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: scale(8),
    },
    cellText: {
        fontSize: scale(24),
        fontWeight: 'bold',
    },
    missingSection: {
        marginBottom: verticalScale(16)
    },
    missingNumbersContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        marginTop: verticalScale(8)
    },
    missingNumberBadge: {
        paddingHorizontal: scale(14),
        paddingVertical: scale(8),
        margin: scale(4),
        backgroundColor: '#fecaca',
        borderRadius: scale(20)
    },
    missingNumberText: {
        color: '#991b1b',
        fontWeight: '600',
        fontSize: scale(18)
    }
});

// export default function LoshuGrid() {
//     return (
//         <InsightLayout title="Lo Shu Grid">
//             <ScrollView contentContainerStyle={{ padding: scale(10) }}>
//                 {loShuData.uniqueSpouseNumbers?.length > 0 && (
//                     <View style={{ marginBottom: verticalScale(16) }}>
//                         <Text style={{ fontSize: moderateScale(14), fontWeight: '600', color: '#b91c1c', marginBottom: scale(6) }}>Spouse Balancing Missing Numbers</Text>
//                         <Text style={{ color: '#6b7280', marginBottom: scale(6) }}>
//                             You're missing {loShuData.missingNumbers?.join(', ')}, but your spouse has {loShuData?.uniqueSpouseNumbers?.join(', ')}. You're truly missing:
//                         </Text>
//                         <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' }}>
//                             {loShuData.missingNumbers.filter(num => !loShuData.uniqueSpouseNumbers.includes(num)).map(num => (
//                                 <TouchableOpacity
//                                     key={`spouse-${num}`}
//                                     onPress={() => {
//                                         const data = findNumeroDataByNumber(numeroData, num);
//                                         setSelectedNumber(num);
//                                         setSelectedNumeroData(data);
//                                         setSelectedFrequency(loShuData.numberFrequency[num] || 0);
//                                         setIsModalOpen(true);
//                                     }}
//                                     style={{ paddingHorizontal: scale(12), paddingVertical: scale(6), margin: scale(4), backgroundColor: '#fecaca', borderRadius: scale(20) }}
//                                 >
//                                     <Text style={{ color: '#991b1b', fontWeight: '600' }}>{num}</Text>
//                                 </TouchableOpacity>
//                             ))}
//                         </View>
//                     </View>
//                 )}
//             </ScrollView>
//         </InsightLayout>
//     );
// }