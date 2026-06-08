import React from "react";
import {
    View,
    Text,
    StyleSheet,
} from "react-native";
import { useSelector } from "react-redux";
import { moderateScale, ms, s, vs } from "react-native-size-matters";
import { selectNumeroInsights } from "../../store/numeroInsightsSlice";
import { selectUser } from "../../store/userSlice";
import { Button, Circle } from "../../common/input";
import Wrapper from "../Wrapper";
import { H2, Para, Spara, Sparac } from "../../common/TestTag";
import { RightResult, Warning } from "../../common/UsingChaldeanSystemDisclaimer";
import CommonBox from "../../common/commonBox";
import { Colors } from "../../common/color";
import VastuListCard from "../premium/vastu/Common/vastuListCard";
import StatusBox from "../../common/statusBox";
import CommonCard from "../../common/commonCard";
import Icon from "../../common/icons";
import { fs } from "../../common/fontSize";

const Adhar = ({ navigation }) => {
    const insights = useSelector(selectNumeroInsights);
    const user = useSelector(selectUser);

    const adharAnalysis = insights?.adharNumberAnalysis || null;
    const destinyNumber = insights?.destinyNumber;
    // const destinyNumber = user?.userDetails?.destinyNumber;

    const {
        adhaarNumber,
        totalSum,
        singleDigitSum,
        isDestinyCompatible,
        message
    } = adharAnalysis || {};

    if (!adharAnalysis) {
        return (
            <Wrapper>
                 <CommonBox heading="Aadhaar Number Not Available" containerStyle={{alignItems:'center'}}>
                    <Text style={styles.bigIcon}>📄</Text>
                    <Text style={styles.heading}>No Aadhaar Number Found</Text>
                    <Para style={{textAlign:'center'}} text="To get your Aadhaar number analysis, please update your Aadhaar number in your profile settings." />
                </CommonBox>

                <Button
                    text="Update Profile"
                    onPress={() =>
                        navigation.navigate("Drawer", {
                            screen: "Tabs",
                            params: { screen: "ProfileScreen" },
                        })
                    }
                />
            </Wrapper>
        );
    }

    return (
        <Wrapper>
            {/* Aadhaar Number Display */}
            <CommonBox heading="Your Aadhaar  Number" containerStyle={{ marginTop: ms(0),}} >
                <CommonCard backgroundColor={Colors.bgGray100}>
                    <H2 style={{textAlign:'center', color:Colors.labelColor,fontWeight:'700'}} text={adhaarNumber ? adhaarNumber.replace(/(\d{4})(\d{4})(\d{4})/g,"$1 $2 $3"): "Not Available"}/>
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
                <Para style={{ marginVertical: moderateScale(0),fontWeight:'700',color: isDestinyCompatible ? Colors.textGreen700 : Colors.textRed700 }} text={isDestinyCompatible ? '✓ Compatible' : '✗ Not Compatible'} />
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
                    text={isDestinyCompatible ? '✓ Your Aadhaar Number is Compatible' : '✗ Your Aadhaar Number is Not Compatible'}
                    textColor={isDestinyCompatible ? Colors.textGreen700 : Colors.textRed700}
                    containerBorderColor={isDestinyCompatible ? Colors.borderGreen300 : Colors.borderRed300}
                    containerColor={isDestinyCompatible ? Colors.bgGreen100 : Colors.bgRed100}
                    showIcon={false}
                    textStyle={{fontSize:ms(12)}}
                    containerStyle={{ marginHorizontal:ms(10),padding:ms(10) }}
                 />
                {isDestinyCompatible ? (                        
                    <Warning showIcon={false} borderColor={Colors.bgGreen50} backgroundColor={Colors.bgGreen100} titleColor={Colors.textGreen700} textColor={Colors.textGreen700} title={`✓ Compatible Result\n`} text={message}/>
                ) : (
                    <>
                    <CommonBox heading={`⚠ Not Compatible Result`} titleColor={Colors.textRed700} borderColor={Colors.borderRed200} backgroundColor={Colors.bgRed50}>
                        <Para text={message} style={{marginVertical: moderateScale(0),color:Colors.textRed700}}/>
                        <CommonCard text={`Recommendation:`} textColor={Colors.textRed700} backgroundColor={Colors.bgRed100}>
                             {
                                ["If possible, limit its usage in personal identity documents, profiles, or travel where alternatives like Passport, Voter ID, or PAN are accepted.","When asked to provide identity proof, consider using documents that are numerologically more aligned."].map((ele) => (
                                    <View style={{ flexDirection: 'row',marginVertical: moderateScale(10),width:'90%',alignItems:'flex-start' }} key={ele}>
                                        <Icon color={Colors.textRed700} name="dot-single" size={ms(25)} type="Entypo" />
                                        <Para text={ele} style={{color: Colors.textRed700,marginVertical: moderateScale(0),lineHeight:18,}}/>
                                    </View>
                                ))
                            }

                        </CommonCard>
                        
                    </CommonBox>
                    </>
                )}
            </CommonBox>
        </Wrapper>
    );
}
const styles = StyleSheet.create({
    bigIcon: { fontSize: s(60), color: "#aaa", marginBottom: vs(10) },
    subText: { fontSize: ms(12), color: "#666", marginVertical: vs(6) },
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

export default Adhar;
