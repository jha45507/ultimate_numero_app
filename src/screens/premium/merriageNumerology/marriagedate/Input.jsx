import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { Button, PremiumText } from '../../../../common/input'
import Wrapper from '../../../Wrapper'
import { Number_Input } from '../../../../common/Number_Input'
import { ms } from 'react-native-size-matters'
import { fs } from '../../../../common/fontSize'
import Icon from '../../../../common/icons'
import { Warning } from '../../../../common/UsingChaldeanSystemDisclaimer'
import { API } from "@env"
import axios from 'axios'
import { userToken } from '../../../../utils/userToken'

const Input = ({ navigation }) => {
    const [dob, setDob] = useState()
    const [dob1, setDob1] = useState()
    const [dob2, setDob2] = useState()

    const [error, setError] = useState()
    const [error1, setError1] = useState()
    const [error2, setError2] = useState()

    const submit = async () => {
        if (!dob) return setError('This field is Required')
        if (!dob1) return setError1('This field is Required')
        if (!dob2) return setError2('This field is Required')

        try {
            let headers = await userToken();
            const { data } = await axios.post(API + 'marriage/marriageDate',
                { brideDOB: dob.apiDate, groomDOB: dob1.apiDate, marriageDate: dob2.apiDate },
                { headers }
            )
            if (data?.success) {
                // ✅ Navigate only if success
                navigation.navigate('MarriageDateResult', { data: data.data });
            }
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <Wrapper>
            <PremiumText text="Find the most auspicious date for your marriage based on both partners' numerological compatibility." />

            <Number_Input
                label="Bride's Date of Birth"
                placeholder="DD-MM-YYYY"
                type='dob'
                importent={true}
                max={true}
                value={dob}
                onChangeNumber={setDob}
                error={error}
            />

            <Number_Input
                label="Groom's Date of Birth"
                placeholder="DD-MM-YYYY"
                type='dob'
                importent={true}
                max={true}
                value={dob1}
                onChangeNumber={setDob1}
                error={error1}
            />

            <Number_Input
                label="Intended Marriage Date"
                placeholder="DD-MM-YYYY"
                type='dob'
                importent={true}
                // max={true}
                value={dob2}
                onChangeNumber={setDob2}
                error={error2}
            />

            <View style={{ backgroundColor: '#fce4ec', padding: ms(20), borderRadius: ms(10), borderWidth: 0.5, borderColor: '#fce4ec', marginTop: ms(20) }}>
                <Text style={{ fontSize: fs.m, fontWeight: 500, color: '#ad1457' }}>What You'll Get:</Text>
                {
                    ["Compatibility analysis of your chosen date", "Individual and combined numerological harmony", "Alternative auspicious dates if needed", "Best time and guidelines for the ceremony", "Long-term relationship harmony predictions"].map((ele) => (
                        <View style={{ flexDirection: 'row', alignItems: 'center' }} key={ele}>
                            <Icon color="#ad1457" name="dot-single" size={ms(30)} type="Entypo" />
                            <Text style={{ fontSize: fs.sm, fontWeight: 400, color: '#ad1457' }}>{ele}</Text>
                        </View>
                    ))
                }
            </View>

            <Warning text="This analysis considers both partners' numerological profiles to find the most harmonious date for your union." />

            <Button text="Discover Marriage Ages" onPress={submit} />
        </Wrapper>
    )
}

export default Input

const styles = StyleSheet.create({})