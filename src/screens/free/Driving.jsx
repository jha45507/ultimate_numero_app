import React, { useState, useCallback } from "react";
import {
    View,
    Text,
    StyleSheet,
} from "react-native";
import { useSelector } from "react-redux";
import { ms, s, vs } from "react-native-size-matters";
import { selectNumeroInsights } from "../../store/numeroInsightsSlice";
import { selectUser } from "../../store/userSlice";
import { Button, Circle } from "../../common/input";
import Wrapper from "../Wrapper";
import { H2, Para, Spara, Sparac } from "../../common/TestTag";
import { RightResult, Warning } from "../../common/UsingChaldeanSystemDisclaimer";
import CommonBox from "../../common/commonBox";
import CommonCard from "../../common/commonCard";
import { Colors } from "../../common/color";
import VastuListCard from "../premium/vastu/Common/vastuListCard";
import StatusBox from "../../common/statusBox";

const Driving = ({ navigation, route }) => {
    const insights = useSelector(selectNumeroInsights);
    const user = useSelector(selectUser);
    const drivingLicenseAnalysis = insights?.drivingLicenseNumberAnalysis || null;
    const destinyNumber = insights?.destinyNumber;
    // const destinyNumber = user?.userDetails?.destinyNumber;

    if (!drivingLicenseAnalysis) {
        return (
            <Wrapper>
                <CommonBox heading="Driving License Number Not Available" containerStyle={{alignItems:'center'}}>
                    <Text style={styles.bigIcon}>📄</Text>
                    <Text style={styles.heading}>No Driving License Number Found</Text>
                    <Para style={{textAlign:'center'}} text="Your license number's vibration can tell whether you are likely to enjoy smooth rides, safe journeys, or if you may face delays, stress, or frequent driving-related issues." />
                </CommonBox>
                <Button text="Update Profile" onPress={() => navigation.navigate('Drawer', { screen: 'Tabs', params: { screen: 'ProfileScreen' } })} />
            </Wrapper>
        );
    }

    const {
        drivingLicenseNumber,
        totalSum,
        singleDigitSum,
        isDestinyCompatible,
        message,
    } = drivingLicenseAnalysis;

    return (

        <Wrapper>

            {/* Driving License Number Display */}
            <CommonBox heading="Your Driving License Number"  containerStyle={{ marginTop: ms(0),}}>
                <CommonCard backgroundColor={Colors.bgGray100}>
                    <H2 style={{textAlign:'center', color:Colors.labelColor,fontWeight:'700'}} text={drivingLicenseNumber ? drivingLicenseNumber.replace(/(\d{4})(\d{4})(\d{4})/g,"$1 $2 $3"): "Not Available"}/>
                </CommonCard>
            </CommonBox>

             {/* Numerological Analysis */}
             <CommonBox heading="Numerological Breakdown" >
               <View style={styles.row}>
                    <View style={styles.circleBox}>
                        <Sparac text="Total Sum" />
                        <Circle num={totalSum} title="Sum of all digits"/>
                    </View>
                    <View style={styles.circleBox}>
                        <Sparac text="Single Digit Sum" />
                        <Circle num={singleDigitSum} title="Reduced to single digit"  />
                    </View>
                </View>
            </CommonBox>

             {/* Compatibility Analysis */}
            <CommonBox heading="Compatibility with Your Numbers">
                <VastuListCard
                title={"Destiny Number Compatibility"}
                subtitle={`Your destiny number is ${destinyNumber}`}
                leftText={destinyNumber}
                showArrow={false}
              />
            </CommonBox>

            {/* Overall Compatibility */}
            <CommonBox heading="Overall Assessment">
                 <StatusBox
                    text={isDestinyCompatible ? '✓ Your Driving License Number is Compatible' : '✗ Your Driving License Number is Not Compatible'}
                    textColor={isDestinyCompatible ? Colors.textGreen700 : Colors.textRed700}
                    containerBorderColor={isDestinyCompatible ? Colors.borderGreen300 : Colors.borderRed300}
                    containerColor={isDestinyCompatible ? Colors.bgGreen100 : Colors.bgRed100}
                    showIcon={false}
                    textStyle={{fontSize:ms(12)}}
                    containerStyle={{ marginHorizontal:ms(0),padding:ms(0),paddingHorizontal:ms(5),paddingVertical:ms(5) }}
                 />
                {isDestinyCompatible ? (                        
                    <Warning showIcon={false} borderColor={Colors.bgGreen50} backgroundColor={Colors.bgGreen100} titleColor={Colors.textGreen700} textColor={Colors.textGreen700} title={`✓ Compatible Result\n`} text={message}/>
                ) : (
                    <Warning showIcon={false} borderColor={Colors.bgRed50} backgroundColor={Colors.bgRed100} titleColor={Colors.textRed700} textColor={Colors.textRed700} title={`⚠ Not Compatible Result\n`}text={message}/>
                )}
            </CommonBox>
        </Wrapper>
    );
}

export default Driving

const styles = StyleSheet.create({
    bigIcon: { fontSize: s(60), color: "#aaa", marginBottom: vs(10) },
    row: {
        flexDirection: "row",
        justifyContent: "space-evenly",
        marginVertical: vs(10),
    },
    circleBox: { alignItems: "center" },
    heading: {
        fontSize: ms(14),
        fontWeight: "600",
        color: "#333",
    },
});