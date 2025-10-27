import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const LauchDateAnalysis = ({ route }) => {
    let data = route.params.data
    console.log(data)
    return (
        <View>
            <Text>LauchDateAnalysis</Text>
        </View>
    )
}

export default LauchDateAnalysis

const styles = StyleSheet.create({})