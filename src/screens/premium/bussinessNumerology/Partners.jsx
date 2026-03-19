import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Wrapper from '../../Wrapper'
import { PremiumText, Square } from '../../../common/input'
import { brandName, businessAddress, dates, house, job, partnerCompatibility, prediction, sole, start, time, user } from '../../../common/images'

const Partners = ({ navigation }) => {
    return (
        <Wrapper>
            <PremiumText text="Enhance your partnership business with numerological guidance for all partners." />
            <View style={{ flexWrap: 'wrap', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Square
                    onPress={() => navigation.navigate("BrandWithPartners")}
                    source={brandName}
                    text="Brand Name Compatibility"
                />
                <Square
                    onPress={() => navigation.navigate("AddressBusiness")}
                    source={businessAddress}
                    text="Business Address"
                />
                <Square
                    onPress={() => navigation.navigate("BusinessLaunch")}
                    source={time}
                    text="Launch Date"
                />
                <Square
                    onPress={() => navigation.navigate("Partnership")}
                    source={partnerCompatibility}
                    text="Partner Compatibility"
                />
            </View>
        </Wrapper>
    )
}

export default Partners

const styles = StyleSheet.create({})