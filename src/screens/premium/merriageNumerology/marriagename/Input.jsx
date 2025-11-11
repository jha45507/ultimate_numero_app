import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { Button, PremiumText } from '../../../../common/input'
import Wrapper from '../../../Wrapper'
import { Number_Input } from '../../../../common/Number_Input'
import { ms } from 'react-native-size-matters'
import { fs } from '../../../../common/fontSize'
import Icon from '../../../../common/icons'
import { H2 } from '../../../../common/TestTag'
import axios from 'axios'
import { userToken } from '../../../../utils/userToken'
import { API } from '@env'

const Input = ({ navigation }) => {

    const [name, setName] = useState()
    const [name1, setName1] = useState()
    const [name2, setName2] = useState()
    const [dob, setDob] = useState()

    const [error, setError] = useState()
    const [error1, setError1] = useState()
    const [error2, setError2] = useState()
    const [error3, setError3] = useState()

    const submit = async () => {
        if (!name) return setError("This field is Required")
        if (!name1) return setError1("This field is Required")
        if (!dob) return setError2("This field is Required")
        if (!name2) return setError3("This field is Required")

        try {
            let headers = await userToken();
            const { data } = await axios.post(API + 'marriage/nameAfterMarriage',
                { husbandName: name, wifeName: name1, wifeDOB: dob.apiDate, proposedMarriedName: name2 },
                { headers }
            )
            if (data?.success) {
                navigation.navigate('MarriageNameResult', { data: data.data })
            }
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <Wrapper>
            <PremiumText text="Discover the most auspicious name for the wife after marriage using numerological guidance." />

            <H2 text="Husband Details" />
            <Number_Input label="Full Name" placeholder="Enter Your Full Name" type='text' importent={true} error={error} value={name} onChangeNumber={setName} />

            <H2 text="Wife Details" style={{ marginTop: 30 }} />
            <Number_Input label="Full Name" placeholder="Enter Your Full Name" type='text' importent={true} error={error1} value={name1} onChangeNumber={setName1} />
            <Number_Input label="Date of Birth" placeholder="DD-MM-YYYY" type='dob' importent={true} max={true} error={error2} value={dob} onChangeNumber={setDob} />

            <View style={{ marginVertical: ms(20) }}>
                <Number_Input label="Proposed Name After Marriage" placeholder="Enter Proposed Name After Marriage" type='text' importent={true} error={error3} value={name2} onChangeNumber={setName2} />
                <Text style={{ fontSize: fs.sm, fontWeight: 500, color: '#1875d1' }}>This is the name you're considering for after marriage</Text>
            </View>

            <View style={{ backgroundColor: '#dcebfdff', padding: ms(20), borderRadius: ms(10), borderWidth: 0.5, borderColor: 'blue', marginTop: ms(20) }}>
                <Text style={{ fontSize: fs.m, fontWeight: 500, color: '#1875d1' }}>Analysis includes:</Text>
                {
                    ["Numerological compatibility analysis", "Name number harmony assessment", "Personalized name suggestions"].map((ele) => (
                        <View style={{ flexDirection: 'row', alignItems: 'center' }} key={ele}>
                            <Icon color="#1875d1" name="dot-single" size={ms(30)} type="Entypo" />
                            <Text style={{ fontSize: fs.sm, fontWeight: 400, color: '#1875d1' }}>{ele}</Text>
                        </View>
                    ))
                }
            </View>

            <Button text="analysis Compatibility" onPress={submit} />
        </Wrapper>
    )
}

export default Input

const styles = StyleSheet.create({})