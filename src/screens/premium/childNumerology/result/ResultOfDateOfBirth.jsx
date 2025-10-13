import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Wrapper from '../../../Wrapper'
import { PremiumText, ResultLuckyDate } from '../../../../common/input'
import { H2, Para } from '../../../../common/TestTag'
import LinearGradient from 'react-native-linear-gradient'
import { ms } from 'react-native-size-matters'
import { fs } from '../../../../common/fontSize'
import { Colors } from '../../../../common/color'

const ResultOfDateOfBirth = ({ route }) => {
    let data = route.params.data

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
            <PremiumText text="We've analyzed your date range from Thursday, September 25, 2025 to Friday, October 24, 2025 and found the most auspicious dates for your baby's birth." />
            <View style={{ backgroundColor: 'white', padding: ms(10), elevation: 5, borderRadius: ms(5) }}>
                <H2 text="Lucky Birth Dates" />
                <Para text="These dates carry powerful vibrations that will benefit your child throughout their life. Each date is ranked by the number of numerological planes that are completed." />
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
                    {data?.map((ele) => {
                        let fullDate = Date(ele.date).split(' ')
                        let date = fullDate[2]
                        let month = fullDate[1]
                        let year = fullDate[3]
                        let day = fullDate[0]
                        return <ResultLuckyDate date={date} year={year} day={days[day]} month={months[month]} />
                    })}
                </View>
            </View>
        </Wrapper>
    )
}

export default ResultOfDateOfBirth

const styles = StyleSheet.create({})