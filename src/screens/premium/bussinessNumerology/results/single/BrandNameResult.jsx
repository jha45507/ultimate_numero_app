import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { moderateScale, ms } from 'react-native-size-matters';

import Wrapper from '../../../../Wrapper';
import { Circle } from '../../../../../common/input';
import { H2, H3, Para, Spara } from '../../../../../common/TestTag';
import { fs } from '../../../../../common/fontSize';
import { Colors } from '../../../../../common/color';
import { Information, Warning } from '../../../../../common/UsingChaldeanSystemDisclaimer';
import GradientInfoBox from '../../../../../common/gradientInfoBox';
import CommonCard from '../../../../../common/commonCard';
import CommonBox from '../../../../../common/commonBox';
import StatusBox from '../../../../../common/statusBox';

const BrandNameResult = ({ route }) => {
    const {
        owner = {},
        psychicNumber = 0,
        destinyNumber = 0,
        nameNumber = 0,
        luckyLetters = [],
        brandNamesResults = [],
    } = route.params.data || {};

    return (
        <Wrapper>
            {/* Header Section */}
            {/* <View style={styles.headerCard}>
                <LinearGradient
                    colors={[Colors.primary, Colors.secondary]}
                    start={{ x: 1, y: 0 }}
                    end={{ x: 0, y: 1 }}
                    style={styles.gradient}
                >
                    <Text style={styles.headerText}>
                        Brand name compatibility analysis for{' '}
                        <Text style={styles.highlight}>{owner.name}</Text>
                    </Text>
                    <Text style={styles.subHeaderText}>
                        Based on numerological analysis of owner details and brand names
                    </Text>
                </LinearGradient>
            </View> */}
            <GradientInfoBox
              highlightText={owner.name}
              text={`Brand name compatibility analysis for`}
              
            />           
            <Para text={"Based on numerological analysis of owner details and brand names"} style={{textAlign:'center'}}/>
            

            {/* Owner Numerological Profile */}
            <CommonBox heading={"Owner Numerological Profile"} textStyle={{textAlign:"center"}} >
                <CommonCard text={owner.name} textStyle={{textAlign:"center"}} backgroundColor={Colors.bgBlue50} >
                    {/* CIRCLE BOXES */}
                    <View style={styles.circleRow}>
                        <Circle num={nameNumber} title="Name Number" />
                        <Circle num={psychicNumber} title="Psychic Number" />
                        <Circle num={destinyNumber} title="Destiny Number" />
                    </View>
                    <CommonCard text={"Lucky Letters:"} backgroundColor={Colors.bgBlue100} textStyle={{textAlign:"center",fontWeight:'600'}}>
                        <View style={styles.letterRow}>
                        {luckyLetters.map((letter, idx) => (
                            <View key={idx} style={styles.letterCircle}>
                                <Text style={styles.letterText}>{letter}</Text>
                            </View>
                        ))}
                    </View>
                    <Para text="Starting brand names with these letters is considered auspicious for you." style={{textAlign:'center',color:Colors.textBlue800}} />
                    </CommonCard>

                </CommonCard>
            </CommonBox>
            {/* Brand Names Analysis */}
            <CommonBox heading={`Brand Names Compatibility Analysis`}>
                {brandNamesResults.map((result, index) => {
                    const isGoodBrandName = result.isCompatibleWithDestinyNumber;
                    const isDestinyCompatible = result.isCompatibleWithDestinyNumber;
                    const isCompatibleWithBoth = result.isCompatibleWithBoth;
                    return (
                    <CommonBox key={index} >
                        {/* Brand Name Details */}
                        <View style={styles.brandRow}>
                            <View style={[styles.brandBox,]}>
                                <Text style={styles.brandName}>{result.brandName}</Text>
                                <Circle num={result.brandNameNumber} title={`Brand Name Number`}/>
                            </View>
                            {/* Compatibility Score */}
                            <StatusBox
                                text={isCompatibleWithBoth ? 'Compatible' : isDestinyCompatible ? 'Compatible' : 'Not Compatible'}
                                textColor={isGoodBrandName ? Colors.textGreen700 : Colors.textRed700}
                                containerBorderColor={isGoodBrandName ? Colors.borderGreen300 : Colors.borderRed300}
                                containerColor={isGoodBrandName ? Colors.bgGreen100 : Colors.bgRed100}
                                showIcon={false}
                                textStyle={{fontSize:fs.s}}
                                containerStyle={{ padding:ms(10), }}
                            />
                        </View>

                        {/* Compatibility Breakdown */}
                        <CommonCard text={'Numerological Compatibility:'} textStyle={{color:Colors.labelColor,fontSize:fs.sm}} backgroundColor={Colors.bgGray50} >
                              <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:"center",justifyContent:'center'}}>
                                    <CommonCard backgroundColor={result.isCompatibleWithDestinyNumber ? Colors.bgGreen100 : Colors.bgRed50} containerStyle={{alignItems:'center',width:'48%'}}>
                                        <Para text="Destiny Number" style={{lineHeight: 0, marginVertical: moderateScale(0),fontWeight:'700',fontSize:ms(12)}} />
                                        <Para text={result.isCompatibleWithDestinyNumber ? 'Compatible' : 'Not Compatible'} style={{lineHeight: 0, marginVertical: moderateScale(0),fontSize:ms(10)}} />  

                                    </CommonCard>
                                     <CommonCard backgroundColor={result.isCompatibleWithNameNumber ? Colors.bgGreen100 : Colors.bgRed50} containerStyle={{alignItems:'center',marginLeft:moderateScale(10),width:'48%'}}>
                                        <Para text="Name Number" style={{fontWeight:'700',fontSize:ms(12),lineHeight: 0, marginVertical: moderateScale(0),}}/>
                                        <Para text={result.isCompatibleWithNameNumber ? 'Compatible' : 'Not Compatible'} style={{lineHeight: 0, marginVertical: moderateScale(0),fontSize:ms(10)}}  />      
                                    </CommonCard>
                              </View>
                        </CommonCard>
                        
                        {/* Recommendations */}
                        {result.isCompatibleWithDestinyNumber && result.isCompatibleWithNameNumber ? (                        
                            <CommonCard backgroundColor={Colors.bgGreen50}>
                                <Para style={{color:Colors.textGreen700}} text={"Both your Destiny Number and Name Number match with the business name. This is an ideal combination that supports strong visibility, decision-making, and natural expansion."} />
                            </CommonCard>
                        ) : result.isCompatibleWithDestinyNumber && !result.isCompatibleWithNameNumber ? (
                            <CommonCard backgroundColor={Colors.bgGreen50}>
                                <Para style={{color:Colors.textGreen700}} text={"Only your Name Number matches. This brings weaker support and may result in slower brand recognition, scattered energy, or lesser client connection."} />
                            </CommonCard>
                        ) : (result.isCompatibleWithNameNumber && (
                            <CommonCard backgroundColor={Colors.bgGreen50}>
                                <Para style={{color:Colors.textGreen700}} text={"Only your Name Number matches. This brings weaker support and may result in slower brand recognition, scattered energy, or lesser client connection."} />
                            </CommonCard>
                        ))}

                        {!result.isCompatibleWithDestinyNumber && !result.isCompatibleWithNameNumber && ( 
                            <CommonCard backgroundColor={Colors.bgRed50}>
                                <Para style={{color:Colors.textRed700}} text={"Neither your Destiny Number nor Name Number matches with the business name. This indicates a major disconnect between you and your brand’s energy. Such a mismatch can lead to confusion, lack of clarity, slow progress, or repeated challenges in business execution"} />
                            </CommonCard>
                        )}
                        {/* First Letter Suggestions */}
                        {!result.isFirstLetterLucky ? (
                            <CommonCard text={"First Letter Suggestion"} textStyle={{color:Colors.textYellow500,fontWeight:'600',fontSize:ms(14)}} backgroundColor={Colors.bgYellow50}>
                                <Para style={{color:Colors.textYellow500,fontSize:ms(12)}} text={`The First Alphabet of Business Name ${result.brandName.charAt(0).toUpperCase()} Does Not Match Your Name and Psychic Number`} />
                            </CommonCard>
                        ) : (
                            <CommonCard text={"First Letter Suggestion"} textStyle={{color:Colors.textGreen800}} backgroundColor={Colors.bgGreen50}>
                                <Para style={{color:Colors.textGreen700,fontSize:ms(12)}} text={`The First Alphabet of Business Name ${result.brandName.charAt(0).toUpperCase()} Matches Your Name and Psychic Number`} />
                            </CommonCard>
                        )}                      
                    </CommonBox>
                  );
                 })}
            </CommonBox>

            {/* Owner Numerological Profile */}
            {/* <H2 text="Owner Numerological Profile" />
            <View style={styles.ownerCard}>
                <Text style={styles.ownerName}>{owner.name}</Text>

                <View style={styles.numberRow}>
                    {[
                        { num: nameNumber, label: 'Name Number' },
                        { num: psychicNumber, label: 'Psychic Number' },
                        { num: destinyNumber, label: 'Destiny Number' },
                    ].map(({ num, label }, i) => (
                        <View key={i}>
                            <Circle num={num} />
                            <Spara text={label} fw="600" />
                        </View>
                    ))}
                </View>

                <View style={styles.luckyLetterBox}>
                    <Text style={styles.sectionTitle}>Lucky Letters:</Text>
                    <View style={styles.letterRow}>
                        {luckyLetters.map((letter, idx) => (
                            <View key={idx} style={styles.letterCircle}>
                                <Text style={styles.letterText}>{letter}</Text>
                            </View>
                        ))}
                    </View>
                    <Para text="Starting brand names with these letters is considered auspicious for you." />
                </View>
            </View> */}

            {/* Brand Names Compatibility */}
            {/* <H2 text="Brand Names Compatibility Analysis" />
            {brandNamesResults.map((result, index) => {
                const { brandName, brandNameNumber, isCompatibleWithDestinyNumber, isCompatibleWithNameNumber, isFirstLetterLucky } = result;
                const bothMatch = isCompatibleWithDestinyNumber && isCompatibleWithNameNumber;
                const isGood = isCompatibleWithDestinyNumber;

                return (
                    <View key={index} style={styles.resultCard}>
                      
                        <View style={styles.brandRow}>
                            <View style={styles.brandBox}>
                                <Text style={styles.brandName}>{brandName}</Text>
                                <Circle num={brandNameNumber} />
                            </View>

                            <View style={[styles.tag, isGood ? styles.goodTag : styles.badTag]}>
                                <Text style={isGood ? styles.goodText : styles.badText}>
                                    {bothMatch || isGood ? 'Compatible' : 'Not Compatible'}
                                </Text>
                            </View>
                        </View>

                       
                        <View style={styles.breakdownBox}>
                            <H3 text="Numerological Compatibility:" />
                            <View style={styles.breakdownRow}>
                                {[
                                    {
                                        label: 'Destiny Number',
                                        compatible: isCompatibleWithDestinyNumber,
                                    },
                                    {
                                        label: 'Name Number',
                                        compatible: isCompatibleWithNameNumber,
                                    },
                                ].map(({ label, compatible }, i) => (
                                    <View
                                        key={i}
                                        style={[
                                            styles.breakdownItem,
                                            compatible ? styles.goodBg : styles.badBg,
                                        ]}
                                    >
                                        <Text style={styles.breakdownLabel}>{label}</Text>
                                        <Text style={styles.breakdownValue}>
                                            {compatible ? 'Compatible' : 'Not Compatible'}
                                        </Text>
                                    </View>
                                ))}
                            </View>
                        </View>

                      
                        <View
                            style={[
                                styles.tipBox,
                                bothMatch
                                    ? styles.goodTip
                                    : !isCompatibleWithDestinyNumber && !isCompatibleWithNameNumber
                                        ? styles.badTip
                                        : styles.warningTip,
                            ]}
                        >
                            <Para
                                text={
                                    bothMatch
                                        ? 'Both your Destiny and Name Numbers align — an ideal combination for visibility, decision-making, and expansion.'
                                        : !isCompatibleWithDestinyNumber && !isCompatibleWithNameNumber
                                            ? 'Neither your Destiny nor Name Number matches. This may create challenges or lack of harmony with your brand’s energy.'
                                            : 'Only one of your numbers aligns. This provides partial support and may slow recognition or growth.'
                                }
                            />
                        </View>

                       
                        <View
                            style={[
                                styles.tipBox,
                                isFirstLetterLucky ? styles.goodTip : styles.warningTip,
                            ]}
                        >
                            <H3 text="First Letter Suggestion" />
                            <Para
                                text={`The first letter "${brandName.charAt(0).toUpperCase()}" ${isFirstLetterLucky ? 'matches' : 'does not match'
                                    } your Name and Psychic Number.`}
                            />
                        </View>
                    </View>
                );
            })} */}

            {/* Disclaimer */}
            <Warning
                text=" This brand name compatibility analysis is based on numerological principles derived from your personal details."
            />
        </Wrapper>
    );
};

