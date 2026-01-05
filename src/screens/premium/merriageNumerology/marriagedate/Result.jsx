import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
} from 'react-native';
import { scale, verticalScale, moderateScale, ms } from 'react-native-size-matters';
import Wrapper from '../../../Wrapper';
import { H2, Para } from '../../../../common/TestTag';
import { Circle } from '../../../../common/input';
import { formatDate } from '../../../../utils/dateCalculationFunction';
import { fs } from '../../../../common/fontSize';
import { Warning } from '../../../../common/UsingChaldeanSystemDisclaimer';
import { Colors } from '../../../../common/color';
import LinearGradient from 'react-native-linear-gradient';
import GradientInfoBox from '../../../../common/gradientInfoBox';
import CommonBox from '../../../../common/commonBox';
import CommonCard from '../../../../common/commonCard';
import AlternateDate from '../../../../utils/AlternateDate';

const Result = ({ route }) => {
    const {
        commonLuckyNumbers = [],
        dateOfMarriage = '',
        day = 0,
        singleDigitDay = 0,
        isLuckyDay = false,
        groom = {},
        bride = {},
    } = route.params.data || {};

    // Groom data
    const {
        psychicNumber: groomPsychicNumber = 0,
        destinyNumber: groomDestinyNumber = 0,
        luckyNumbers: groomLuckyNumbers = [],
    } = groom;

    // Bride data
    const {
        psychicNumber: bridePsychicNumber = 0,
        destinyNumber: brideDestinyNumber = 0,
        luckyNumbers: brideLuckyNumbers = [],
    } = bride;

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    return (
        <Wrapper>
            {/* Header */}
            {/* <View style={styles.headerCard}>
                <LinearGradient
                    colors={[Colors.primary, Colors.secondary]}
                    start={{ x: 1, y: 0 }}
                    end={{ x: 0, y: 1 }}
                    style={styles.gradient}
                >
                    <Text style={styles.headerText}>
                        Numerological analysis for your marriage date:{' '}
                        <Text style={styles.highlight}>{formatDate(dateOfMarriage)}</Text>
                    </Text>
                </LinearGradient>
            </View> */}
            <GradientInfoBox
              highlightText={formatDate(dateOfMarriage)}
              text={`Numerological analysis for your marriage date:`}
            />

            <CommonBox heading={"Numerological Profiles"}>
                {/* Boy's Profile */}
                <CommonCard text={"Groom's Profile"} textStyle={{textAlign:"center"}} backgroundColor={Colors.bgBlue50} >
                    {/* CIRCLE BOXES */}
                    <View style={styles.circleRows}>
                        <Circle num={groomPsychicNumber} title="Psychic Number" />
                        <Circle num={groomDestinyNumber} title="Destiny Number" />
                    </View>
                    <CommonCard backgroundColor={Colors.bgBlue100} containerStyle={{alignItems:'center',paddingVertical:ms(0)}} >
                        <Para style={{color:Colors.textBlue700,fontWeight:'500'}} text={"Lucky Numbers:"}/>
                        <H2 style={{color:Colors.textBlue800,marginBottom:10}} text={`${groomLuckyNumbers.join(', ')}`}/>
                    </CommonCard>
                </CommonCard>

                {/* Girl's Profile */}
                <CommonCard text={"Bride's Profile"} textStyle={{textAlign:"center",color:Colors.textRed700}} backgroundColor={Colors.bgRed50} >
                    {/* CIRCLE BOXES */}
                    <View style={styles.circleRows}>
                        <Circle num={bridePsychicNumber} title="Psychic Number" />
                        <Circle num={brideDestinyNumber} title="Destiny Number" />
                    </View>
                   <CommonCard backgroundColor={Colors.bgRed100} containerStyle={{alignItems:'center',paddingVertical:ms(0)}} >
                        <Para style={{color:Colors.textRed700,fontWeight:'500'}} text={"Lucky Numbers:"}/>
                        <H2 style={{color:Colors.textRed800,marginBottom:10}} text={`${brideLuckyNumbers.join(', ')}`}/>
                    </CommonCard>
                </CommonCard>

                <CommonCard text={"Common Lucky Numbers"} backgroundColor={Colors.bgOrange100} textColor={Colors.textOrange500} containerStyle={{alignItems:'center',justifyContent:"center"}} >
                        <H2 style={{color:Colors.textOrange600,paddingVertical:ms(10)}} text={`${commonLuckyNumbers.join(', ')}`}/>
                        <Para style={{color:Colors.textOrange600,textAlign:'center'}} text={"These numbers represent the optimal compatibility between both partners"}/>
                </CommonCard>
            </CommonBox>
            
            {/* Marriage Date Analysis */}
            <CommonBox heading={"Marriage Date Analysis"} backgroundColor={isLuckyDay ? Colors.bgGreen50 : Colors.bgRed50} borderColor={isLuckyDay ? Colors.borderGreen200 : Colors.borderRed200}>
                 <H2 text={formatDate(dateOfMarriage)} style={{color:Colors.black,textAlign:'center'}}/>
                 <Para text={`Day: ${day} → Single Digit: ${singleDigitDay}`} style={{color:Colors.text,textAlign:'center'}}/>
                 <Para text={
                    isLuckyDay ? `Date ${formatDate(dateOfMarriage)} aligns well with your Destiny Numbers. This marriage date is a match made in the stars!` : `Date ${formatDate(dateOfMarriage)} does not align well with your Destiny Numbers.`
                 }
                 style={{textAlign:'center', color: isLuckyDay ? Colors.textGreen700 : Colors.textRed700}}
                 />

                <CommonCard backgroundColor={isLuckyDay ? Colors.bgGreen100 : Colors.bgRed100}>
                    <Para text={
                    isLuckyDay ? `It resonates perfectly with both your Destiny Numbers, promising a relationship filled with balance, joy, and mutual understanding. This date is ideal to start your new journey. It carries the vibrations of lasting love, shared growth, and spiritual harmony.` : `Tying the knot on this day might bring minor challenges or energetic imbalances in your married life. We recommend choosing a more compatible date to ensure a stronger emotional foundation and smoother journey ahead.`
                 }
                 style={{textAlign:'justify',color: isLuckyDay ? Colors.textGreen700 : Colors.textRed700}}
                 />

                </CommonCard>

                {!isLuckyDay && (
                    <CommonCard text={'Strong Recommendation:'} backgroundColor={Colors.bgRed100} textStyle={{color:Colors.textRed800}}>
                    <Para text={`Consider choosing from the alternative dates below where the single digit matches your common lucky numbers (${commonLuckyNumbers.join(', ')}) for better numerological alignment.`}
                 style={{textAlign:'justify',color: Colors.textRed700}}
                 />
                </CommonCard>
                )}
            </CommonBox>

            <CommonBox backgroundColor={Colors.bgBlue50} borderColor={Colors.borderBlue300}>
              <AlternateDate luckyDates={commonLuckyNumbers} />
            </CommonBox>

            {/* Note Section */}
            <Warning text=" Please make sure all the ceremonies are completed by 11:30 PM of a particular date" />



            {/* Numerological Profiles */}
            {/* <View>
                <H2 text="Numerological Profiles" style={{ marginBottom: ms(10) }} />
                <View style={styles.profileContainer}>
                   
                    <View style={[styles.profileBox, { backgroundColor: '#EFF6FF', borderColor: '#BFDBFE' }]}>
                        <Text style={[styles.profileHeading, { color: '#1E40AF' }]}>Groom's Profile</Text>
                        <View style={styles.circleRow}>
                            <View>
                                <Circle num={groomPsychicNumber} />
                                <Para text="Psychic Number" />
                            </View>

                            <View>
                                <Circle num={groomDestinyNumber} />
                                <Para text="Destiny Number" />
                            </View>
                        </View>
                        <View style={[styles.infoBox, { backgroundColor: '#DBEAFE' }]}>
                            <Text style={[styles.label, { color: '#1D4ED8' }]}>Lucky Numbers:</Text>
                            <Text style={[styles.value, { color: '#1E3A8A' }]}>
                                {groomLuckyNumbers.join(', ')}
                            </Text>
                        </View>
                    </View>

                   
                    <View style={[styles.profileBox, { backgroundColor: '#FFF1F2', borderColor: '#FCCFD2' }]}>
                        <Text style={[styles.profileHeading, { color: '#BE123C' }]}>Bride's Profile</Text>
                        <View style={styles.circleRow}>
                            <View>
                                <Circle num={bridePsychicNumber} />
                                <Para text="Psychic Number" />
                            </View>
                            <View>
                                <Circle num={brideDestinyNumber} />
                                <Para text="Destiny Number" />
                            </View>
                        </View>
                        <View style={[styles.infoBox, { backgroundColor: '#FFE4E6' }]}>
                            <Text style={[styles.label, { color: '#BE185D' }]}>Lucky Numbers:</Text>
                            <Text style={[styles.value, { color: '#9D174D' }]}>
                                {brideLuckyNumbers.join(', ')}
                            </Text>
                        </View>
                    </View>
                </View>

                <View style={[styles.commonBox, { backgroundColor: '#F3E8FF', borderColor: '#DDD6FE' }]}>
                    <Text style={[styles.subHeading, { color: '#6B21A8' }]}>
                        Common Lucky Numbers
                    </Text>
                    <Text style={[styles.value, { color: '#7E22CE' }]}>
                        {commonLuckyNumbers.join(', ')}
                    </Text>
                    <Text style={[styles.label, { color: '#7C3AED' }]}>
                        These numbers represent the optimal compatibility between both partners.
                    </Text>
                </View>
            </View> */}

            {/* Marriage Date Analysis */}
            {/* <View style={[isLuckyDay ? styles.greenCard : styles.redCard, { marginVertical: ms(15), elevation: 4, padding: ms(10), borderRadius: ms(10) }]}>
                <H2 text="Marriage Date Analysis" style={{ marginVertical: ms(10) }} />
                <View style={styles.dateCenter}>
                    <Text style={styles.dateHeading}>{formatDate(dateOfMarriage)}</Text>
                    <Text style={styles.dateSub}>
                        Day: {day} → Single Digit: {singleDigitDay}
                    </Text>
                </View>

                {isLuckyDay ? (
                    <View style={styles.resultBox}>
                        <Text style={[styles.text, { color: '#047857', textAlign: 'justify', fontSize: fs.sm, lineHeight: ms(20) }]}>
                            Excellent! Your chosen marriage date has single digit {singleDigitDay} which
                            matches your common lucky numbers ({commonLuckyNumbers.join(', ')}).
                        </Text>
                        <View style={[styles.tipBox, { backgroundColor: '#D1FAE5' }]}>
                            <Text style={[styles.subHeading, { color: '#065F46', fontSize: fs.m, fontWeight: 'bold' }]}>Benefits of this date:</Text>
                            {[
                                'Perfect numerological alignment for both partners',
                                'Enhanced emotional and spiritual connection',
                                'Favorable energy for prosperity and happiness',
                                'Positive vibrations for family growth',
                                'Harmonious energy for mutual understanding',
                            ].map((point, index) => (
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <Text key={index} style={styles.listItem}>✓</Text>
                                    <Text style={{ marginLeft: ms(10), fontSize: fs.sm }}>{point}</Text>
                                </View>
                            ))}
                        </View>
                    </View>
                ) : (
                    <View style={styles.resultBox}>
                        <Text style={[styles.text, { color: '#B91C1C', textAlign: 'center' }]}>
                            Your chosen date has single digit {singleDigitDay}, which is not in your common
                            lucky numbers ({commonLuckyNumbers.join(', ')}).
                        </Text>
                        <View style={[styles.tipBox, { backgroundColor: '#FEE2E2' }]}>
                            <Text style={[styles.subHeading, { color: '#991B1B', fontSize: fs.m, fontWeight: 'bold' }]}>Why this date isn't optimal:</Text>
                            {[
                                `Single digit ${singleDigitDay} doesn't match common lucky numbers`,
                                'May require extra effort to maintain harmony',
                                'Could face communication challenges initially',
                                'May need patience for relationship growth',
                            ].map((point, index) => (
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <Text key={index} style={styles.listItem}>⚠ {point}</Text>
                                    <Text style={{ marginLeft: ms(10), fontSize: fs.sm }}>{point}</Text>
                                </View>
                            ))}
                        </View>
                        <View style={[styles.tipBox, { backgroundColor: '#FEE2E2', borderColor: '#FCA5A5' }]}>
                            <Text style={[styles.subHeading, { color: '#991B1B' }]}>Strong Recommendation:</Text>
                            <Text style={[styles.text, { color: '#991B1B' }]}>
                                Consider choosing from the alternative dates below where the single digit matches
                                your common lucky numbers ({commonLuckyNumbers.join(', ')}).
                            </Text>
                        </View>
                    </View>
                )}
            </View> */}

            {/* <AlternateDate luckyDates={commonLuckyNumbers} /> */}

            {/* Note Section
            <Warning text="arriage date compatibility is calculated using both partners' numerological profiles for optimal harmony." /> */}
        </Wrapper>
    );
}

