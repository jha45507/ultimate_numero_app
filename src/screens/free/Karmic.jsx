import React, { useCallback, useState } from "react";
import {
    View,
    Text,
} from "react-native";
import { useSelector } from "react-redux";
import { selectNumeroInsights } from "../../store/numeroInsightsSlice";
import { ms } from "react-native-size-matters";
import Wrapper from "../Wrapper";
import { H2, Para } from "../../common/TestTag";
import { Circle } from "../../common/input";
import { Disclaimer, Info, Nodisclaimer } from "../../common/UsingChaldeanSystemDisclaimer";
import Icon from "../../common/icons";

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
            <View style={{ elevation: 2, backgroundColor: 'white', padding: ms(15), borderRadius: ms(10) }}>
                <Para text="Karmic Debt Numbers (19, 16, 14, 13) indicate unfinished lessons from previous births. They reveal the areas where you’re here to correct past mistakes through humility, discipline, and positiveaction." />
                {hasKarmicDebt ? (
                    <>
                        <H2 text="Your Karmic Number" style={{ textAlign: 'center' }} />
                        <Circle num={hasKarmicDebt} />
                        <Disclaimer />
                    </>
                ) : (
                    <>
                        <Icon color="green" name="done" size={ms(35)} style={{ textAlign: 'center' }} type="MaterialIcons" />
                        <H2 text="No Direct Karmic Dept" style={{ textAlign: 'center' }} />
                        <Nodisclaimer />
                    </>
                )}
            </View>

            {karmicDebtData.map((debt, index) => (
                <View key={index}>
                    <View style={{ elevation: 2, backgroundColor: 'white', padding: ms(15), borderRadius: ms(10), marginTop: ms(20) }}>
                        <H2 text={`Karmic Insight ${karmicDebtData.length > 1 ? `${index + 1}` : ""}`} />
                        <Para text={debt.description} />
                    </View>

                    {debt.challenges?.length > 0 && (
                        <View style={{ elevation: 2, backgroundColor: 'white', padding: ms(15), borderRadius: ms(10), marginTop: ms(20) }}>
                            <H2 text="Life Challenges & Lessons" />
                            {debt.challenges.map((challenge, idx) => (
                                <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
                                    <Icon color='red' name="dot-fill" size={15} type="Octicons" />
                                    {/* <Text style={{ fontWeight: '900', height: ms(7), width: ms(7), backgroundColor: 'red', borderRadius: ms(10) }}>.</Text> */}
                                    {/* <Text style={{ color: "red", fontWeight: '900', fontSize: 20 }}>⚠</Text> */}
                                    <View style={{ flex: 1, marginLeft: ms(10) }}>
                                        <Para text={challenge} />
                                    </View>
                                </View>
                            ))}
                        </View>
                    )}

                    {debt.remedies?.length > 0 && (
                        <View style={{ elevation: 2, backgroundColor: 'white', padding: ms(15), borderRadius: ms(10), marginTop: ms(20) }}>
                            <H2 text="Remedies & Solutions" />
                            {debt.remedies.map((remedy, idx) => (
                                <View style={{ flexDirection: 'row', alignItems: 'baseline', marginBottom: ms(5), flexWrap: 'wrap' }}>
                                    <Text style={{ color: "green", fontWeight: '900', fontSize: 20 }}>✓</Text>
                                    <View style={{ flex: 1, marginLeft: ms(10) }}>
                                        <Para text={remedy} />
                                    </View>
                                </View>
                            ))}
                        </View>
                    )}
                </View>
            ))}

            <View style={{ elevation: 2, backgroundColor: 'white', padding: ms(15), borderRadius: ms(10), marginTop: ms(20) }}>
                <H2 text="Moving Forward" />
                <Info
                    text={
                        hasKarmicDebt ?
                            "Remember that karmic debts are opportunities for growth and spiritual evolution. By consciously working on these lessons, you can transform challenges into wisdom and create positive karma for future lives."
                            :
                            "Even without direct karmic debt, remain mindful of your actions and choices. Continue to live with integrity, compassion, and awareness to maintain your clear karmic path and avoid creating new debts."
                    }
                />
            </View>
        </Wrapper>
    );
};

export default Karmic;
