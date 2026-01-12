import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { H2, Para, Spara } from '../../../../../common/TestTag';
import { Circle } from '../../../../../common/input';
import { moderateScale, ms, scale } from 'react-native-size-matters';
import Wrapper from '../../../../Wrapper';
import LinearGradient from 'react-native-linear-gradient';
import { Colors } from '../../../../../common/color';
import { fs } from '../../../../../common/fontSize';
import { Warning } from '../../../../../common/UsingChaldeanSystemDisclaimer';
import GradientInfoBox from '../../../../../common/gradientInfoBox';
import CommonBox from '../../../../../common/commonBox';
import CommonCard from '../../../../../common/commonCard';
import StatusBox from '../../../../../common/statusBox';

const WithPartnerAddressResults = ({ route }) => {
    const { partners = [] } = route.params.data || {};
    // const compatiblePartners = partners.filter(
    //     (p) => p.businessAddressResult?.isFriendlyWithDestiny === true
    // );
    // const incompatiblePartners = partners.filter(
    //     (p) => p.businessAddressResult?.isFriendlyWithDestiny === false
    // );

    const compatiblePartners = partners.filter(partner => partner.businessAddressResult?.isFriendlyWithDestiny === true);
    const incompatiblePartners = partners.filter(partner => partner.businessAddressResult?.isFriendlyWithDestiny === false);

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
                        Here's the numerological analysis of your business address:{" "}
                        <Text style={styles.highlight}>{partners[0]?.businessAddressResult?.houseNumber}</Text>
                    </Text>
                </LinearGradient>
            </View> */}

             <GradientInfoBox
              highlightText={partners[0]?.businessAddressResult?.houseNumber}
              text={`Here's the numerological analysis of your business address:`}
            /> 
            {/* Number Calculation */}
            <CommonBox heading={"Address Number Calculation"}>
                    <CommonCard containerStyle={{justifyContent:'center',alignItems:'center'}} backgroundColor={Colors.bgGray50} >
                        <H2 text={`Extracted numbers from "${partners[0]?.businessAddressResult?.houseNumber}":`} style={styles.h2Calc}/> 
                                  <View style={styles.row}>
                                    {partners[0]?.businessAddressResult?.houseNumbersDigits.map((d, index) => (
                                      <Text key={index} style={styles.number}>
                                        {d}
                                        {index !== partners[0]?.businessAddressResult?.houseNumbersDigits.length - 1 && (
                                          <Text style={styles.plus}>
                                            {'  '}+{'  '}
                                          </Text>
                                        )}
                                      </Text>
                                    ))}
                                    <Text style={styles.plus}> = </Text>
                                    <Text style={styles.number}>{partners[0]?.businessAddressResult?.totalSum}</Text>
                                  </View>
                                  <H2
                                    text={`Reduced to single digit  =  ${partners[0]?.businessAddressResult?.singleDigitSum}`}
                                    style={styles.h2Calc}
                                  />
                    </CommonCard>
                   
                   <Circle num={partners[0]?.businessAddressResult?.singleDigitSum} title="Address Number Value" />
            </CommonBox>

             {/* Partners Compatibility Analysis */}
            <CommonBox heading={"Partner Compatibility Analysis"}>
                 {partners.map((partner, index) => {
                    const isCompatible = partner.businessAddressResult?.isFriendlyWithDestiny;
                    return (
                        <CommonBox key={index}>
                            <View style={[styles.circleRow,{marginTop:moderateScale(0),justifyContent: 'space-between',}]}>
                                <H2 text={partner?.name || "N/A"}/>
                                 <StatusBox
                                            text={isCompatible ? 'Compatible' : 'Not Compatible'}
                                            textColor={isCompatible ? Colors.textGreen800 : Colors.textRed800}
                                            containerBorderColor={isCompatible ? Colors.borderGreen300 : Colors.borderRed300}
                                            containerColor={isCompatible ? Colors.bgGreen100 : Colors.bgRed50}
                                            showIcon={false}
                                            textStyle={{fontSize:fs.sm}}
                                            containerStyle={{ padding:ms(5),marginHorizontal:ms(0),paddingHorizontal:ms(10), marginTop: ms(0), }}
                                        />
                            </View>
                            <View style={styles.circleRow}>
                                <Circle num={partner?.businessAddressResult?.destinyNumber || 0} title="Destiny Number" />
                                <Circle num={partners[0]?.businessAddressResult?.singleDigitSum || 0} title="Address Number" />
                            </View>

                            <CommonCard textStyle={{fontWeight:'600'}} textColor={isCompatible ? Colors.textGreen700 : Colors.textRed700} text={isCompatible ? "✓ Favorable Match" : "✗ Challenging Match"} backgroundColor={isCompatible ? Colors.bgGreen100 : Colors.bgRed100}>
                                <Para
                                style={{color:isCompatible ? Colors.textGreen700 : Colors.textRed700}}
                                text={isCompatible ? `This business address is numerologically compatible with your destiny number. This combination supports success, growth, and positive energy flow in your business endeavors.` : `This business address creates some numerological challenges with your destiny number. Consider address modifications or additional remedies to enhance business harmony.`}
                                />
                            </CommonCard>
                        </CommonBox>
                    );
                })}
            </CommonBox>
             {/* Summary Section */}
            <CommonBox>
                <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:"center",justifyContent:'center'}}>
                    <CommonCard backgroundColor={Colors.bgGreen100} containerStyle={{alignItems:'center',width:'48%', marginTop: moderateScale(0),}}>
                        <Para text={compatiblePartners.length} style={{color:Colors.textGreen800,marginVertical: moderateScale(0),fontWeight:'700',}} />
                        <Para text={"Compatible Partners"} style={{color:Colors.textGreen700,marginVertical: moderateScale(0),fontSize:ms(10)}} />  
                    </CommonCard>
                    <CommonCard backgroundColor={Colors.bgRed50} containerStyle={{alignItems:'center',marginLeft:moderateScale(10),width:'48%', marginTop: moderateScale(0),}}>
                        <Para text={incompatiblePartners.length} style={{color:Colors.textRed800,fontWeight:'700',fontSize:ms(12),lineHeight: 0, marginVertical: moderateScale(0),}}/>
                        <Para text={"Incompatible Partners"} style={{color:Colors.textRed700, marginVertical: moderateScale(0),fontSize:ms(10)}}  />      
                    </CommonCard>              
                </View>
            </CommonBox>

            {/* Note Section */}
            <Warning text=" This analysis considers each partner's numerological compatibility with the business address for optimal success." />

            

            {/* Address Number Calculation */}
            {/* <View>
                <H2 text="Address Number Calculation" />
                <View style={styles.cardInner}>
                    <Para text={`Extracted numbers from " ${partners[0]?.businessAddressResult?.houseNumber}" :`} />

                    <View style={styles.flexRow}>
                        {partners[0]?.businessAddressResult?.houseNumbersDigits.map((digit, index) => (
                            <View key={index} style={styles.digitWrapper}>
                                <Text style={styles.digit}>{digit}</Text>
                                {index <
                                    partners[0]?.businessAddressResult?.houseNumbersDigits.length - 1 && (
                                        <Text style={styles.plus}>+</Text>
                                    )}
                            </View>
                        ))}
                        <Text style={styles.equals}>=</Text>
                        <Text style={styles.digit}>{partners[0]?.businessAddressResult?.totalSum}</Text>
                    </View>

                    <Para text={`Reduced to single digit = ${partners[0]?.businessAddressResult?.singleDigitSum}`} />

                    <View style={styles.center}>
                        <Circle num={partners[0]?.businessAddressResult?.singleDigitSum} />
                        <Para text="Address Number Value" />
                    </View>
                </View>
            </View> */}

            {/* Partner Compatibility */}
            {/* <H2 text="Partner Compatibility Analysis" /> */}
            {/* <Text style={styles.sectionHeading}>Partner Compatibility Analysis</Text> */}
            {/* {partners.map((partner, index) => {
                const isCompatible = partner.businessAddressResult?.isFriendlyWithDestiny;
                return (
                    <View key={index} style={[styles.partnerCard,]}>
                        <View>
                            <View style={styles.partnerHeader}>
                                <Text style={styles.partnerName}>{partner.name}</Text>
                                <View
                                    style={[
                                        styles.statusTag,
                                        {
                                            backgroundColor: isCompatible ? '#D1FAE5' : '#FEE2E2',
                                        },
                                    ]}
                                >
                                    <Text
                                        style={{
                                            color: isCompatible ? '#065F46' : '#991B1B',
                                            fontWeight: '600',
                                        }}
                                    >
                                        {isCompatible ? 'Compatible' : 'Not Compatible'}
                                    </Text>
                                </View>
                            </View>

                            <View style={styles.numbersRow}>
                                <View style={styles.numberBox}>
                                    <Circle
                                        num={partner.businessAddressResult.destinyNumber}
                                    />
                                    <Para text="Destiny Number" />
                                </View>
                                <View style={styles.numberBox}>
                                    <Circle
                                        num={partners[0]?.businessAddressResult?.singleDigitSum || 0}
                                    />
                                    <Para text="Address Number" />
                                </View>
                            </View>

                            <View
                                style={[
                                    styles.analysisBox,
                                    {
                                        backgroundColor: isCompatible ? '#ECFDF5' : '#FEF2F2',
                                        borderColor: isCompatible ? '#A7F3D0' : '#FECACA',
                                    },
                                ]}
                            >
                                <Text
                                    style={[
                                        styles.matchHeading,
                                        { color: isCompatible ? '#047857' : '#B91C1C' },
                                    ]}
                                >
                                    {isCompatible ? '✓ Favorable Match' : '✗ Challenging Match'}
                                </Text>
                                <Text
                                    style={[
                                        styles.matchText,
                                        { color: isCompatible ? '#047857' : '#B91C1C' },
                                    ]}
                                >
                                    {isCompatible
                                        ? 'This business address is numerologically compatible with your destiny number. This combination supports success, growth, and positive energy flow in your business endeavors.'
                                        : 'This business address creates some numerological challenges with your destiny number. Consider address modifications or remedies to enhance harmony.'}
                                </Text>
                            </View>
                        </View>
                    </View>
                );
            })} */}

            {/* Summary Section */}
            {/* <View>
                <H2 text="Overall Compatibility Summary" />
                <View style={styles.summaryGrid}>
                    <View style={[styles.summaryBox, styles.greenBox]}>
                        <Text style={styles.summaryNumber}>{compatiblePartners.length}</Text>
                        <Spara text="Compatible Partners" fw="600" />
                    </View>
                    <View style={[styles.summaryBox, styles.redBox]}>
                        <Text style={styles.summaryNumber}>{incompatiblePartners.length}</Text>
                        <Spara text="Incompatible Partners" fw="600" />
                    </View>
                </View>
            </View> */}

           
        </Wrapper>
    );
}

