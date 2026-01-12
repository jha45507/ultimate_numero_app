import React from "react";
import { StyleSheet, Text, View } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { ms, moderateScale } from "react-native-size-matters";
import Wrapper from "../../../../Wrapper";
import { fs } from "../../../../../common/fontSize";
import { H2, Para } from "../../../../../common/TestTag";
import { Colors } from "../../../../../common/color";
import { Circle } from "../../../../../common/input";
import { formatDate } from "../../../../../utils/dateCalculationFunction";
import { Warning } from "../../../../../common/UsingChaldeanSystemDisclaimer";
import GradientInfoBox from "../../../../../common/gradientInfoBox";
import CommonBox from "../../../../../common/commonBox";
import AlternateDate from "../../../../../utils/AlternateDate";
import CommonCard from "../../../../../common/commonCard";
import StatusBox from "../../../../../common/statusBox";

const WithPartnerLaunchDateAnalysis = ({ route }) => {
    const { partners = [], luckyPartnersDate = [] } = route.params?.data || {};

    const launchDate = partners[0]?.launchDate || "";
    const singleDigitDay = partners[0]?.singleDigitDay || 0;

    const luckyPartners = partners.filter(p => p.isLucky === 1);
    const unluckyPartners = partners.filter(p => p.isLucky === 0);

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
                        Analysis of your business launch date {formatDate(launchDate)} with
                        your business partners.
                    </Text>
                </LinearGradient>
            </View> */}
             <GradientInfoBox
                highlightText={formatDate(launchDate)}
                text={`Analysis of your business launch date`}
                text2={`with your business partners.`}
             />
             <Warning showIcon={false} backgroundColor={Colors.bgBlue50} borderColor={Colors.borderBlue300} titleColor={Colors.textBlue800} textColor={Colors.textBlue600} title={"Launch Date:"} text={` ${formatDate(launchDate)} (Single Digit Day: ${singleDigitDay})`}/>
             
             {/* Partners Compatibility Analysis */}
            <CommonBox  heading={"Partners Compatibility with Launch Date"}>
                {partners.map((partner, index) => {
                    const isLucky = partner.isLucky === 1;        
                        return (
                        <>
                            <CommonBox key={index} borderColor={isLucky ? Colors.borderGreen200 : Colors.borderRed200}  backgroundColor={isLucky ? Colors.bgGreen50 : Colors.bgRed50} >
                                <CommonCard containerStyle={{marginTop: moderateScale(0),}}>
                                    <View style={styles.circleRow}>
                                        <Circle num={partner.psychicNumber} title="Psychic Number" />
                                        <Circle num={partner.destinyNumber} title="Destiny Number" />
                                    </View>
                                    <Para text={`DOB: ${formatDate(partner.dateOfBirth)}`}style={{textAlign:'center',fontWeight:500,marginTop: moderateScale(12),}} />
                                </CommonCard>
                                <StatusBox
                                    text={isLucky ? 'Compatible with Launch Date' : 'Not Compatible with Launch Date'}
                                    textColor={isLucky ? Colors.textGreen800 : Colors.textRed800}
                                    containerBorderColor={isLucky ? Colors.borderGreen300 : Colors.borderRed300}
                                    containerColor={isLucky ? Colors.bgGreen100 : Colors.bgRed100}
                                    showIcon={false}
                                    textStyle={{fontSize:fs.sm}}
                                    containerStyle={{ padding:ms(5),paddingHorizontal:ms(0), marginTop: ms(20),marginHorizontal:ms(20) }}
                                />
                          
                            {isLucky ? (                        
                                <Warning showIcon={false} borderColor={Colors.bgGreen50} backgroundColor={Colors.bgGreen100} titleColor={Colors.textGreen700} textColor={Colors.textGreen700} title='Excellent Alignment!' text={` This partner's numerological profile is highly compatible with the chosen launch date.This alignment supports smooth business operations, positive decision-making, and favorable outcomes for this partner's involvement.`}/>
                            ) : (
                                <Warning showIcon={false} borderColor={Colors.bgRed50} backgroundColor={Colors.bgRed100} titleColor={Colors.textRed700} textColor={Colors.textRed700} title='Needs Consideration:' text={` This partner's numerological profile doesn't align well with the chosen launch date.This may result in challenges, delays, or increased resistance for this partner's business activities.Consider alternative dates for better compatibility.`}/>
                            )}
                            </CommonBox>
                        </>
                                   
                        );
                    })}
            </CommonBox>
                   

              {/* Summary */}
             <CommonBox heading={"Launch Date Summary"}>
                      <CommonCard backgroundColor={Colors.bgBlue50} textStyle={{color:Colors.textBlue800,fontWeight:'600'}}  containerStyle={{alignItems:"center"}}>
                        {/* <H2 text={luckyPartners.length} style={styles.h2Text}/>
                        <Para text={`Compatible Partners`} style={styles.paraText}/>
                        
                        <H2 text={unluckyPartners.length} style={styles.h2Text}/>
                        <Para text={`Incompatible Partners`} style={styles.paraText}/>
                         */}
                        <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:"center",justifyContent:'center'}}>
                            <CommonCard backgroundColor={Colors.bgGreen100} containerStyle={{alignItems:'center',width:'48%', marginTop: moderateScale(0),}}>
                                <Para text={luckyPartners.length} style={{color:Colors.textGreen800,marginVertical: moderateScale(0),fontWeight:'700',}} />
                                <Para text={"Compatible Partners"} style={{color:Colors.textGreen700,marginVertical: moderateScale(0),fontSize:ms(10)}} />  
                            </CommonCard>
                            <CommonCard backgroundColor={Colors.bgRed50} containerStyle={{alignItems:'center',marginLeft:moderateScale(10),width:'48%', marginTop: moderateScale(0),}}>
                                <Para text={unluckyPartners.length} style={{color:Colors.textRed800,fontWeight:'700',fontSize:ms(12),lineHeight: 0, marginVertical: moderateScale(0),}}/>
                                <Para text={"Incompatible Partners"} style={{color:Colors.textRed700, marginVertical: moderateScale(0),fontSize:ms(10)}}  />      
                            </CommonCard>              
                        </View>
                        <Text style={[styles.summaryInfo,{color:Colors.textBlue600}]}>
                            <Text style={styles.bold}>Overall Compatibility:</Text>{" "}
                            {Math.round((luckyPartners.length / partners.length) * 100)}% of partners are compatible with this launch date.
                        </Text>
                </CommonCard>
             </CommonBox>

            {/* Alternative Lucky Dates */}
             <CommonBox backgroundColor={Colors.bgBlue50} borderColor={Colors.borderBlue300}>
              <AlternateDate title='Alternative Auspicious Launch Dates' luckyDates={luckyPartnersDate} />
            </CommonBox>

            {/* Note Section */}
            <Warning text={" Business launch date compatibility is calculated based on each partner’s numerological profile.\nWhile numerological alignment can enhance positive energy and partnership harmony, business success also depends on thorough planning, market research, financial preparation, and strong execution by all partners."} />

            {/* Launch Date Box */}
            {/* <View style={styles.launchDateBox}>
                <Text style={styles.launchDateText}>
                    <Text style={styles.bold}>Launch Date:</Text> {formatDate(launchDate)} (Single Digit Day:{" "}
                    {singleDigitDay})
                </Text>
            </View> */}

            {/* Partners Analysis */}
            {/* <H2 text="Partners Compatibility with Launch Date" style={styles.sectionTitle} />
            {partners.map((partner, index) => {
                const isLucky = partner.isLucky === 1;

                return (
                    <View
                        key={index}
                        style={[styles.partnerCard, isLucky ? styles.luckyCard : styles.unluckyCard]}
                    >
                        <View style={styles.partnerInfo}>
                            <Text style={styles.partnerName}>{partner.name}</Text>

                            <View style={styles.numberRow}>
                                <View style={styles.numberBlock}>
                                    <Circle num={partner.psychicNumber} />
                                    <Text style={styles.label}>Psychic Number</Text>
                                </View>
                                <View style={styles.numberBlock}>
                                    <Circle num={partner.destinyNumber} />
                                    <Text style={styles.label}>Destiny Number</Text>
                                </View>
                            </View>

                            <Text style={styles.dobText}>DOB: {formatDate(partner.dateOfBirth)}</Text>
                        </View>


                        <View style={styles.statusContainer}>
                            <View style={[styles.statusPill, isLucky ? styles.luckyPill : styles.unluckyPill]}>
                                <Text style={[styles.statusText, isLucky ? styles.textGreen : styles.textRed]}>
                                    {isLucky ? "Compatible" : "Not Compatible"} with Launch Date
                                </Text>
                            </View>
                        </View>

                        
                        <View
                            style={[
                                styles.recommendationBox,
                                isLucky ? styles.recommendationGreen : styles.recommendationRed,
                            ]}
                        >
                            <Text
                                style={[styles.recommendationText, isLucky ? styles.textGreen : styles.textRed]}
                            >
                                <Text style={styles.bold}>
                                    {isLucky ? "Excellent Alignment! " : "Needs Consideration: "}
                                </Text>
                                {isLucky
                                    ? "This partner’s numerological profile aligns well with the launch date — expect harmony and positive outcomes."
                                    : "This partner’s numerological profile doesn’t align with the chosen launch date. Consider alternative dates for better results."}
                            </Text>
                        </View>
                    </View>
                );
            })} */}

            {/* Summary */}
            {/* <H2 text="Launch Date Summary" style={styles.sectionTitle} />
            <View style={styles.summaryBox}>
                <View style={styles.summaryRow}>
                    <View style={styles.summaryItem}>
                        <Text style={styles.summaryNumber}>{luckyPartners.length}</Text>
                        <Text style={[styles.summaryLabel, styles.textGreen]}>Compatible Partners</Text>
                    </View>
                    <View style={styles.summaryItem}>
                        <Text style={styles.summaryNumber}>{unluckyPartners.length}</Text>
                        <Text style={[styles.summaryLabel, styles.textRed]}>Incompatible Partners</Text>
                    </View>
                </View>
                <Text style={[styles.summaryInfo, styles.textBlue]}>
                    <Text style={styles.bold}>Overall Compatibility:</Text>{" "}
                    {Math.round((luckyPartners.length / partners.length) * 100)}% partners are compatible.
                </Text>
            </View> */}

            {/* Alternative Lucky Dates */}
            {/* <AlternateDate
                luckyDates={luckyPartnersDate}
                title="Alternative Auspicious Launch Dates"
            /> */}

            
        </Wrapper>
    );
};

