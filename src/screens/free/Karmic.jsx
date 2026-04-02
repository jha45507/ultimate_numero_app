import React, { useCallback, useState } from "react";
import {
    View,
    Text,
    StyleSheet,
} from "react-native";
import { useSelector } from "react-redux";
import { selectNumeroInsights } from "../../store/numeroInsightsSlice";
import { moderateScale, ms, s, vs } from "react-native-size-matters";
import Wrapper from "../Wrapper";
import { H2, Para, Sparac } from "../../common/TestTag";
import { Circle } from "../../common/input";
import { Disclaimer, Info, Nodisclaimer, Warning } from "../../common/UsingChaldeanSystemDisclaimer";
import Icon from "../../common/icons";
import CommonBox from "../../common/commonBox";
import { Colors } from "../../common/color";

const Karmic = () => {
    const insights = useSelector(selectNumeroInsights);
    const karmicDebtData = insights?.karmicDebtData || [];

    const [refreshing, setRefreshing] = useState(false);

    const getKarmicDebtNumbers = () => {
        const numbers = { psychic: null, destiny: null };

        karmicDebtData.forEach((debt) => {
            if (debt.psychicNumber) numbers.psychic = debt.psychicNumber;
            if (debt.destinyNumber) numbers.destiny = debt.destinyNumber;
        });

        return numbers;
    };

    const karmicNumbers = getKarmicDebtNumbers();
    const hasKarmicDebt = karmicNumbers.psychic || karmicNumbers.destiny;

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        // 🔄 You can refetch Redux data or call API here
        setTimeout(() => setRefreshing(false), 1200);
    }, []);

    return (
        <Wrapper onRefresh={onRefresh} refreshing={refreshing}>

             {/* Introduction */}
            <CommonBox containerStyle={{ marginTop: ms(0),paddingVertical:ms(0)}}>
                <Para  text={`Karmic Debt Numbers (19, 16, 14, 13) indicate unfinished lessons from previous births. They reveal the areas where you’re here to correct past mistakes through humility, discipline, and positive action.`} />
            </CommonBox>

            {/* Karmic Debt Numbers Display */}
             <CommonBox heading="Your Karmic Debt Numbers">
                {hasKarmicDebt ? (
                  <>  
                    <View style={styles.row}>
                        {karmicNumbers.psychic && (
                            <View style={styles.circleBox}>
                                <Circle num={karmicNumbers.psychic} title={"Psychic Number"}/>
                            </View>
                        )}
                        {karmicNumbers.destiny && (
                            <View style={styles.circleBox}>
                                <Circle num={karmicNumbers.destiny} title={"Destiny Number"} />
                            </View>
                        )}
                        </View>
                        <Warning backgroundColor={Colors.bgOrange50}  borderColor={Colors.borderOrange300} textColor={Colors.textOrange500} titleColor={Colors.textOrange600} showIcon={false} title="⚠ Karmic Debt Present:" text={` You have karmic lessons to address from past lives through these numbers.`}/>
                    </>
                ):( 
                   <>
                    <Icon type="FontAwesome" name="check" size={ms(30)} color={Colors.textGreen700} style={{textAlign:'center'}} />
                    <H2 text={`No Direct Karmic debt`} style={{color:Colors.labelColor,textAlign:'center',paddingTop:ms(10)}}/>
                    <Warning backgroundColor={Colors.bgGreen50}  borderColor={Colors.borderGreen300} textColor={Colors.textGreen700} titleColor={Colors.textGreen800} showIcon={false} title="✓ Clear Path:" text={` You do not carry direct karmic debt numbers, suggesting fewer past-life burdens to resolve.`}/>
                   </>
                )}           
            </CommonBox>

            {/* Karmic Debt Analysis */}
            {karmicDebtData.map((debt, index) => (    
                <View key={index}>
                    {/* Description */}
                    <CommonBox heading={`Karmic Insight ${karmicDebtData.length > 1 ? `${index + 1}` : ''}`} >
                        <Para style={{marginVertical:moderateScale(0)}} text={debt.description} />
                    </CommonBox>

                    {/* Challenges */}
                    {debt.challenges && debt.challenges.length > 0 && (
                        <CommonBox heading={'Life Challenges & Lessons'}>
                            {debt.challenges.map((challenge, challengeIndex) => (
                                <View
                                    key={challengeIndex}
                                    style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    paddingHorizontal: 10,
                                    }}
                                >
                                    <Icon
                                    type="AntDesign"
                                    name="warning"
                                    size={20}
                                    color={Colors.textOrange500}
                                    style={{ marginRight: 10 }}
                                    />
                                    <Para text={challenge} />
                                </View>
                            ))}
                        </CommonBox>
                    )}

                    {/* Remedies */}
                    {debt.remedies && debt.remedies.length > 0 && (
                        <CommonBox heading={'Remedies & Solutions'}>
                            {debt.remedies.map((remedy, remedyIndex) => (
                                <View
                                    key={remedyIndex}
                                    style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    //justifyContent:'center',
                                    paddingHorizontal: 0,
                                    width:'90%'
                                    }}
                                >
                                    <Icon
                                    type="Entypo"
                                    name="check"
                                    size={20}
                                    color={Colors.textGreen600}
                                    style={{ marginRight: 10 }}
                                    />
                                    <Para text={remedy} />
                                </View>
                            ))}
                        </CommonBox>
                    )}
                </View>
            ))}

            {/* Overall Guidance */}
            <CommonBox heading="Moving Forward">
               <Warning containerStyle={{marginTop: moderateScale(0),}} showIcon={true} iconColor={Colors.textBlue600} borderColor={Colors.borderBlue300} backgroundColor={Colors.bgBlue50} titleColor={Colors.textBlue800} textColor={Colors.textBlue600} title={`Karmic Wisdom\n`} text={hasKarmicDebt ? `Remember that karmic debts are opportunities for growth and spiritual evolution. By consciously working on these lessons, you can transform challenges into wisdom and create positive karma for future lives.` : `Even without direct karmic debt, remain mindful of your actions and choices. Continue to live with integrity, compassion, and awareness to maintain your clear karmic path and avoid creating new debts.`}/>
            </CommonBox>    
        </Wrapper>
    );
};

export default Karmic;

const styles = StyleSheet.create({
    row: {
        flexDirection: "row",
        justifyContent: "space-evenly",
        marginVertical: vs(10),
    },
    circleBox: { alignItems: "center" },
});
