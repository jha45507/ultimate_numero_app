import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const WithPartnerBrandNameResults = ({ route }) => {
    let data = route.params.data
    console.log(data)
    return (
        <View>
            <Text>WithPartnerBrandNameResults</Text>
        </View>
    )
}

export default WithPartnerBrandNameResults

const styles = StyleSheet.create({})