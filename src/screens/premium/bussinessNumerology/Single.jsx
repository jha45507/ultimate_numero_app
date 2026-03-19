import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Wrapper from '../../Wrapper'
import { PremiumText, Square } from '../../../common/input'
import { brandName, buisnessLogoColor, businessAddress, career, days, hiring, house, month, start, time, user } from '../../../common/images'

const Single = ({ navigation }) => {
    return (
        <Wrapper>
            <PremiumText text="Optimize your individual business with numerological insights." />
            <View style={{ flexWrap: 'wrap', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Square
                    onPress={() => navigation.navigate("BrandName")}
                    source={brandName}
                    text="Brand Name Compatibility"
                />
                <Square
                    onPress={() => navigation.navigate("Address")}
                    source={businessAddress}
                    text="Business Address"
                />
                <Square
                    onPress={() => navigation.navigate("LauchDate")}
                    source={time}
                    text="Launch Date"
                />
                <Square
                    onPress={() => navigation.navigate("LogoColor")}
                    source={buisnessLogoColor}
                    text="Logo Color"
                />
                <Square
                    onPress={() => navigation.navigate("Hiring")}
                    source={hiring}
                    text="Hiring"
                />
            </View>
        </Wrapper>
    )
}

export default Single

const styles = StyleSheet.create({})