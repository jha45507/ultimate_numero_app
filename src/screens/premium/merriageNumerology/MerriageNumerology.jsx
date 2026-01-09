import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Wrapper from '../../Wrapper'
import { PremiumText, Square } from '../../../common/input'
import { dates, house, merriage, relationship, user } from '../../../common/images'

const MerriageNumerology = ({ navigation }) => {
    return (
        <Wrapper>
            <PremiumText text="Discover the most auspicious dates for your important relationship milestones using numerological guidance." />
            <View style={{ flexWrap: 'wrap', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Square
                    onPress={() => navigation.navigate("MarriageAge")}
                    source={merriage}
                    text="Right Age of Marriage"
                />
                <Square
                    onPress={() => navigation.navigate("MarriagePartner")}
                    source={relationship}
                    text="Partner's Compatibility"
                />
                <Square
                    onPress={() => navigation.navigate("MarriageMeeting")}
                    source={dates}
                    text="Lucky Date for Meeting"
                />
                <Square
                    onPress={() => navigation.navigate("MarriageAgeDate")}
                    source={merriage}
                    text="Lucky Date for Marriage"
                />
                <Square
                    onPress={() => navigation.navigate("MarriageName")}
                    source={merriage}
                    text="Name after Marriage"
                />
                <Square
                    onPress={() => navigation.navigate("MarriageHouse")}
                    source={house}
                    text="House No After Marriage"
                />
            </View>
        </Wrapper>
    )
}

export default MerriageNumerology

const styles = StyleSheet.create({})