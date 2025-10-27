import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const WithPartnerAddressResults = ({ route }) => {
    let data = route.params.data
    console.log(data)
    return (
        <View>
            <Text>WithPartnerAddressResults</Text>
        </View>
    )
}

export default WithPartnerAddressResults

const styles = StyleSheet.create({})