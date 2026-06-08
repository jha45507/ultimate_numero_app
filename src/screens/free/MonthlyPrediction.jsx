import React, { useState } from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { selectNumeroInsights } from '../../store/numeroInsightsSlice';
import { moderateScale, ms, scale, verticalScale } from 'react-native-size-matters'
import { Colors } from '../../common/color'
import { H2, Para, ParaHighlight } from '../../common/TestTag'
import { useSelector } from 'react-redux'
import Wrapper from '../Wrapper';
import { Button, Circle, Scircle } from '../../common/input';
import CommonBox from '../../common/commonBox';
import Icon from '../../common/icons';

const MonthlyPrediction = ({navigation}) => {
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

    const personalMonthNumber = monthPrediction.number || 0;
    const isMonthUnlucky = !monthPrediction.isLuckyMonth || false;
    const universalMonth = monthPrediction?.universalMonth|| new Date().getMonth() + 1; // Months are 0-indexed in JS
    const universalMonthSum = monthPrediction.universalMonthSum || 0;
    const universalMonthAntiWithPsychic = monthPrediction.universalMonthAntiWithPsychic || false;
    const personalMonthAntiWithPsychic = monthPrediction.personalMonthAntiWithPsychic || false;
    const psychicNumber = insights?.psychicNumber || 0;

    const title = isMonthUnlucky ? monthPrediction?.negativeTitle : monthPrediction?.positiveTitle;
    const shortDesc = isMonthUnlucky
        ? `Your personal month number for ${currentMonth} comes to ${personalMonthNumber}, which does not vibrate well with your Psychic Number ${psychicNumber}. So, this month may bring some challenges or delays.`
        : `Your personal month number for ${currentMonth} comes to ${personalMonthNumber}, which vibrates nicely with your Psychic Number ${psychicNumber}. So, overall, this month will be lucky for you.`;

    const getVibrationText = (isAnti) => (isAnti ? 'does not vibrate well' : 'vibrate nicely');

    const [activeIndex, setActiveIndex] = useState(null);

    const toggleSection = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    const sections = [
        {
            title: "Personal & Relationships",
            value: isMonthUnlucky
            ? monthPrediction.relationship?.negative
            : monthPrediction.relationship?.positive,
        },
        {
            title: "Career & Work",
            value: isMonthUnlucky
            ? monthPrediction.career?.negative
            : monthPrediction.career?.positive,
        },
        {
            title: "Finance",
            value: isMonthUnlucky
            ? monthPrediction.finance?.negative
            : monthPrediction.finance?.positive,
        },
        {
            title: "Health & Wellbeing",
            value: isMonthUnlucky
            ? monthPrediction.health?.negative
            : monthPrediction.health?.positive,
        },
        ];

    //     "personalDescFriendly": "Your personal month number for {{currentMonth}} comes to {{personalMonthNumber}}, which vibrate nicely with your Psychic Number {{psychicNumber}}.",
    // "personalDescAnti": "Your personal month number for {{currentMonth}} comes to {{personalMonthNumber}}, which does not vibrate nicely with your Psychic Number {{psychicNumber}}.",

    return (
        <Wrapper>
            <H2 text={currentMonth} style={{color:Colors.labelColor,textAlign:'right'}}/>
            <CommonBox heading="Your Personal Month Number" >
                <Circle num={personalMonthNumber} style={styles.circleBox}/>
                <ParaHighlight style={{marginVertical: moderateScale(0),}} textBefore={`The Universal Month for ${currentMonth} come to ${universalMonthSum} (${universalMonth.toString().split('').join('+').replace(/\+$/, '')}=${universalMonthSum}), which ${getVibrationText(universalMonthAntiWithPsychic)} with your Psychic number `} highlight1={psychicNumber + "."}/>
                <ParaHighlight 
                    textBefore={personalMonthAntiWithPsychic ? `Your personal month number for ${currentMonth} comes to ${personalMonthNumber}, which does not vibrate well with your Psychic Number ` : `Your personal month number for ${currentMonth} comes to ${personalMonthNumber}, which vibrates nicely with your Psychic Number `}  
                    highlight1={psychicNumber}
                    textAfter={personalMonthAntiWithPsychic ? `. So, overall this month may bring some challenges or delays.` : `. So, overall, this month will be lucky for you.`}
                />
                {/* <Para text={shortDesc}/> */}
                <ParaHighlight style={{marginVertical: moderateScale(0),}} textBefore={title}/>
            </CommonBox>
            {sections.map((item, index) => {
                const showAns = activeIndex === index;

                return (
                    <CommonBox key={index}>
                        <TouchableOpacity activeOpacity={0.8} onPress={() => toggleSection(index)} style={styles.row}>
                            <View style={{ flex: 1 }}>
                                <H2 text={item.title} style={styles.title} />
                            </View>
                            <Icon name={showAns ? 'chevron-up' : 'chevron-down'} size={24} color={Colors.gray} type={"Feather"} />
                        </TouchableOpacity>
                        {showAns && (
                            <View style={styles.content}>
                                <Para text={item.value || "No prediction available"}/>
                            </View>
                        )}
                    </CommonBox>
                );
                })}
            <CommonBox backgroundColor='#faf5ff' borderColor="#c084fc">
                <Para style={{textAlign:"center",fontSize: scale(13),marginVertical: moderateScale(0),}} text={`Want to see your complete future roadmap?`}/>
                <Para style={{textAlign:"center",marginVertical: moderateScale(10),}}  text={`Get a detailed 15-year prediction report covering every key area of your life.`}/>
                <Button containerStyle={{marginTop: ms(10),}} text="Get 15-Year Prediction Report" onPress={() => navigation.navigate('Drawer', { screen: 'Tabs', params: { screen: 'NumerologyReports' } })}/>
            </CommonBox>    
            {/* 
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
            </CommonBox> */}
        </Wrapper>
    )
}

export default MonthlyPrediction
const styles =StyleSheet.create({
       circleBox: { alignItems: "center" },
       row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between', // ⭐ IMPORTANT
},
})