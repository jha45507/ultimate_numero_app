import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const WithPartnerLauchDateAnalysis = ({ route }) => {
    let data = route.params.data
    console.log(data)
    return (
        <View>
            <Text>WithPartnerLauchDateAnalysis</Text>
        </View>
    )
}

export default WithPartnerLauchDateAnalysis

const styles = StyleSheet.create({})