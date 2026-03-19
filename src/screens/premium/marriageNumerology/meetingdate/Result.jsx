import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { scale, moderateScale, verticalScale, ms } from 'react-native-size-matters';
import Wrapper from '../../../Wrapper';
import { H2, Para } from '../../../../common/TestTag';
import { Circle } from '../../../../common/input';
import { Colors } from '../../../../common/color';
import { fs } from '../../../../common/fontSize';
import { Warning } from '../../../../common/UsingChaldeanSystemDisclaimer';
import { formatDate } from '../../../../utils/dateCalculationFunction';
import GradientInfoBox from '../../../../common/gradientInfoBox';
import CommonCard from '../../../../common/commonCard';
import CommonBox from '../../../../common/commonBox';
import StatusBox from '../../../../common/statusBox';
import AlternateDate from '../../../../utils/AlternateDate';

const Result = ({ route }) => {
    const {
        dateOfBirth = '',
        psychicNumber = 0,
        destinyNumber = 0,
        luckyNumbers = [],
        meetingDates = {}
    } = route.params.data || {};

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    // Convert meetingDates object to array and process results
    const meetingDatesList = Object.values(meetingDates);
    const luckyResults = meetingDatesList.filter((d) => d.isLucky);
    const notLuckyResults = meetingDatesList.filter((d) => !d.isLucky);

    return (
        <Wrapper>
            {/* Header */}
            <GradientInfoBox
              highlightText={formatDate(dateOfBirth)}
              text={`Based on your birth date`}
              text2={`, here's the analysis of your potential meeting dates.`}
            /> 

             {/* Psychic Number Display */}
            <CommonCard text={"Your Numerological Profile"} textStyle={{textAlign:"center"}}>
                    {/* CIRCLE BOXES */}
                    <View style={styles.circleRow}>
                        <Circle num={psychicNumber} title="Your Psychic Number" />
                        <Circle num={destinyNumber} title="Your Destiny Number" />
                    </View>
            </CommonCard>

            {/* Lucky Dates from User's Selection */}
            {luckyResults.length > 0 && (
             <CommonBox heading={"Your Lucky Meeting Dates"} backgroundColor= {Colors.bgGreen50} borderColor={Colors.borderGreen200}>
              {luckyResults.map((result, index) => (
                <CommonCard key={index} containerStyle={{justifyContent:'center',alignItems:"center"}} backgroundColor= {Colors.bgGreen100} borderColor={Colors.borderGreen300}>
                  <H2 text={formatDate(result.original)} style={{color:Colors.textGreen700}}/>
                  <Para text={`Day: ${result.day} → Single Digit: ${result.singleDigit}`} style={{color:Colors.textGreen700}}/>
                  <StatusBox
                        text={"Lucky Date"}
                        showIcon={false}
                        textStyle={{fontSize:fs.s}}
                        containerColor={Colors.borderGreen200}
                        containerStyle={{ padding:ms(5),paddingHorizontal:ms(20) }}
                    />
                </CommonCard>
              ))}
              <CommonCard backgroundColor= {Colors.bgGreen100} borderColor={Colors.borderGreen300}>
               <Para style={{color:Colors.textGreen700}} text={`Your selected meeting date carries powerful, harmonious vibrations that support open-hearted communication and a strong emotional spark. It's a day filled with magnetic energy. Conversations will flow effortlessly, and you're likely to feel a deep sense of comfort and connection.`}/>
                <Para style={{color:Colors.textGreen700}} text={`This is the kind of beginning that sets the tone for something truly meaningful. The universe is opening a beautiful doorway for your bond to begin on the right note.`}/>
              </CommonCard>    
             </CommonBox>
            )}
            {/* Not Lucky Dates from User's Selection */}
            {notLuckyResults.length > 0 && (
             <CommonBox heading={"Dates to Reconsider"} backgroundColor= {Colors.bgRed50} borderColor={Colors.borderRed200}>
              {notLuckyResults.map((result, index) => (
                <CommonCard key={index} containerStyle={{justifyContent:'center',alignItems:"center"}} backgroundColor= {Colors.bgRed100} borderColor={Colors.borderRed300}>
                  <H2 text={formatDate(result.original)} style={{color:Colors.textRed700}}/>
                  <Para text={`Day: ${result.day} → Single Digit: ${result.singleDigit}`} style={{color:Colors.textRed700}}/>
                  <StatusBox
                        text={"Not Recommended"}
                        showIcon={false}
                        textStyle={{fontSize:fs.s}}
                        containerColor={Colors.borderRed200}
                        containerBorderColor={Colors.borderRed300}
                        textColor={Colors.textRed700}
                        containerStyle={{ padding:ms(5),paddingHorizontal:ms(20) }}
                    />
                </CommonCard>
              ))}
              <CommonCard backgroundColor= {Colors.bgRed100} borderColor={Colors.borderRed300}>
               <Para style={{color:Colors.textRed700}} text={`The energy of this date is slightly off-balance in relation to your numerology. There may be moments of miscommunication or emotional awkwardness. While it doesn&apos;t mean the meeting will go poorly, it suggests that things may not flow as naturally as hoped. Choose a better-aligned date for a more harmonious beginning.`}/>
              </CommonCard>    
             </CommonBox>
            )} 

            <CommonBox backgroundColor={Colors.bgBlue50} borderColor={Colors.borderBlue300}>
              <AlternateDate luckyDates={luckyNumbers} />
            </CommonBox>

            <Warning text={` Lucky meeting dates are calculated based on numerological compatibility with your birth date.\n\nWhile numerological guidance can enhance positive energy, the success of meetings also depends on preparation, mutual respect, and clear communication.`} />    
            
        </Wrapper>
    );
}

export default Result
const styles = StyleSheet.create({
    circleRow: {
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        alignItems: 'center',
        marginTop: moderateScale(10),
    },
});