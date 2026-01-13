import React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { selectNumeroInsights } from '../../store/numeroInsightsSlice';
import { moderateScale, scale, verticalScale } from 'react-native-size-matters'
import { Colors } from '../../common/color'
import { H2, Para, ParaHighlight } from '../../common/TestTag'
import { useSelector } from 'react-redux'
import Wrapper from '../Wrapper';
import { Circle, Scircle } from '../../common/input';
import CommonBox from '../../common/commonBox';

const MonthlyPrediction = () => {
    // const date = new Date().toString()?.split(' ')
    // let formate = date[1] + " " + date[3]

    const insights = useSelector(selectNumeroInsights);

    const currentMonth = new Date().toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
    });

    const monthPrediction = insights?.monthlyPredictions || {
        number: 0,
        personal: { positive: '', negative: '' },
        career: { positive: '', negative: '' },
        finance: { positive: '', negative: '' },
        health: { positive: '', negative: '' },
    };

    // const personalMonthNumber = monthPrediction.number || 0;
    // const antiWithPsychic = monthPrediction.antiWithPsychic || false;

    // const universalMonth = monthPrediction?.universalMonth || new Date().getMonth() + 1;
    // const universalMonthSum = universalMonth.toString().split('').reduce((sum, digit) => sum + parseInt(digit), 0);
    // const universalMonthAntiWithPsychic = monthPrediction.universalMonthAntiWithPsychic || false;

    // const luckyDates = insights?.luckyDates || [];

    // const title = antiWithPsychic ? monthPrediction?.negativeTitle : monthPrediction?.positiveTitle;

    const personalMonthNumber = monthPrediction.number || 0;
    const isMonthUnlucky = !monthPrediction.isLuckyMonth || false;
    const universalMonth = monthPrediction?.universalMonth|| new Date().getMonth() + 1; // Months are 0-indexed in JS
    const universalMonthSum = monthPrediction.universalMonthSum || 0;
    const universalMonthAntiWithPsychic = monthPrediction.universalMonthAntiWithPsychic || false;
    const psychicNumber = insights?.psychicNumber || 0;

    const title = isMonthUnlucky ? monthPrediction?.negativeTitle : monthPrediction?.positiveTitle;
    const shortDesc = isMonthUnlucky
        ? `Your personal month number for ${currentMonth} comes to ${personalMonthNumber}, which does not vibrate well with your Psychic Number ${psychicNumber}. So, this month may bring some challenges or delays.`
        : `Your personal month number for ${currentMonth} comes to ${personalMonthNumber}, which vibrates nicely with your Psychic Number ${psychicNumber}. So, overall, this month will be lucky for you.`;
    // const shortDescText = antiWithPsychic
    //     ? `Your personal month number for ${currentMonth} comes to ${personalMonthNumber}, which does not vibrate well with your Psychic Number. So, this month may bring some challenges or delays.`
    //     : `Your personal month number for ${currentMonth} comes to ${personalMonthNumber}, which vibrates nicely with your Psychic Number. So, overall, this month will be lucky for you.`;

    const getVibrationText = (isAnti) => (isAnti ? 'unfavorably' : 'favorably');

    return (
        <Wrapper>
            <H2 text={currentMonth} style={{color:Colors.labelColor,textAlign:'right'}}/>
            <CommonBox heading="Your Personal Month Number" >
                <Circle num={personalMonthNumber} style={styles.circleBox}/>
                <ParaHighlight style={{marginVertical: moderateScale(0),}} textBefore={`Universal Month for ${currentMonth} come to ${universalMonthSum} (${universalMonth.toString().split('').join('+').replace(/\+$/, '')}=${universalMonthSum}), which vibrates ${getVibrationText(universalMonthAntiWithPsychic)} with your Psychic number `} highlight1={psychicNumber}/>
                <ParaHighlight 
                    textBefore={isMonthUnlucky ? `Your personal month number for ${currentMonth} comes to ${personalMonthNumber}, which does not vibrate well with your Psychic Number ` : `Your personal month number for ${currentMonth} comes to ${personalMonthNumber}, which vibrates nicely with your Psychic Number `}  
                    highlight1={psychicNumber}
                    textAfter={isMonthUnlucky ? `. So, this month may bring some challenges or delays.` : `. So, overall, this month will be lucky for you.`}
                />
                {/* <Para text={shortDesc}/> */}
                <Para text={title}/>
            </CommonBox>

            <CommonBox heading="Personal & Relationships" >
               <Para style={{marginVertical: moderateScale(0),}} text={isMonthUnlucky ? monthPrediction.relationship?.negative || "No prediction available" : monthPrediction.relationship?.positive || "No prediction available"}/>
            </CommonBox>

            <CommonBox heading="Career & Work" >
               <Para style={{marginVertical: moderateScale(0),}} text={isMonthUnlucky ? monthPrediction.career?.negative || "No prediction available" : monthPrediction.career?.positive || "No prediction available"}/>
            </CommonBox>

            <CommonBox heading="Finance" >
               <Para style={{marginVertical: moderateScale(0),}} text={isMonthUnlucky ? monthPrediction.finance?.negative || "No prediction available" : monthPrediction.finance?.positive || "No prediction available"}/>
            </CommonBox>

            <CommonBox heading="Health & Wellbeing" >
               <Para style={{marginVertical: moderateScale(0),}} text={isMonthUnlucky ? monthPrediction.health?.negative || "No prediction available" : monthPrediction.health?.positive || "No prediction available"}/>
            </CommonBox>


            {/* <View> */}
                {/* <Text style={{ fontSize: scale(16), textAlign: 'center', marginBottom: verticalScale(20), fontWeight: 500, color: Colors.secondary }}>
                    {formate}
                </Text>
                <View style={{ elevation: 2, backgroundColor: 'white', padding: moderateScale(15), borderRadius: moderateScale(10) }}>
                    <H2 text="Your Personal Month Number" style={{ textAlign: 'center' }} />
                    <Circle num={personalMonthNumber} />
                    <Para text={`Universal Month for ${currentMonth} come to ${universalMonthSum} (${universalMonth.toString().split('').join('+').replace(/\+$/, '')}=${universalMonthSum}), which vibrates ${getVibrationText(universalMonthAntiWithPsychic)} with your Psychic number.`} />
                    <Para text={shortDescText} />
                    <Para text={title} />
                </View> */}

                {/* <View style={{ marginTop: moderateScale(20) }}>
                    <View style={{ elevation: 2, backgroundColor: 'white', padding: moderateScale(15), borderRadius: moderateScale(10) }}>
                        <H2 text="Lucky Dates" />
                        <Para text="These dates are specially aligned for this month." />
                        <View style={{ flexWrap: 'wrap', flexDirection: 'row' }}>
                            {luckyDates?.map((num, index) => (
                                <Scircle num={num} key={index} style={{ marginRight: moderateScale(10) }} />
                            )) || <Para text="No lucky numbers available" />}
                        </View>
                        <Para text="Mark these dates in your calendar for important activities and decisions." />
                    </View>
                </View> */}

                {/* <View style={{ marginTop: moderateScale(20) }}>
                    <View style={{ elevation: 2, backgroundColor: 'white', padding: moderateScale(15), borderRadius: moderateScale(10) }}>
                        <H2 text="Personal & Relationships" />
                        <Para text={antiWithPsychic ? monthPrediction.relationship?.negative || "No prediction available" : monthPrediction.relationship?.positive || "No prediction available"} />
                    </View>
                </View>

                <View style={{ marginTop: moderateScale(20) }}>
                    <View style={{ elevation: 2, backgroundColor: 'white', padding: moderateScale(15), borderRadius: moderateScale(10) }}>
                        <H2 text="Career & Work" />
                        <Para text={antiWithPsychic ? monthPrediction.career?.negative || "No prediction available" : monthPrediction.career?.positive || "No prediction available"} />
                    </View>
                </View>

                <View style={{ marginTop: moderateScale(20) }}>
                    <View style={{ elevation: 2, backgroundColor: 'white', padding: moderateScale(15), borderRadius: moderateScale(10) }}>
                        <H2 text="Finance" />
                        <Para text={antiWithPsychic ? monthPrediction.finance?.negative || "No prediction available" : monthPrediction.finance?.positive || "No prediction available"} />
                    </View>
                </View>

                <View style={{ marginTop: moderateScale(20) }}>
                    <View style={{ elevation: 2, backgroundColor: 'white', padding: moderateScale(15), borderRadius: moderateScale(10) }}>
                        <H2 text="Health & Wellbeing" />
                        <Para text={antiWithPsychic ? monthPrediction.health?.negative || "No prediction available" : monthPrediction.health?.positive || "No prediction available"} />
                    </View>
                </View> */}
            {/* </View> */}
        </Wrapper>
    )
}

export default MonthlyPrediction
const styles =StyleSheet.create({
       circleBox: { alignItems: "center" },
})