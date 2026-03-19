import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
} from 'react-native';
import { scale, verticalScale, moderateScale, ms } from 'react-native-size-matters';
import Wrapper from '../../../Wrapper';
import { H2, Para } from '../../../../common/TestTag';
import { Circle } from '../../../../common/input';
import { formatDate } from '../../../../utils/dateCalculationFunction';
import { fs } from '../../../../common/fontSize';
import { Warning } from '../../../../common/UsingChaldeanSystemDisclaimer';
import { Colors } from '../../../../common/color';
import LinearGradient from 'react-native-linear-gradient';
import GradientInfoBox from '../../../../common/gradientInfoBox';
import CommonBox from '../../../../common/commonBox';
import CommonCard from '../../../../common/commonCard';
import AlternateDate from '../../../../utils/AlternateDate';

const Result = ({ route }) => {
    const {
        commonLuckyNumbers = [],
        dateOfMarriage = '',
        day = 0,
        singleDigitDay = 0,
        isLuckyDay = false,
        groom = {},
        bride = {},
    } = route.params.data || {};

    // Groom data
    const {
        psychicNumber: groomPsychicNumber = 0,
        destinyNumber: groomDestinyNumber = 0,
        luckyNumbers: groomLuckyNumbers = [],
    } = groom;

    // Bride data
    const {
        psychicNumber: bridePsychicNumber = 0,
        destinyNumber: brideDestinyNumber = 0,
        luckyNumbers: brideLuckyNumbers = [],
    } = bride;

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    return (
        <Wrapper>
            {/* Header */}
            <GradientInfoBox
              highlightText={formatDate(dateOfMarriage)}
              text={`Numerological analysis for your marriage date:`}
            />

            <CommonBox heading={"Numerological Profiles"}>
                {/* Boy's Profile */}
                <CommonCard text={"Groom's Profile"} textStyle={{textAlign:"center"}} backgroundColor={Colors.bgBlue50} >
                    {/* CIRCLE BOXES */}
                    <View style={styles.circleRows}>
                        <Circle num={groomPsychicNumber} title="Psychic Number" />
                        <Circle num={groomDestinyNumber} title="Destiny Number" />
                    </View>
                    <CommonCard backgroundColor={Colors.bgBlue100} containerStyle={{alignItems:'center',paddingVertical:ms(0)}} >
                        <Para style={{color:Colors.textBlue600,fontWeight:'500'}} text={"Lucky Numbers:"}/>
                        <H2 style={{color:Colors.textBlue800,marginBottom:10}} text={`${groomLuckyNumbers.join(', ')}`}/>
                    </CommonCard>
                </CommonCard>

                {/* Girl's Profile */}
                <CommonCard text={"Bride's Profile"} textStyle={{textAlign:"center",color:Colors.textRed700}} backgroundColor={Colors.bgRed50} >
                    {/* CIRCLE BOXES */}
                    <View style={styles.circleRows}>
                        <Circle num={bridePsychicNumber} title="Psychic Number" />
                        <Circle num={brideDestinyNumber} title="Destiny Number" />
                    </View>
                   <CommonCard backgroundColor={Colors.bgRed100} containerStyle={{alignItems:'center',paddingVertical:ms(0)}} >
                        <Para style={{color:Colors.textRed700,fontWeight:'500'}} text={"Lucky Numbers:"}/>
                        <H2 style={{color:Colors.textRed800,marginBottom:10}} text={`${brideLuckyNumbers.join(', ')}`}/>
                    </CommonCard>
                </CommonCard>

                <CommonCard text={"Common Lucky Numbers"} backgroundColor={Colors.bgOrange100} textColor={Colors.textOrange500} containerStyle={{alignItems:'center',justifyContent:"center"}} >
                        <H2 style={{color:Colors.textOrange600,paddingVertical:ms(10)}} text={`${commonLuckyNumbers.join(', ')}`}/>
                        <Para style={{color:Colors.textOrange600,textAlign:'center'}} text={"These numbers represent the optimal compatibility between both partners"}/>
                </CommonCard>
            </CommonBox>
            
            {/* Marriage Date Analysis */}
            <CommonBox heading={"Marriage Date Analysis"} backgroundColor={isLuckyDay ? Colors.bgGreen50 : Colors.bgRed50} borderColor={isLuckyDay ? Colors.borderGreen200 : Colors.borderRed200}>
                 <H2 text={formatDate(dateOfMarriage)} style={{color:Colors.black,textAlign:'center'}}/>
                 <Para text={`Day: ${day} → Single Digit: ${singleDigitDay}`} style={{color:Colors.text,textAlign:'center'}}/>
                 <Para text={
                    isLuckyDay ? `Date ${formatDate(dateOfMarriage)} aligns well with your Destiny Numbers. This marriage date is a match made in the stars!` : `Date ${formatDate(dateOfMarriage)} does not align well with your Destiny Numbers.`
                 }
                 style={{textAlign:'center', color: isLuckyDay ? Colors.textGreen700 : Colors.textRed700}}
                 />

                <CommonCard backgroundColor={isLuckyDay ? Colors.bgGreen100 : Colors.bgRed100}>
                    <Para text={
                    isLuckyDay ? `It resonates perfectly with both your Destiny Numbers, promising a relationship filled with balance, joy, and mutual understanding. This date is ideal to start your new journey. It carries the vibrations of lasting love, shared growth, and spiritual harmony.` : `Tying the knot on this day might bring minor challenges or energetic imbalances in your married life. We recommend choosing a more compatible date to ensure a stronger emotional foundation and smoother journey ahead.`
                 }
                 style={{textAlign:'justify',color: isLuckyDay ? Colors.textGreen700 : Colors.textRed700}}
                 />

                </CommonCard>

                {!isLuckyDay && (
                    <CommonCard text={'Strong Recommendation:'} backgroundColor={Colors.bgRed100} textStyle={{color:Colors.textRed800}}>
                    <Para text={`Consider choosing from the alternative dates below where the single digit matches your common lucky numbers (${commonLuckyNumbers.join(', ')}) for better numerological alignment.`}
                 style={{textAlign:'justify',color: Colors.textRed700}}
                 />
                </CommonCard>
                )}
            </CommonBox>

            <CommonBox backgroundColor={Colors.bgBlue50} borderColor={Colors.borderBlue300}>
              <AlternateDate luckyDates={commonLuckyNumbers} />
            </CommonBox>

            {/* Note Section */}
            <Warning text=" Please make sure all the ceremonies are completed by 11:30 PM of a particular date" />
        </Wrapper>
    );
}
export default Result

const styles = StyleSheet.create({
    circleRows: {
            flexDirection: 'row',
            justifyContent: 'space-evenly',
            alignItems: 'center',
            marginTop: moderateScale(10),
        },
});