export default WithPartnerAddressResults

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
        padding: moderateScale(16),
    },
    centerView: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: moderateScale(40),
    },
    infoText: {
        fontSize: moderateScale(14),
        textAlign: 'center',
        color: '#4B5563',
        marginBottom: moderateScale(12),
    },
    primaryButton: {
        backgroundColor: '#3B82F6',
        paddingVertical: moderateScale(10),
        paddingHorizontal: moderateScale(20),
        borderRadius: moderateScale(6),
    },
    buttonText: {
        color: '#fff',
        fontWeight: '600',
    },
    headerSection: {
        alignItems: 'center',
        marginBottom: moderateScale(20),
    },
    heading: {
        fontSize: moderateScale(18),
        fontWeight: '700',
        color: '#1E3A8A',
        marginBottom: moderateScale(6),
    },
    subText: {
        fontSize: moderateScale(13),
        color: '#4B5563',
        textAlign: 'center',
    },
    cardInner: {
        alignItems: 'center',
        backgroundColor: 'white',
        elevation: 4,
        padding: ms(10),
        marginVertical: ms(15),
        borderRadius: ms(10)
    },
    flexRow: {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
        justifyContent: 'center',
    },
    digitWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    digit: {
        fontSize: moderateScale(20),
        fontWeight: '700',
        color: '#2563EB',
    },
    plus: {
        fontSize: moderateScale(18),
        color: '#6B7280',
        marginHorizontal: moderateScale(4),
    },
    equals: {
        fontSize: moderateScale(18),
        color: '#6B7280',
        marginHorizontal: moderateScale(6),
    },
    center: {
        alignItems: 'center',
    },
    sectionHeading: {
        fontSize: moderateScale(16),
        fontWeight: '700',
        color: '#1E3A8A',
        textAlign: 'center',
        marginVertical: moderateScale(10),
    },
    partnerCard: {
        backgroundColor: 'white',
        elevation: 4,
        padding: ms(10),
        marginVertical: ms(15),
        borderRadius: ms(10)
    },
    partnerHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    partnerName: {
        fontSize: fs.sl,
        fontWeight: '600',
        color: '#111827',
    },
    statusTag: {
        paddingHorizontal: moderateScale(8),
        paddingVertical: moderateScale(4),
        borderRadius: moderateScale(10),
    },
    numbersRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginVertical: moderateScale(10),
    },
    numberBox: {
        alignItems: 'center',
    },
    numberLabel: {
        fontSize: moderateScale(12),
        color: '#6B7280',
        marginTop: moderateScale(4),
    },
    analysisBox: {
        padding: moderateScale(10),
        borderWidth: 1,
        borderRadius: moderateScale(10),
    },
    matchHeading: {
        fontSize: fs.sl,
        fontWeight: '500',
        marginBottom: moderateScale(4),
    },
    matchText: {
        fontSize: fs.m,
        lineHeight: moderateScale(25),
        textAlign: 'justify'
    },
    summaryGrid: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginVertical: ms(15)
    },
    summaryBox: {
        flex: 1,
        padding: moderateScale(12),
        borderRadius: moderateScale(10),
        alignItems: 'center',
        marginHorizontal: moderateScale(5),
    },
    greenBox: {
        backgroundColor: '#ECFDF5',
        borderWidth: 1,
        borderColor: '#A7F3D0',
    },
    redBox: {
        backgroundColor: '#FEF2F2',
        borderWidth: 1,
        borderColor: '#FECACA',
    },
    summaryNumber: {
        fontSize: moderateScale(20),
        fontWeight: '700',
    },
    summaryLabel: {
        fontSize: moderateScale(12),
        color: '#374151',
    },
    noteCard: {
        backgroundColor: '#FEF3C7',
        borderColor: '#FCD34D',
    },
    noteText: {
        color: '#92400E',
        fontSize: moderateScale(12),
    },

    calcBox: {
            elevation: 2,
            backgroundColor: 'white',
            padding: moderateScale(15),
            borderRadius: moderateScale(10),
            marginTop: moderateScale(20),
          },
          centerText: { textAlign: 'center' },
        
          row: {
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'center',
            marginTop: moderateScale(20),
            rowGap: ms(10),
            // backgroundColor: '#f4f4f4ff',
            // padding: ms(30),
            //borderRadius: ms(10),
          },
          column: {
            flexDirection: 'column',
            justifyContent: 'center',
            marginTop: moderateScale(20),
            backgroundColor: '#f4f4f4ff',
            padding: ms(15),
            borderRadius: ms(10),
          },
          number: {
            fontSize: scale(24),
            fontWeight: '700',
            color: Colors.black,
          },
          plus: {
            fontSize: scale(22),
            fontWeight: '400',
            color: 'grey',
          },
          h2Calc: {
            textAlign: 'center',
            color: Colors.text,
            marginTop: moderateScale(10),
            fontWeight: '500',
            fontSize:ms(16),
          },
          circleRow: {
                    flexDirection: 'row',
                    justifyContent: 'space-around',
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