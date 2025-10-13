import { StyleSheet } from 'react-native'
import React, { useState } from 'react'
import Wrapper from '../../Wrapper'
import { PremiumForm, PremiumText } from '../../../common/input'
import axios from 'axios'
import { API } from '@env'

const DateOfBirth = ({ navigation }) => {
    const [fromDate, setFromDate] = useState();
    const [toDate, setToDate] = useState();
    const [loading, setLoading] = useState();
    const [error, setError] = useState()
    const [error1, setError1] = useState()

    const submit = async () => {
        try {
            if (!fromDate) {
                setError("From Date Required")
                return
            }
            if (!toDate) {
                setError1("To Date Required")
                return
            }
            setLoading(true)
            const { data } = await axios.post(API + 'newBornBaby/luckyBirthDate', { fromDate: fromDate.apiDate, toDate: toDate.apiDate })
            if (data?.success) {
                setLoading(false)
                navigation.navigate('ResultOfDateOfBirth', { data: data.data })
            }
        } catch (error) {
            setLoading(false)
            console.log(error.response)
        }
    }

    return (
        <Wrapper>
            <PremiumText
                text={`Planning your baby's delivery? Find out the most fortunate birth dates that can bring your child lifelong luck, success, and happiness.\n\nEnter the date range provided by your doctor, and we'll analyze it to find the most auspicious date for your baby's birth.`}
            />
            <PremiumForm
                data={[
                    {
                        label: "From Date",
                        placeholder: "DD-MM-YYYY",
                        type: "dob",
                        state: setFromDate,
                        value: fromDate?.displayDate,
                        importent: true,
                        error: error,
                    },
                    {
                        label: "To Date",
                        placeholder: "DD-MM-YYYY",
                        type: "dob",
                        state: setToDate,
                        value: toDate?.displayDate,
                        importent: true,
                        error: error1,
                        editable: fromDate ? true : false,
                        onlyFutureDate: fromDate?.apiDate
                    }
                ]}
                onPress={submit}
                process={loading ? true : false}
            />
        </Wrapper>
    )
}

export default DateOfBirth

const styles = StyleSheet.create({})