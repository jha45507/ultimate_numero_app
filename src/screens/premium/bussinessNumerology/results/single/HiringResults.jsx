import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const HiringResults = ({ route }) => {
    let data = route.params.data
    console.log(data)
    return (
        <View>
            <Text>HiringResults</Text>
        </View>
    )
}

export default HiringResults

const styles = StyleSheet.create({})