export default WithPartnerLaunchDateAnalysis;

/* ---------------- ALTERNATE DATE ---------------- */
// const AlternateDate = ({ title = "Alternative Lucky Dates", luckyDates = [] }) => {
//     const today = new Date();
//     const alternatives = [];

//     for (let i = 1; i <= 30; i++) {
//         const future = new Date(today);
//         future.setDate(today.getDate() + i);

//         const day = future.getDate();
//         const singleDigit = day > 9 ? day.toString().split("").reduce((a, b) => a + +b, 0) : day;

//         if (luckyDates.includes(singleDigit) && alternatives.length < 6) {
//             alternatives.push({
//                 date: future.toISOString().split("T")[0],
//                 day,
//                 singleDigit,
//             });
//         }
//     }

//     if (!alternatives.length) return null;

//     return (
//         <View style={styles.altContainer}>
//             <H2 text={title} />
//             <View style={styles.grid}>
//                 {alternatives.map((alt, i) => (
//                     <View key={i} style={styles.altCard}>
//                         <Text style={styles.dateText}>{formatDate(alt.date)}</Text>
//                         <Text style={styles.subText}>
//                             Day: {alt.day} → Single Digit: {alt.singleDigit}
//                         </Text>
//                         <View style={styles.tag}>
//                             <Text style={styles.tagText}>Excellent</Text>
//                         </View>
//                     </View>
//                 ))}
//             </View>

