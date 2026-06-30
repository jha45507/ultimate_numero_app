import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import Wrapper from '../Wrapper'
import Icon from '../../common/icons'
import { Colors } from '../../common/color'
import LinearGradient from 'react-native-linear-gradient'
import { moderateScale, ms, scale, verticalScale } from 'react-native-size-matters'
import { selectNumeroData } from '../../store/numeroDataSlice'
import { selectNumeroInsights } from '../../store/numeroInsightsSlice'
import { useSelector } from 'react-redux'
import CommonPlanes from './loshugridComponents/CommonPlanes'
import { H2, H2C, Para } from '../../common/TestTag'
import ContentModal from './loshugridComponents/ContentModal'
import { findNumeroDataByNumber, getNumberByIndex } from '../../utils/helper'
import { selectUser } from '../../store/userSlice'
import { formatDate } from '../../utils/dateCalculationFunction'
import GradientButton from '../../common/gradientBtn'
import CommonBox from '../../common/commonBox'
import RemedyKitCard from '../shopSection/remedyKit/remedyKitCard'

const LoshuGrid = ({ navigation }) => {
    const insights = useSelector(selectNumeroInsights);
    const numeroData = useSelector(selectNumeroData);
    //const user = useSelector(selectUser);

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
        if (frequency <= 1) 
            return cell;
        //return <Text style={styles.cellText}>{cell}</Text>;
        return (
            <View style={{ flexDirection: 'row' }}>
                {Array(frequency).fill(cell).map((num, idx) => (
                    <Text style={{ fontSize: scale(16), fontWeight: 'bold',color: Colors.white  }} key={`${cell}-${idx}`}>{num}</Text>
                ))}
            </View>
        );
    };

    const getNumberStyle = (num) => {
        if (loShuData.userDobDigits?.includes(num)) {
        return styles.activeCell;
        }

        if (loShuData.uniqueSpouseNumbers?.includes(num)) {
        return styles.activeCell;
        }

        if (loShuData?.userDetails?.psychicNumber === num || loShuData?.userDetails?.destinyNumber === num) {
        return styles.activeCell;
        }

        return styles.inactiveCell;
        };


    const handleCellClick = (rowIndex, colIndex) => {
        const cellValue = getNumberByIndex(rowIndex, colIndex);
        if (cellValue) {
            const numeroDataForNumber = findNumeroDataByNumber(numeroData, cellValue);
            const frequency = loShuData.numberFrequency[cellValue] || loShuData.presentNumbers.filter(num => num === cellValue).length || (loShuData.uniqueSpouseNumbers?.includes(cellValue) ? 1 : 0);
            //const frequency = loShuData.numberFrequency[cellValue] || loShuData.presentNumbers.filter(num => num === cellValue).length;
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
    
    // console.log(loShuData?.uniqueSpouseNumbers)
    // console.log(!loShuData?.uniqueSpouseNumbers?.length > 0)

    return (
        <Wrapper>
            <GradientButton  icon={{ type: 'Entypo', name: 'info-with-circle',size:scale(22)}} text={"Learn About Lo Shu Grid"} style={{width:'100%'}} onPress={() => navigation.navigate('AboutGrid')}/>
            <CommonBox heading={"Your Lo Shu Grid"}>
                    <View style={styles.grid}>
                        {loShuData.grid.map((row, rowIndex) => (
                            <View key={`${rowIndex}`} style={styles.row}>
                                {row.map((cell, colIndex) => {
                                    return (
                                        <TouchableOpacity
                                            key={`${rowIndex}-${colIndex}`}
                                            onPress={() => handleCellClick(rowIndex, colIndex)}
                                            activeOpacity={0.8}
                                            //style={[styles.cell, isEmpty ? { backgroundColor: Colors.text,opacity: 0.8  } : { backgroundColor: Colors.textBlue600 }]}
                                            style={[
                                            styles.cell,
                                            getNumberStyle(standardGrid[rowIndex][colIndex]),
                                            ]}
                                         //disabled={isEmpty}
                                        >
                                            <Text style={[styles.cellText,]}>
                                                {displayRepeatedNumbers(cell) || standardGrid[rowIndex][colIndex]}
                                            </Text>
                                        </TouchableOpacity>
                                    );
                                })}
                            </View>
                        ))}
                    </View>
                    <Para style={{marginVertical:ms(20),}} text="Click on the above number to see the number details & remedies." />

                {(loShuData.missingNumbers && loShuData.missingNumbers.length) > 0 && (!loShuData?.uniqueSpouseNumbers?.length) > 0 && (
                    <View style={styles.missingSection}>
                        <H2C text="Missing Numbers" color={Colors.textRed700} />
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
                {/* Spouse Numbers */}
                {(loShuData.uniqueSpouseNumbers && loShuData.uniqueSpouseNumbers.length) > 0 && (
                    <View style={styles.missingSection}>
                        <H2C text="Missing Numbers" color={Colors.textRed700}  />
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
            </CommonBox>
            <CommonBox heading={"Your Remedy Kit"}>     
             <RemedyKitCard/>
            </CommonBox>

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
    grid: {
        justifyContent: 'center',
        paddingVertical: scale(15),
        paddingHorizontal: scale(10),
        borderRadius: moderateScale(5),
        gap: verticalScale(8),
        //marginVertical: moderateScale(20),
        elevation: 12,
        backgroundColor: Colors.white,
        shadowColor: Colors.black,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.15,
        shadowRadius: 5,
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
        borderWidth:1,
        borderColor:Colors.borderGray200
    },
    cellText: {
        fontSize: scale(24),
        fontWeight: 'bold',
        color: Colors.white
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
        // paddingHorizontal: scale(14),
        // paddingVertical: scale(8),
        margin: scale(5),
        width:scale(46),
        height:scale(46),
        backgroundColor: Colors.borderRed300,
        borderRadius: scale(40),
        elevation: 20,
        justifyContent:'center',
        alignItems:'center',
      // iOS depth
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.25,
        shadowRadius: 10,
    },
    missingNumberText: {
        color:Colors.textRed700,
        fontWeight: '600',
        fontSize: scale(18),
    },
    activeCell: {
        backgroundColor: Colors.textBlue600,
        color:Colors.white
    },
    inactiveCell: {
        backgroundColor: '#808080',
        color:Colors.text
    },
});