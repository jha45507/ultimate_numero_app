import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Wrapper from '../../../../Wrapper';
import { H2, Para, Spara } from '../../../../../common/TestTag';
import { Circle } from '../../../../../common/input';
import { moderateScale, ms } from 'react-native-size-matters';
import LinearGradient from 'react-native-linear-gradient';
import { fs } from '../../../../../common/fontSize';
import { Colors } from '../../../../../common/color';
import { Information, Warning } from '../../../../../common/UsingChaldeanSystemDisclaimer';
import GradientInfoBox from '../../../../../common/gradientInfoBox';
import CommonBox from '../../../../../common/commonBox';
import CommonCard from '../../../../../common/commonCard';
import StatusBox from '../../../../../common/statusBox';

const WithPartnerBrandNameResults = ({ route }) => {
    const {
        brandName = "",
        isBrandNameLucky = false,
        brandNameNumber = 0,
        brandNamesResults = [],
    } = route.params.data || {};

    const compatibilityStyles = {
        red: {
            containerColor: Colors.bgRed100,
            borderColor: Colors.borderRed200,
            textColor: Colors.textRed800,
        },
        green: {
            containerColor: Colors.bgGreen100,
            borderColor: Colors.borderGreen200,
            textColor: Colors.textGreen800,
        },
        yellow: {
            containerColor: Colors.bgYellow100,
            borderColor: Colors.borderYellow200,
            textColor: Colors.textYellow500,
        },
        gray: {
            containerColor: Colors.bgGray50,
            borderColor: Colors.borderGray200,
            textColor: Colors.text,
        },
    };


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
                        <Text style={styles.highlight}>{brandName}</Text>
                    </Text>
                    <Text style={styles.subHeaderText}>
                        Based on numerological analysis of brand name and business partners
                    </Text>
                </LinearGradient>
            </View> */}

            <GradientInfoBox
              highlightText={brandName}
              text={`Brand name compatibility analysis for`}
              
            />           
            <Para text={"Based on numerological analysis of brand name and business partners"} style={{textAlign:'center'}}/>
            
            <CommonBox heading={'Brand Name Analysis'}>
                <CommonCard containerStyle={{alignItems:'center'}} text={brandName} backgroundColor={Colors.bgBlue50}>
                    <Circle num={brandNameNumber} title={`Brand Name Number`} />
                </CommonCard>
            </CommonBox>

              <CommonBox heading={`Partners Compatibility Analysis`}>
                {brandNamesResults.map((result, index) => {
                    // const isGoodBrandName = result.isCompatibleWithDestinyNumber;
                    // const isDestinyCompatible = result.isCompatibleWithDestinyNumber;
                    // const isCompatibleWithBoth = result.isCompatibleWithBoth;
                    const partner = result.partner;
                    const isDestinyCompatible = partner.isCompatibleWithDestinyNumber === 1;
                    const isNameCompatible = partner.isCompatibleWithNameNumber === 1;
                    const isBothCompatible = partner.isCompatibleWithBoth === 1;

                    let compatibilityStatus = 'Not Compatible';
                    let compatibilityColor = compatibilityStyles.red;
                            
                    if (isBothCompatible) {
                        compatibilityStatus = 'Compatible';
                        compatibilityColor = compatibilityStyles.green;
                    } else if (isDestinyCompatible) {
                        compatibilityStatus = 'Compatible';
                        compatibilityColor = compatibilityStyles.yellow;
                    }
                    const { containerColor, borderColor, textColor } = compatibilityColor;
                    return (
                    <CommonBox heading={partner.name} key={index} >
                        {/* <CommonCard text={partner.name}  textStyle={{textAlign:"center"}} backgroundColor={Colors.bgGray50} > */}
                                {/* CIRCLE BOXES */}
                                <View style={styles.circleRow}>
                                    <Circle num={partner.nameNumber} title="Name Number" />
                                    <Circle num={partner.psychicNumber} title="Psychic Number" />
                                    <Circle num={partner.destinyNumber} title="Destiny Number" />
                                </View>
                                <Para text={`DOB: ${new Date(partner.dateOfBirth).toLocaleDateString()}`}style={{textAlign:'center',fontWeight:500}} />
                                <StatusBox
                                    text={compatibilityStatus}
                                    textColor={textColor}
                                    containerBorderColor={borderColor}
                                    containerColor={containerColor}
                                    showIcon={false}
                                    textStyle={{fontSize:fs.sm}}
                                    containerStyle={{ padding:ms(10), }}
                                />
                        {/* </CommonCard> */}

                        {/* Compatibility Breakdown */}
                        <CommonCard text={'Numerological Compatibility:'} textStyle={{color:Colors.labelColor,fontSize:fs.sm}} backgroundColor={Colors.bgGray50} >
                              <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:"center",justifyContent:'center'}}>
                                    <CommonCard backgroundColor={isDestinyCompatible? Colors.bgGreen100 : Colors.bgRed50} containerStyle={{alignItems:'center',width:'48%'}}>
                                        <Para text="Destiny Number" style={{lineHeight: 0, marginVertical: moderateScale(0),fontWeight:'700',fontSize:ms(12)}} />
                                        <Para text={isDestinyCompatible? 'Compatible' : 'Not Compatible'} style={{lineHeight: 0, marginVertical: moderateScale(0),fontSize:ms(10)}} />  

                                    </CommonCard>
                                     <CommonCard backgroundColor={isNameCompatible ? Colors.bgGreen100 : Colors.bgRed50} containerStyle={{alignItems:'center',marginLeft:moderateScale(10),width:'48%'}}>
                                        <Para text="Name Number" style={{fontWeight:'700',fontSize:ms(12),lineHeight: 0, marginVertical: moderateScale(0),}}/>
                                        <Para text={isNameCompatible ? 'Compatible' : 'Not Compatible'} style={{lineHeight: 0, marginVertical: moderateScale(0),fontSize:ms(10)}}  />      
                                    </CommonCard>
                              </View>
                        </CommonCard>
                        
                        {/* Recommendations */}
                        {isBothCompatible ? (                        
                            <Warning showIcon={false} borderColor={Colors.bgGreen50} backgroundColor={Colors.bgGreen50} titleColor={Colors.textGreen700} textColor={Colors.textGreen700} title='Excellent Choice!' text={` Both Destiny Number and Name Number are compatible with the brand name.This partner brings strong alignment that supports business visibility, decision-making, and natural expansion.`}/>
                        ) : isDestinyCompatible ? (
                            <Warning  showIcon={false} borderColor={Colors.bgYellow50} backgroundColor={Colors.bgYellow50} titleColor={Colors.textYellow400} textColor={Colors.textYellow500} title='Good Compatibility!' text={` The Destiny Number is compatible with the brand name. While the Name Number doesn't match, this partnership can still work well with some adjustments. Focus on leveraging the partner's core strengths in business decisions.`}/>
                        ) : (
                            <Warning showIcon={false} borderColor={Colors.bgRed50} backgroundColor={Colors.bgRed50} titleColor={Colors.textRed700} textColor={Colors.textRed700} title='Needs Consideration:' text={` The Destiny Number is not compatible with the brand name. This indicates a potential disconnect that could lead to confusion, lack of clarity, slow progress, or repeated challenges in business execution with this partner.`}/>
                        )}
                    </CommonBox>
                  );
                 })}
            </CommonBox>
            {/* Brand Name Details */}
            {/* <View>
                <H2 text="Brand Name Analysis" />
                <View style={styles.brandContainer}>
                    <View style={{}}>
                        <Text style={styles.brandName}>{brandName}</Text>
                        <Circle num={brandNameNumber} />
                        <Para text="Brand Name Number" />
                    </View>

                    <View
                        style={[
                            styles.statusBox,
                            isBrandNameLucky ? styles.greenBg : styles.redBg,
                        ]}
                    >
                        <Text
                            style={[
                                styles.statusText,
                                isBrandNameLucky ? styles.greenText : styles.redText,
                            ]}
                        >
                            Brand Name Status:{" "}
                            {isBrandNameLucky ? "Lucky" : "Needs Improvement"}
                        </Text>
                    </View>
                </View>
            </View> */}

           
            {/* <View>
                <H2 text="Partners Compatibility Analysis" style={{ marginBottom: ms(15) }} />
                {brandNamesResults.map((result, index) => {
                    const partner = result.partner;
                    const isDestiny = partner.isCompatibleWithDestinyNumber === 1;
                    const isName = partner.isCompatibleWithNameNumber === 1;
                    const isBoth = partner.isCompatibleWithBoth === 1;

                    let status = "Not Compatible";
                    let statusStyle = styles.statusRed;
                    if (isBoth) {
                        status = "Compatible";
                        statusStyle = styles.statusGreen;
                    } else if (isDestiny) {
                        status = "Moderate Compatibility";
                        statusStyle = styles.statusYellow;
                    }

                    return (
                        <View key={index} style={styles.partnerCard}>
                           
                            <View style={{ backgroundColor: 'white', elevation: 4, padding: ms(20), borderRadius: ms(10) }}>
                                <View style={styles.partnerHeader}>
                                    <View style={styles.partnerInfo}>
                                        <Text style={styles.partnerName}>{partner.name}</Text>
                                        <View style={styles.numberRow}>
                                            <View style={styles.numberBox}>
                                                <Circle num={partner.nameNumber} />
                                                <Text style={styles.numberLabel}>Name</Text>
                                            </View>
                                            <View style={styles.numberBox}>
                                                <Circle num={partner.psychicNumber} />
                                                <Text style={styles.numberLabel}>Psychic</Text>
                                            </View>
                                            <View style={styles.numberBox}>
                                                <Circle num={partner.destinyNumber} />
                                                <Text style={styles.numberLabel}>Destiny</Text>
                                            </View>
                                        </View>
                                        <Text style={styles.dobText}>
                                            DOB: {new Date(partner.dateOfBirth).toLocaleDateString()}
                                        </Text>
                                    </View>

                                </View>

                                <View style={styles.compatibilityTag}>
                                    <Text style={[styles.compatibilityText, statusStyle]}>
                                        {status}
                                    </Text>
                                </View>
                            </View>

                          
                            <View style={styles.breakdownContainer}>
                                <H2 text="Numerological Compatibility:" />
                               
                                <View style={styles.breakdownRow}>
                                    <View
                                        style={[
                                            styles.breakdownBox,
                                            isDestiny ? styles.greenBg : styles.redBg,
                                        ]}
                                    >
                                        <Text style={styles.breakdownLabel}>Destiny Number</Text>
                                        <Text style={styles.breakdownResult}>
                                            {isDestiny ? "Compatible" : "Not Compatible"}
                                        </Text>
                                    </View>
                                    <View
                                        style={[
                                            styles.breakdownBox,
                                            isName ? styles.greenBg : styles.redBg,
                                        ]}
                                    >
                                        <Text style={styles.breakdownLabel}>Name Number</Text>
                                        <Text style={styles.breakdownResult}>
                                            {isName ? "Compatible" : "Not Compatible"}
                                        </Text>
                                    </View>
                                </View>
                            </View>

                         
                            <View style={styles.recommendationBox}>
                                {isBoth ? (
                                    <Text style={[styles.recommendationText, styles.greenText, { fontSize: fs.m }]}>
                                        <Text style={styles.bold}>Excellent Choice!</Text> Both
                                        Destiny and Name Numbers align well. This partner brings
                                        strong balance, visibility, and growth.
                                    </Text>
                                ) : isDestiny ? (
                                    <Text style={[styles.recommendationText, styles.yellowText, { fontSize: fs.m }]}>
                                        <Text style={styles.bold}>Good Compatibility!</Text> The
                                        Destiny Number aligns well; focus on balancing name-based
                                        energy for stronger business synergy.
                                    </Text>
                                ) : (
                                    <Text style={[styles.recommendationText, styles.redText, { fontSize: fs.m }]}>
                                        <Text style={styles.bold}>Needs Consideration:</Text> The
                                        Destiny Number isn’t compatible, indicating potential
                                        delays or challenges.
                                    </Text>
                                )}
                            </View>
                        </View>
                    );
                })}
            </View> */}

            {/* Summary */}
            {/* <View>
                <H2 text="Partnership Summary" style={{ marginVertical: ms(15) }} />
                <View style={styles.summaryContainer}>
                    <View style={styles.summaryRow}>
                        <View style={styles.summaryItem}>
                            <Text style={styles.summaryCount}>
                                {
                                    brandNamesResults.filter(
                                        (r) => r.partner.isCompatibleWithBoth === 1
                                    ).length
                                }
                            </Text>
                            <Text style={styles.greenText}>Best Compatible</Text>
                        </View>
                        <View style={styles.summaryItem}>
                            <Text style={[styles.summaryCount]}>
                                {
                                    brandNamesResults.filter(
                                        (r) =>
                                            r.partner.isCompatibleWithDestinyNumber === 1 &&
                                            r.partner.isCompatibleWithBoth === 0
                                    ).length
                                }
                            </Text>
                            <Text style={styles.yellowText}>Good Compatible</Text>
                        </View>
                        <View style={styles.summaryItem}>
                            <Text style={[styles.summaryCount]}>
                                {
                                    brandNamesResults.filter(
                                        (r) => r.partner.isCompatibleWithDestinyNumber === 0
                                    ).length
                                }
                            </Text>
                            <Text style={styles.redText}>Incompatible</Text>
                        </View>
                    </View>
                    <Para text="Based on this analysis, consider compatibility levels before making key business decisions with partners." />
                </View>
            </View> */}

            {/* Important Note */}

            <Warning text={` This brand name compatibility analysis is based on numerological principles derived from your partner's personal details.`} />
        </Wrapper>
    );
}