//             <View style={styles.infoBox}>
//                 <Text style={styles.infoTitle}>
//                     <Text style={styles.bold}>Why these dates are lucky:</Text>
//                 </Text>
//                 <Text style={styles.infoText}>
//                     These dates have single digits ({luckyDates.join(", ")}) matching your lucky
//                     numbers — supporting positive alignment and success.
//                 </Text>
//             </View>
//         </View>
//     );
// };

/* ---------------- STYLES ---------------- */
const styles = StyleSheet.create({
    bold: { fontWeight: "bold" },
    headerCard: {
        backgroundColor: "#fff",
        borderRadius: ms(5),
        elevation: 4,
        marginBottom: ms(15),
    },
    gradient: {
        borderRadius: ms(5),
        paddingVertical: ms(15),
        paddingHorizontal: ms(15),
    },
    headerText: {
        color: "#fff",
        fontSize: fs.m,
        textAlign: "justify",
        lineHeight: ms(22),
        fontWeight: "500",
    },
    launchDateBox: {
        backgroundColor: "#EFF6FF",
        borderColor: "#BFDBFE",
        borderWidth: 1,
        borderRadius: 8,
        padding: ms(10),
        marginVertical: ms(10),
    },
    launchDateText: {
        color: "#1E3A8A",
        fontSize: fs.m,
        textAlign: "center",
    },
    sectionTitle: { marginBottom: ms(15) },
    partnerCard: {
        borderRadius: 10,
        padding: ms(10),
        marginBottom: ms(15),
    },
    luckyCard: { backgroundColor: "#ECFDF5", borderColor: "#A7F3D0", borderWidth: 1 },
    unluckyCard: { backgroundColor: "#FEF2F2", borderColor: "#FECACA", borderWidth: 1 },
    partnerInfo: {
        backgroundColor: "#fff",
        borderRadius: 8,
        padding: ms(10),
        borderWidth: 1,
        borderColor: "#E5E7EB",
    },
    partnerName: {
        fontSize: moderateScale(15),
        fontWeight: "bold",
        color: "#111827",
        marginBottom: ms(8),
        textAlign: "center",
    },
    numberRow: { flexDirection: "row", justifyContent: "space-around", marginBottom: ms(10) },
    numberBlock: { alignItems: "center" },
    label: { fontSize: fs.sm, color: "#6B7280", marginTop: ms(4) },
    dobText: { fontSize: fs.sm, color: "#6B7280", textAlign: "center" },
    statusContainer: { alignItems: "center", marginTop: ms(8) },
    statusPill: { borderRadius: 30, paddingVertical: ms(6), paddingHorizontal: ms(15), borderWidth: 1 },
    luckyPill: { backgroundColor: "#D1FAE5", borderColor: "#A7F3D0" },
    unluckyPill: { backgroundColor: "#FEE2E2", borderColor: "#FECACA" },
    statusText: { fontWeight: "600", fontSize: fs.m },
    textGreen: { color: "#065F46" },
    textRed: { color: "#991B1B" },
    textBlue: { color: "#1E40AF" },
    recommendationBox: { borderWidth: 1, borderRadius: 8, padding: ms(10), marginTop: ms(8) },
    recommendationGreen: { backgroundColor: "#D1FAE5", borderColor: "#A7F3D0" },
    recommendationRed: { backgroundColor: "#FEE2E2", borderColor: "#FECACA" },
    recommendationText: { fontSize: fs.m, lineHeight: ms(22), textAlign: "justify" },
    summaryBox: {
        backgroundColor: "#EFF6FF",
        borderWidth: 1,
        borderColor: "#BFDBFE",
        borderRadius: 8,
        padding: ms(10),
    },
    summaryRow: { flexDirection: "row", justifyContent: "space-around", marginBottom: ms(10) },
    summaryItem: { alignItems: "center" },
    summaryNumber: { fontSize: moderateScale(20), fontWeight: "bold" },
    summaryLabel: { fontSize: fs.sm },
    summaryInfo: { textAlign: "justify", fontSize: ms(14),paddingTop:ms(10) },
    altContainer: { marginTop: ms(10) },
    grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", marginBottom: ms(10) },
    altCard: {
        width: "48%",
        backgroundColor: "#DBEAFE",
        borderColor: "#BFDBFE",
        borderWidth: 1,
        borderRadius: ms(10),
        padding: ms(10),
        marginBottom: ms(10),
        alignItems: "center",
    },
    dateText: { fontSize: moderateScale(14), fontWeight: "bold", color: "#1E40AF", marginBottom: ms(5) },
    subText: { fontSize: moderateScale(12), color: "#1E3A8A", marginBottom: ms(5), textAlign: "center" },
    tag: { backgroundColor: "#BFDBFE", borderRadius: ms(20), paddingVertical: ms(3), paddingHorizontal: ms(10) },
    tagText: { fontSize: moderateScale(12), color: "#1E3A8A", fontWeight: "600" },
    infoBox: { backgroundColor: "#DBEAFE", borderRadius: ms(10), padding: ms(10) },
    infoTitle: { fontSize: fs.m, color: "#1E3A8A", marginBottom: ms(4) },
    infoText: { fontSize: fs.m, color: "#1E3A8A", lineHeight: ms(22), textAlign: "justify" },
     paraText: {
       textAlign:'center',marginVertical: moderateScale(0),color:Colors.textBlue600,fontWeight:'600',marginTop:ms(5)
    },
    h2Text:{
        color:Colors.textBlue800,fontWeight:'700',textAlign:"center",fontSize:ms(16),marginTop:ms(20)
    },
     circleRow: {
                    flexDirection: 'row',
                    justifyContent: 'space-around',
                    alignItems: 'center',
                    marginTop: moderateScale(0),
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