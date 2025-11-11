import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { Button, PremiumText } from '../../../../common/input'
import Wrapper from '../../../Wrapper'
import { Number_Input } from '../../../../common/Number_Input'
import { ms } from 'react-native-size-matters'
import { fs } from '../../../../common/fontSize'
import Icon from '../../../../common/icons'
import { H2 } from '../../../../common/TestTag'
import { API } from "@env"
import axios from 'axios'
import { userToken } from '../../../../utils/userToken'

const Input = ({ navigation }) => {
    const [boyName, setBoyName] = useState('')
    const [error, setError] = useState('')
    const [boyDob, setBoyDob] = useState('')
    const [error1, setError1] = useState('')

    const [girlName, setGirlName] = useState('')
    const [error2, setError2] = useState('')
    const [girDob, setGirlDob] = useState('')
    const [error3, setError3] = useState('')

    const submit = async () => {
        if (!boyName) return setError("This Field is Required")
        if (!boyDob) return setError1("This Field is Required")
        if (!girlName) return setError2("This Field is Required")
        if (!girDob) return setError3("This Field is Required")
        try {
            let headers = await userToken();
            const { data } = await axios.post(API + 'marriage/relationshipCompatibility',
                { boyName, boyDOB: boyDob.apiDate, girlName, girlDOB: girDob.apiDate },
                { headers }
            )
            if (data?.success) {
                navigation.navigate('CompatibilityResult', { data: data.data })
            }
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <Wrapper>
            <PremiumText text="Discover the numerological compatibility between you and your partner based on names and birth dates." />

            <H2 text="Boy's Details" />
            <Number_Input
                label="Full Name"
                placeholder="Enter Your Full Name"
                type='text'
                importent={true}
                value={boyName}
                onChangeNumber={setBoyName}
                error={error}

            />
            <Number_Input
                label="Date of Birth"
                placeholder="DD-MM-YYYY"
                type='dob'
                importent={true}
                max={true}
                error={error1}
                value={boyDob}
                onChangeNumber={setBoyDob}
            />

            <H2 text="Girl's Details" style={{ marginTop: 30 }} />
            <Number_Input
                label="Full Name"
                placeholder="Enter Your Full Name"
                type='text'
                importent={true}
                error={error2}
                onChangeNumber={setGirlName}
                value={girlName}
            />
            <Number_Input
                label="Date of Birth"
                placeholder="DD-MM-YYYY"
                type='dob'
                importent={true}
                max={true}
                error={error3}
                value={girDob}
                onChangeNumber={setGirlDob}
            />

            <View style={{ backgroundColor: '#dcebfdff', padding: ms(20), borderRadius: ms(10), borderWidth: 0.5, borderColor: 'blue', marginTop: ms(20) }}>
                <Text style={{ fontSize: fs.m, fontWeight: 500, color: '#1875d1' }}>Compatibility analysis includes:</Text>
                {
                    ["Overall compatibility score and analysis", "Individual numerological profiles", "ame and date compatibility breakdown", "Relationship strengths and challenges", "Best dates for marriage and important events"].map((ele) => (
                        <View style={{ flexDirection: 'row', alignItems: 'center' }} key={ele}>
                            <Icon color="#1875d1" name="dot-single" size={ms(30)} type="Entypo" />
                            <Text style={{ fontSize: fs.sm, fontWeight: 400, color: '#1875d1' }}>{ele}</Text>
                        </View>
                    ))
                }
            </View>

            <Button text="Check Compatibility" onPress={submit} />
        </Wrapper>
    )
}

export default Input

const styles = StyleSheet.create({})