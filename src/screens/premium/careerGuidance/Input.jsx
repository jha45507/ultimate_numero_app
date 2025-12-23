import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import axios from 'axios'
import { API } from '@env'
import Wrapper from '../../Wrapper'
import { PremiumForm, PremiumText } from '../../../common/input'


const CareerGuidanceInput = ({ navigation }) => {
    const [loading, setLoading] = useState();
    const [name, setName] = useState()
    const [dob, setDob] = useState()
    const [error, setError] = useState()
    const [error1, setError1] = useState()

    const getData = async () => {
        if (!name) {
            setError("name is required")
        }

        if (!dob) [
            setError1("Date of Birth is required")
        ]

        try {
            const { data } = await axios.get(API + 'careers/dob/' + dob?.apiDate)
            if (data.success) {
                navigation.navigate('ResultOfCareerGuidance', { data: data.data })
                // console.log(data.data)
            }
        } catch (error) {
            console.log(error.response)
        }
    }

    return (
        <Wrapper>
            <PremiumText text={`Wondering what career your child might thrive in? Enter their name and birth date to identify their natural strengths and suitable career paths.\n\nGet insights into the subjects and fields where your child is most likely to excel and find lasting success.`} />
            <PremiumForm
                data={[
                    { type: "text", placeholder: "Enter Your Full Name", label: "Full Name", state: setName, value: name, error: error },
                    { type: "dob", placeholder: "DD-MM-YYYY", label: "Date Of Birth", state: setDob, value: dob?.apiDate, max: new Date(), error: error1 }
                ]}
                onPress={getData}
                process={loading}
            />
        </Wrapper>
    )
}

export default CareerGuidanceInput

const styles = StyleSheet.create({})