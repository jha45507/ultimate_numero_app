import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Wrapper from '../../Wrapper'
import { PremiumText, Square } from '../../../common/input'
import { dates, house, houseNoAfterMarriage, luckyDateMarriage, luckyDateOfMeeting, merriage, nameAfterMarriage, relationship, time, user } from '../../../common/images'

const MerriageNumerology = ({ navigation }) => {
    return (
        <Wrapper>
            <PremiumText text="Discover the most auspicious dates for your important relationship milestones using numerological guidance." />
            <View style={{ flexWrap: 'wrap', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Square
                    onPress={() => navigation.navigate("MarriageAge")}
                    source={time}
                    text="Right Age of Marriage"
                />
                <Square
                    onPress={() => navigation.navigate("MarriagePartner")}
                    source={relationship}
                    text="Partner's Compatibility"
                />
                <Square
                    onPress={() => navigation.navigate("MarriageMeeting")}
                    source={luckyDateOfMeeting}
                    text="Lucky Date for Meeting"
                />
                <Square
                    onPress={() => navigation.navigate("MarriageAgeDate")}
                    source={luckyDateMarriage}
                    text="Lucky Date for Marriage"
                />
                <Square
                    onPress={() => navigation.navigate("MarriageName")}
                    source={nameAfterMarriage}
                    text="Name after Marriage"
                />
                <Square
                    onPress={() => navigation.navigate("MarriageHouse")}
                    source={houseNoAfterMarriage}
                    text="House No After Marriage"
                />
            </View>
        </Wrapper>
    )
}

export default MerriageNumerology