// const AlternateDate = ({ title = "Alternative Lucky Dates", luckyDates = [] }) => {

//     // Generate alternative dates based on lucky numbers
//     const generateAlternativeDates = () => {
//         const alternatives = [];
//         const today = new Date();

//         for (let i = 1; i <= 30; i++) {
//             const futureDate = new Date(today);
//             futureDate.setDate(today.getDate() + i);
//             const day = futureDate.getDate();
//             const singleDigit =
//                 day > 9
//                     ? day
//                         .toString()
//                         .split('')
//                         .reduce((sum, digit) => sum + parseInt(digit), 0)
//                     : day;

//             if (luckyDates.includes(singleDigit) && alternatives.length < 6) {
//                 alternatives.push({
//                     date: futureDate.toISOString().split('T')[0],
//                     day: day,
//                     singleDigit: singleDigit,
//                     compatibility: luckyDates.includes(singleDigit)
//                         ? 'Excellent'
//                         : 'Good',
//                 });
//             }
//         }

//         return alternatives;
//     };

//     const alternativeDates = generateAlternativeDates();

//     if (alternativeDates.length === 0) return null;

//     return (
//         <View style={[styles.cardContainer, { elevation: 4, backgroundColor: 'white', padding: ms(10), borderRadius: ms(10) }]}>
//             <H2 text={title} style={{ marginVertical: ms(10) }} />
//             <FlatList
//                 data={alternativeDates}
//                 numColumns={2}
//                 keyExtractor={(item, index) => index.toString()}
//                 columnWrapperStyle={styles.columnWrapper}
//                 renderItem={({ item }) => (
//                     <View style={styles.dateBox}>
//                         <Text style={styles.dateText}>{formatDate(item.date)}</Text>
//                         <Text style={styles.subText}>
//                             Day: {item.day} → Single Digit: {item.singleDigit}
//                         </Text>
//                         <View style={styles.badge}>
//                             <Text style={styles.badgeText}>{item.compatibility}</Text>
//                         </View>
//                     </View>
//                 )}
//             />

