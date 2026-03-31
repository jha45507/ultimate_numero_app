import React from "react";
import { StyleSheet, Text, View } from "react-native";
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
             <GradientInfoBox highlightText={formatDate(launchDate)} text={`Analysis of your business launch date`} text2={`with your business partners.`} />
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
                        <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:"center",justifyContent:'center'}}>
                            <CommonCard backgroundColor={Colors.bgGreen100} containerStyle={{alignItems:'center',width:'49%', marginTop: moderateScale(0),}}>
                                <Para text={luckyPartners.length} style={{color:Colors.textGreen800,marginVertical: moderateScale(0),fontWeight:'700',textAlign:"center"}} />
                                <Para text={"Compatible Partners"} style={{color:Colors.textGreen700,marginVertical: moderateScale(0),fontSize:ms(10),textAlign:"center"}} />  
                            </CommonCard>
                            <CommonCard backgroundColor={Colors.bgRed50} containerStyle={{alignItems:'center',marginLeft:moderateScale(10),width:'49%', marginTop: moderateScale(0),}}>
                                <Para text={unluckyPartners.length} style={{color:Colors.textRed800,fontWeight:'700',fontSize:ms(12),marginVertical: moderateScale(0),}}/>
                                <Para text={"Incompatible Partners"} style={{color:Colors.textRed700, marginVertical: moderateScale(0),fontSize:ms(10),textAlign:"center"}}  />      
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
        </Wrapper>
    );
};

export default WithPartnerLaunchDateAnalysis;
const styles = StyleSheet.create({
    bold: { fontWeight: "bold" },
    circleRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        marginTop: moderateScale(0),
    },
    summaryInfo: { textAlign: "justify", fontSize: ms(12),paddingTop:ms(10) },
});