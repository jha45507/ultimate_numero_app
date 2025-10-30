import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import Wrapper from '../../../Wrapper'
import { Button, PremiumText } from '../../../../common/input'
import { H2 } from '../../../../common/TestTag'
import { Number_Input } from '../../../../common/Number_Input'
import { ms } from 'react-native-size-matters'
import Icon from '../../../../common/icons'
import { fs } from '../../../../common/fontSize'
import axios from 'axios'
import { userToken } from '../../../../utils/userToken'
import { API } from '@env'

const PartnersComaptibility = ({ navigation }) => {
    const [name, setName] = useState()
    const [dob, setDob] = useState()
    const [pName, setPName] = useState()
    const [pDob, setPdob] = useState()

    const [error, setError] = useState()
    const [error1, setError1] = useState()
    const [error2, setError2] = useState()
    const [error3, setError3] = useState()

    const submit = async () => {
        try {
            if (!name) return setError('Owner Name is Reaquired')
            if (!dob) return setError1('Owner Date of Birth Reaquired')
            if (!pName) return setError2('Partner Name is Reaquired')
            if (!pDob) return setError3('Partner Date of Birth Reaquired')

            const partner1 = { name: name, dateOfBirth: dob.apiDate }
            const partner2 = { name: pName, dateOfBirth: pDob.apiDate }

            let headers = await userToken()

            const res = await axios.post(API + 'business/partner/partnerCompatibility', { partner1, partner2 }, { headers })
            if (res.data.success) {
                navigation.navigate('PartnershipResult', { data: res.data.data })
            }
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <Wrapper>
            <PremiumText text="Discover the numerological compatibility between two business partners based on names and birth dates." />
            <H2 text="First Partners Details" />
            <Number_Input
                label="Full Name"
                error={error}
                importent={true}
                onChangeNumber={setName}
                value={name}
                type='text'
                placeholder="Enter First partner's full name"
            />
            <Number_Input
                label="Date of Birth"
                error={error1}
                importent={true}
                onChangeNumber={setDob}
                value={dob}
                type='dob'
                placeholder="DD-MM-YYYY"
                max={true}
            />

            <H2 text="Second Partners Details" style={{ marginTop: ms(25) }} />
            <Number_Input
                label="Full Name"
                error={error2}
                importent={true}
                onChangeNumber={setPName}
                value={pName}
                type='text'
                placeholder="Enter Second partner's full name"
            />
            <Number_Input
                label="Date of Birth"
                error={error3}
                importent={true}
                onChangeNumber={setPdob}
                value={pDob}
                type='dob'
                placeholder="DD-MM-YYYY"
                max={true}
            />

            {/* <View style={{ backgroundColor: '#dcebfdff', padding: ms(20), borderRadius: ms(10), borderWidth: 0.5, borderColor: 'blue', marginTop: ms(20) }}>
                <Text style={{ fontSize: fs.m, fontWeight: 500, color: '#1875d1' }}>Partnership compatibility analysis includes:</Text>
                {
                    ["Overall compatibility score between two partners", "Individual numerological profiles comparison", "Partnership strengths and potential challenges", "Recommendations for successful business collaboration", "Best approach to decision-making and leadership roles"].map((ele) => (
                        <View style={{ flexDirection: 'row', alignItems: 'center' }} key={ele}>
                            <Icon color="#1875d1" name="dot-single" size={ms(30)} type="Entypo" />
                            <Text style={{ fontSize: fs.sm, fontWeight: 400, color: '#1875d1' }}>{ele}</Text>
                        </View>
                    ))
                }
            </View> */}

            <Button text="Check Comaptibilty" onPress={submit} />
        </Wrapper>
    )
}

export default PartnersComaptibility

const styles = StyleSheet.create({})