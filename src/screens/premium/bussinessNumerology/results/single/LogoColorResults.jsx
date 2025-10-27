import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const LogoColorResults = ({ route }) => {
    let data = route.params.data
    console.log(data)
    return (
        <View>
            <Text>LogoColorResults</Text>
        </View>
    )
}

export default LogoColorResults

const styles = StyleSheet.create({})