export default BrandNameResult;

const styles = StyleSheet.create({
    headerCard: {
        backgroundColor: 'white',
        borderRadius: ms(5),
        elevation: 5,
        marginBottom: ms(15),
    },
    gradient: { borderRadius: ms(5), paddingVertical: ms(15), paddingHorizontal: ms(15) },
    headerText: {
        color: 'white',
        fontSize: fs.m,
        textAlign: 'justify',
        lineHeight: ms(22),
        fontWeight: '500',
    },
    subHeaderText: {
        color: 'white',
        fontSize: fs.m,
        textAlign: 'justify',
        lineHeight: ms(22),
        fontWeight: '500',
        marginTop: ms(5),
    },
    highlight: { color: 'rgba(9, 255, 0, 1)', fontWeight: '600' },

    ownerCard: {
        backgroundColor: '#EFF6FF',
        // padding: ms(16),
        borderRadius: ms(8),
        marginVertical: ms(15),
    },
    ownerName: {
        fontSize: fs.l,
        fontWeight: '600',
        color: '#1E40AF',
        textAlign: 'center',
        marginBottom: ms(12),
    },
    numberRow: {
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        marginBottom: ms(12),
    },
    luckyLetterBox: {
        backgroundColor: '#DBEAFE',
        padding: ms(12),
        borderRadius: ms(8),
    },
    sectionTitle: {
        color: '#1E3A8A',
        fontWeight: '500',
        marginBottom: ms(8),
        fontSize: fs.m,
    },
    letterRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', paddingVertical: ms(10) },
    letterCircle: {
        backgroundColor: '#BFDBFE',
        width: ms(32),
        height: ms(32),
        borderRadius: ms(16),
        alignItems: 'center',
        justifyContent: 'center',
        margin: 3,
    },
    letterText: { color: '#1E3A8A', fontWeight: '600',fontSize: fs.m },

    resultCard: {
        backgroundColor: '#F9FAFB',
        borderRadius: ms(8),
        marginBottom: ms(20),
    },
    brandRow: {
       // backgroundColor: 'white',
        //padding: ms(20),
        //elevation: 4,
        //borderRadius: ms(10),
        //marginTop: ms(10),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    brandBox: { alignItems: 'left',width:'50%'},
    brandName: { fontSize: fs.xl, fontWeight: '500', color: Colors.primary, textAlign: 'center', },

    tag: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
    goodTag: { backgroundColor: '#DCFCE7' },
    badTag: { backgroundColor: '#FEE2E2' },
    goodText: { color: '#166534', fontWeight: '600' },
    badText: { color: '#991B1B', fontWeight: '600' },

    breakdownBox: {
        backgroundColor: '#fff',
        borderRadius: ms(8),
        padding: ms(10),
        marginTop: ms(10),
    },
    breakdownRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: ms(15),
    },
    breakdownItem: {
        padding: ms(8),
        borderRadius: ms(6),
        width: '45%',
        alignItems: 'center',
    },
    breakdownLabel: { fontWeight: '500', fontSize: fs.sm },
    breakdownValue: { fontSize: fs.s },
    goodBg: { backgroundColor: '#D1FAE5' },
    badBg: { backgroundColor: '#FECACA' },

    tipBox: { borderRadius: ms(8), padding: ms(12), marginTop: ms(10) },
    goodTip: { backgroundColor: '#ECFDF5' },
    badTip: { backgroundColor: '#FEF2F2' },
    warningTip: { backgroundColor: '#FEF9C3' },
    circleRow: {
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: moderateScale(10),
            },
             textContainer: {
            flex: 0,
            paddingHorizontal: moderateScale(6),
        
          },
          title: {
           color: Colors.black,
           fontSize: fs.sm,
           fontWeight: '700',
          },
          subtitle: {
            marginTop: moderateScale(2),
            color: Colors.text,
            fontSize: fs.s,
            fontWeight: '400',
          },
          leftIcon: {
            width: moderateScale(46),
            height: moderateScale(46),
            borderRadius: moderateScale(23),
            alignItems: 'center',
            justifyContent: 'center',
          },
          leftText: {
            //color: Colors.white,
            fontSize: moderateScale(18),
            fontWeight: '800',
          },
});
