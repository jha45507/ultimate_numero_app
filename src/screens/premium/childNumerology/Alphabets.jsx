import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import Wrapper from '../../Wrapper'
import { PremiumForm, PremiumText } from '../../../common/input'
import axios from 'axios'
import { API } from '@env'

const Alphabets = ({ navigation }) => {
    const [loading, setLoading] = useState(false)
    const [fromDate, setFromDate] = useState();
    const [error, setError] = useState()

    const getData = async () => {
        if (!fromDate) setError("Select Date of Birth")
        const { data } = await axios.post(API + 'name/lucky-letters', { dateOfBirth: fromDate?.apiDate })
        if (data.success) {
            navigation.navigate('ResultOfAlphabet', { data: data.data })
            console.log(data.data)
        }
    }

    return (
        <Wrapper>
            <PremiumText text={`Choose the luckiest starting letter for your baby's name.\n\nEnter your baby's birth date to find which first letters are considered most favorable for attracting wealth, success, and happiness.`} />

            <PremiumForm
                data={[{
                    label: "Date of Birth",
                    placeholder: "DD-MM-YYYY",
                    type: "dob",
                    state: setFromDate,
                    value: fromDate?.displayDate,
                    error: error,
                }]}
                process={loading}
                onPress={getData}
            />
        </Wrapper>
    )
}

export default Alphabets

const styles = StyleSheet.create({})