//             <View style={styles.infoBox}>
//                 <Text style={styles.infoTitle}>Why these dates are lucky:</Text>
//                 <Text style={styles.infoText}>
//                     These alternative dates have single digits ({luckyDates.join(', ')})
//                     that match your lucky numbers, ensuring positive energy alignment and
//                     successful outcomes.
//                 </Text>
//             </View>
//         </View>
//     );
// };

export default Result

const styles = StyleSheet.create({
    headerCard: {
        backgroundColor: 'white',
        borderRadius: ms(5),
        elevation: 5,
        marginBottom: ms(15),
    },
    headerText: {
        color: 'white',
        fontSize: fs.m,
        textAlign: 'justify',
        lineHeight: ms(22),
        fontWeight: '500',
    },
    gradient: { borderRadius: ms(5), paddingVertical: ms(15), paddingHorizontal: ms(15) },
    highlight: {
        fontSize: fs.m,
        color: 'rgba(9, 255, 0, 1)', fontWeight: '600'
    },
    container: {
        padding: scale(12),
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: scale(20),
    },
    message: {
        fontSize: moderateScale(14),
        color: '#374151',
        textAlign: 'center',
        marginBottom: verticalScale(10),
    },
    button: {
        backgroundColor: '#2563EB',
        paddingVertical: verticalScale(10),
        paddingHorizontal: scale(20),
        borderRadius: moderateScale(8),
    },
    buttonText: {
        color: '#FFF',
        fontWeight: '600',
    },
    header: {
        alignItems: 'center',
        marginBottom: verticalScale(12),
    },
    // headerText: {
    //     fontSize: moderateScale(13),
    //     color: '#374151',
    //     textAlign: 'center',
    // },
    bold: {
        fontWeight: '600',
    },
    profileContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: scale(10),
    },
    profileBox: {
        flex: 1,
        borderWidth: 1,
        borderRadius: moderateScale(10),
        padding: moderateScale(12),
        marginBottom: verticalScale(12),
    },
    profileHeading: {
        fontSize: moderateScale(15),
        fontWeight: '600',
        marginBottom: verticalScale(8),
        textAlign: 'center',
    },
    circleRow: {
        // flexDirection: 'row',
        // justifyContent: 'center',
        alignItems: 'center',
        gap: scale(10),
        marginBottom: verticalScale(10),
    },
    infoBox: {
        padding: moderateScale(8),
        borderRadius: moderateScale(8),
    },
    label: {
        fontSize: fs.sm,
        textAlign: 'justify',
        lineHeight: ms(20)
    },
    value: {
        fontSize: fs.sm,
        fontWeight: '600',
    },
    commonBox: {
        borderWidth: 1,
        borderRadius: moderateScale(10),
        padding: moderateScale(12),
        marginTop: verticalScale(8),
    },
    subHeading: {
        fontSize: fs.m,
        fontWeight: '600',
        marginBottom: verticalScale(4),
    },
    dateCenter: {
        alignItems: 'center',
        marginBottom: verticalScale(10),
    },
    dateHeading: {
        fontSize: moderateScale(15),
        fontWeight: '700',
        color: '#111827',
    },
    dateSub: {
        fontSize: moderateScale(12),
        color: '#6B7280',
    },
    resultBox: {
        marginTop: verticalScale(6),
    },
    tipBox: {
        // borderWidth: .5,
        borderRadius: moderateScale(10),
        padding: moderateScale(10),
        marginTop: verticalScale(8),
    },
    listItem: {
        fontSize: fs.l,
        color: '#374151',
        marginVertical: verticalScale(2),
    },
    greenCard: {
        backgroundColor: '#ECFDF5',
        borderColor: '#A7F3D0',
    },
    redCard: {
        backgroundColor: '#FEF2F2',
        borderColor: '#FECACA',
    },
    noteCard: {
        backgroundColor: '#FFFBEB',
        borderColor: '#FDE68A',
    },
    noteBox: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    noteText: {
        fontSize: moderateScale(12),
        lineHeight: moderateScale(18),
    },
    cardContainer: {
        backgroundColor: '#EBF5FF',
        borderColor: '#BFDBFE',
    },
    columnWrapper: {
        justifyContent: 'space-between',
        marginBottom: verticalScale(10),
    },
    dateBox: {
        flex: 1,
        backgroundColor: '#DBEAFE',
        borderWidth: 1,
        borderColor: '#BFDBFE',
        borderRadius: moderateScale(10),
        padding: moderateScale(12),
        margin: scale(5),
        alignItems: 'center',
    },
    dateText: {
        fontSize: moderateScale(14),
        fontWeight: 'bold',
        color: '#1E40AF',
        marginBottom: verticalScale(6),
        textAlign: 'center',
    },
    subText: {
        fontSize: moderateScale(12),
        color: '#1D4ED8',
        marginBottom: verticalScale(6),
        textAlign: 'center',
    },
    badge: {
        backgroundColor: '#BFDBFE',
        borderRadius: 20,
        paddingVertical: verticalScale(4),
        paddingHorizontal: scale(10),
    },
    badgeText: {
        color: '#1E3A8A',
        fontWeight: '600',
        fontSize: moderateScale(12),
        textAlign: 'center',
    },
    infoBox: {
        backgroundColor: '#DBEAFE',
        borderRadius: moderateScale(10),
        padding: moderateScale(12),
        marginTop: verticalScale(10),
    },
    infoTitle: {
        fontWeight: 'bold',
        color: '#1E3A8A',
        marginBottom: verticalScale(4),
        fontSize: fs.m,
    },
    infoText: {
        color: '#1E3A8A',
        fontSize: fs.sm,
        lineHeight: moderateScale(20),
        textAlign: 'justify'
    },
    circleRows: {
            flexDirection: 'row',
            justifyContent: 'space-evenly',
            alignItems: 'center',
            marginTop: moderateScale(10),
        },
});