export default WithPartnerBrandNameResults

const styles = StyleSheet.create({
    headerText: {
        color: 'white',
        fontSize: fs.m,
        textAlign: 'justify',
        lineHeight: ms(22),
        fontWeight: '500',
    },
    gradient: { borderRadius: ms(5), paddingVertical: ms(15), paddingHorizontal: ms(15) },
    headerCard: {
        backgroundColor: 'white',
        borderRadius: ms(5),
        elevation: 5,
        marginBottom: ms(15),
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

    scrollContent: { padding: ms(12), paddingBottom: ms(40) },
    centerContainer: { alignItems: "center", paddingVertical: ms(40) },
    infoText: { fontSize: ms(14), color: "#374151", textAlign: "center" },
    button: {
        marginTop: ms(10),
        backgroundColor: "#3B82F6",
        paddingVertical: ms(10),
        paddingHorizontal: ms(20),
        borderRadius: ms(6),
    },
    buttonText: { color: "white", fontWeight: "600" },
    headerContainer: { alignItems: "center", marginBottom: ms(20) },
    para: { fontSize: ms(14), color: "#111827" },
    // highlight: { color: "#2563EB", fontWeight: "600" },
    subPara: { fontSize: ms(12), color: "#6B7280", marginTop: ms(4) },

    brandContainer: { flexDirection: 'row', alignItems: 'center', padding: ms(10), backgroundColor: 'white', elevation: 4, borderRadius: ms(10), marginVertical: ms(15) },
    brandName: { fontSize: ms(18), fontWeight: "600", color: "#1E3A8A", textAlign: 'center' },
    numberTitle: { fontSize: ms(12), marginTop: ms(4) },
    statusBox: {
        // marginTop: ms(10),
        padding: ms(10),
        borderRadius: ms(8),
        // width: "100%",
    },
    statusText: { fontSize: fs.m, fontWeight: 600 },
    greenBg: { backgroundColor: "#DCFCE7", borderColor: "#A7F3D0", borderWidth: 1 },
    redBg: { backgroundColor: "#FEE2E2", borderColor: "#FECACA", borderWidth: 1 },
    greenText: { color: "#166534", fontSize: fs.s, fontWeight: 400 },
    redText: { color: "#991B1B", fontSize: fs.s, fontWeight: 400 },
    yellowText: { color: "#92400E", fontSize: fs.s, fontWeight: 400 },

    partnerCard: {
        // marginBottom: ms(16),
        // marginVertical: ms(15),
        // backgroundColor: "#F9FAFB",
        // borderRadius: ms(10),
        // borderWidth: 1,
        // borderColor: "#E5E7EB",
        // padding: ms(10),
    },
    partnerHeader: { flexDirection: "row", justifyContent: "space-between" },
    partnerInfo: { flex: 1, padding: ms(6) },
    partnerName: { fontSize: ms(16), fontWeight: "600", color: "#1F2937" },
    numberRow: {
        flexDirection: "row",
        justifyContent: "space-evenly",
        marginVertical: ms(8),
    },
    numberBox: { alignItems: "center" },
    numberLabel: { fontSize: fs.m, color: "#6B7280", fontWeight: 500 },
    dobText: { fontSize: fs.sm, textAlign: "center", color: "#6B7280", fontWeight: 500 },
    compatibilityTag: { justifyContent: "center", alignItems: "center" },
    compatibilityText: {
        paddingVertical: ms(6),
        paddingHorizontal: ms(10),
        borderRadius: ms(20),
        borderWidth: 1,
        fontSize: ms(12),
        fontWeight: "500",
    },
    statusGreen: {
        backgroundColor: "#D1FAE5",
        borderColor: "#6EE7B7",
        color: "#065F46",
    },
    statusYellow: {
        backgroundColor: "#FEF9C3",
        borderColor: "#FACC15",
        color: "#78350F",
    },
    statusRed: {
        backgroundColor: "#FEE2E2",
        borderColor: "#FCA5A5",
        color: "#991B1B",
    },

    breakdownContainer: { marginTop: ms(10) },
    breakdownTitle: { fontSize: ms(13), fontWeight: "500", marginBottom: ms(6) },
    breakdownRow: {
        flexDirection: "row",
        justifyContent: "space-around",
        marginVertical: ms(15),
        backgroundColor: 'white',
        elevation: 4,
        paddingHorizontal: ms(5),
        paddingVertical: ms(10),
        borderRadius: ms(10)
    },
    breakdownBox: {
        flex: 1,
        marginHorizontal: ms(4),
        padding: ms(10),
        borderRadius: ms(8),
        alignItems: "center",
    },
    breakdownLabel: { fontSize: ms(12), fontWeight: "600" },
    breakdownResult: { fontSize: ms(11) },

    recommendationBox: { marginTop: ms(10), padding: ms(10), backgroundColor: 'white', elevation: 4, borderRadius: ms(10), marginVertical: ms(0) },
    recommendationText: { fontSize: fs.m, lineHeight: ms(25), textAlign: 'justify', fontWeight: 400 },

    summaryContainer: {
        backgroundColor: "#EFF6FF",
        padding: ms(14),
        borderRadius: ms(10),
        borderWidth: 1,
        borderColor: "#BFDBFE",
        marginBottom: ms(15)
    },
    summaryRow: { flexDirection: "row", justifyContent: "space-around" },
    summaryItem: { alignItems: "center" },
    summaryCount: { fontSize: fs.l, fontWeight: "bold" },
    summaryNote: {
        marginTop: ms(10),
        textAlign: "center",
        color: "#1E40AF",
        fontSize: ms(12),
    },

    noteText: { color: "#1E3A8A", fontSize: ms(12), lineHeight: ms(18) },
    bold: { fontWeight: "700" },
    brandRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    brandBox: { alignItems: 'left',width:'50%'},
    brandName: { fontSize: fs.xl, fontWeight: '500', color: Colors.primary, textAlign: 'center', },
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