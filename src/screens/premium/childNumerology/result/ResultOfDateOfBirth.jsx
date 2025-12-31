import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Wrapper from '../../../Wrapper'
import { PremiumText, ResultLuckyDate } from '../../../../common/input'
import { H2, Para } from '../../../../common/TestTag'
import LinearGradient from 'react-native-linear-gradient'
import { ms } from 'react-native-size-matters'
import { fs } from '../../../../common/fontSize'
import { Colors } from '../../../../common/color'
import { formatDate, formatDateLong } from '../../../../utils/dateCalculationFunction'
import CommonCard from '../../../../common/commonCard'
import { Warning } from '../../../../common/UsingChaldeanSystemDisclaimer'
import CommonBox from '../../../../common/commonBox'

const ResultOfDateOfBirth = ({ route }) => {
    let data = route.params.data
    const { fromDate } = route.params;
    const { toDate } = route.params;

    const formatDate = (dateString) => {
    return formatDateLong(dateString);
  };

    const months = {
        Jan: "January", Fab: "February", Mar: "March", Apr: "April", May: "May", Jun: "June",
        Jul: "July", Aug: "August", Sep: "September", Oct: "October", Nov: "November", Dec: "December"
    }

    const days = {
        Mon: "Monday",
        Tue: "Tuesday",
        Wed: "Wednesday",
        Thu: "Thursday",
        Fri: "Friday",
        Sat: "Saturday",
        Sun: "Sunday"
    };

    return (
        <Wrapper>
            <PremiumText text={`We've analyzed your date range ${formatDate(fromDate)} to ${formatDate(toDate)} and found the most auspicious dates for your baby's birth.`} />
            <CommonCard text="Lucky Birth Dates">
                {/* <H2 text="Lucky Birth Dates" /> */}
                <Para text="These dates carry powerful vibrations that will benefit your child throughout their life. Each date is ranked by the number of numerological planes that are completed." />
                <View 
                //style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}
                >
                    {data?.map((ele,index) => {
                        // let fullDate = Date(ele.date).split(' ')
                        // let date = fullDate[2]
                        // let month = fullDate[1]
                        // let year = fullDate[3]
                        // let day = fullDate[0]
                        const d = new Date(ele.date);

                        const day = d.toLocaleString('en-US', { weekday: 'short' }); // Mon
                        const date = d.getDate(); // 10
                        const month = d.toLocaleString('en-US', { month: 'short' }); // Dec
                        const year = d.getFullYear(); // 2025
                        return (
                        //  <ResultLuckyDate key={index} date={date} year={year} day={days[day]} month={months[month]} /> 
                        <CommonBox key={index} backgroundColor={Colors.bgOrange50} borderColor={Colors.borderOrange300} >
                           <View >
                                <Text
                                style={{
                                    textAlign: 'center',
                                    justifyContent:'center',
                                    color: Colors.white,
                                    fontWeight: '700',
                                    fontSize: fs.sm,
                                    backgroundColor: '#ffc977ff',
                                    borderRadius: ms(16),
                                    padding:ms(5),
                                    width:'24%'
                                }}
                                >
                                Lucky
                                </Text>
                            </View>
                           <View style={{flexDirection: 'row',  alignItems: 'center',justifyContent:'center' ,paddingTop:ms(5)}}>

                            <Text style={{ textAlign: 'left', fontSize: fs.sl, color: Colors.textOrange500, fontWeight: '600', marginTop: ms(5) }}>{days[day]}</Text>
                            <Text style={{ textAlign: 'left', fontSize: fs.sl, color: Colors.textOrange500, fontWeight: '600', marginTop: ms(5) }}>{', '}{months[month]}</Text>
                            <Text style={{ textAlign: 'left', fontSize: fs.sl, color: Colors.textOrange500, fontWeight: '600', marginTop: ms(5) }}>{' '}{date}</Text>
                            <Text style={{ textAlign: 'left', fontSize: fs.sl, color: Colors.textOrange500, fontWeight: '600', marginTop: ms(5) }}>{', '}{year}</Text>
                            </View>
                        </CommonBox>
                        );
                    })}
                </View>
            </CommonCard>
            <Warning text={` Please note that this is applicable only for cesarean cases and as per doctor’s advice.`}/>
        </Wrapper>
    )
}

export default ResultOfDateOfBirth

const styles = StyleSheet.create({})