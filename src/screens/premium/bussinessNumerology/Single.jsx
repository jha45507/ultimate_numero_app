import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Wrapper from '../../Wrapper'
import { PremiumText, Square } from '../../../common/input'
import { user } from '../../../common/images'

const Single = ({ navigation }) => {
    return (
        <Wrapper>
            <PremiumText text="Optimize your individual business with numerological insights." />
            <View style={{ flexWrap: 'wrap', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Square
                    onPress={() => navigation.navigate("BrandName")}
                    source={user}
                    text="Brand Name Compatibility"
                />
                <Square
                    onPress={() => navigation.navigate("Address")}
                    source={user}
                    text="Business Address"
                />
                <Square
                    onPress={() => navigation.navigate("LauchDate")}
                    source={user}
                    text="Launch Date"
                />
                <Square
                    onPress={() => navigation.navigate("LogoColor")}
                    source={user}
                    text="Logo Color"
                />
                <Square
                    onPress={() => navigation.navigate("Hiring")}
                    source={user}
                    text="Hiring"
                />
            </View>
        </Wrapper>
    )
}

export default Single

const styles = StyleSheet.create({})