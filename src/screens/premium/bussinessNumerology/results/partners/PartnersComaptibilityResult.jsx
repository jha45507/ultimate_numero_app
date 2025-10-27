import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const PartnersComaptibilityResult = ({ route }) => {
    let data = route.params.data
    console.log(data)
    return (
        <View>
            <Text>PartnersComaptibilityResult</Text>
        </View>
    )
}

export default PartnersComaptibilityResult

const styles = StyleSheet.create({})