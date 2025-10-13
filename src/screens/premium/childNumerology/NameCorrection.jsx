import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import Wrapper from '../../Wrapper'
import { PremiumForm, PremiumText } from '../../../common/input'
import axios from 'axios'
import { API } from '@env'

const NameCorrection = ({ navigation }) => {
    const [loading, setLoading] = useState(false);
    const [name, setName] = useState();
    const [dob, setDob] = useState();
    const [error, setError] = useState();
    const [error1, setError1] = useState();

    const getData = async () => {
        if (!dob) return setError("date of birth is required")
        if (!name) return setError1("Name is required")

        try {
            const { data } = await axios.post(API + 'name/correction', { dateOfBirth: dob.apiDate, fullName: name })
            if (data.success) {
                navigation.navigate('ResultOfNameCorrection', { data: data.data })
            }
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <Wrapper>
            <PremiumText text={`The current name might benefit from a small adjustment to enhance their potential.\n\nEnter the name and birth date to discover simple corrections that can improve luck, academic success, and overall well-being.`} />

            <PremiumForm
                data={[
                    { label: "Date of Birth", placeholder: "DD-MM-YYYY", value: dob?.apiDate, type: 'dob', state: setDob, error: error, max: true },
                    { label: "Current Name", placeholder: "Enter Your Full Name", value: name, type: 'text', state: setName, error: error1 }
                ]}
                onPress={getData}
                process={loading}
            />
        </Wrapper>
    )
}

export default NameCorrection

const styles = StyleSheet.create({})