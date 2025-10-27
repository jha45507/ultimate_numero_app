import { StyleSheet, View } from 'react-native'
import React, { useState } from 'react'
import Wrapper from '../../../Wrapper'
import { Button, PremiumText } from '../../../../common/input'
import { H2 } from '../../../../common/TestTag'
import { Number_Input } from '../../../../common/Number_Input'
import { Warning } from '../../../../common/UsingChaldeanSystemDisclaimer'
import { ms } from 'react-native-size-matters'
import axios from 'axios'
import { API } from '@env'
import { userToken } from '../../../../utils/userToken'

const Hiring = ({ navigation }) => {
    const [dob, setDob] = useState();
    const [eDob, setEDob] = useState();

    const [name, setName] = useState();
    const [address, setAddress] = useState();

    const [error, setError] = useState();
    const [error1, setError1] = useState();
    const [error2, setError2] = useState();
    const [error3, setError3] = useState();

    const submit = async () => {
        try {
            if (!dob) return setError('Owner Date of Birth required')
            if (!name) return setError1('Owner  required')
            if (!address) return setError2('Owner Date of Birth required')
            if (!eDob) return setError3('Owner Date of Birth required')
            let headers = await userToken()
            const res = await axios.post(API + 'business/businessHiring',
                { ownerDob: dob.apiDate, brandName: name, employeeDob: eDob.apiDate, businessAddress: address },
                { headers }
            )
            if (res?.data.success) {
                navigation.navigate('HiringResults', { data: res.data.data })
            }
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <Wrapper>
            <PremiumText text="Analyze employee compatibility with your business using numerological insights to make better hiring decisions." />

            <H2 text="Business Owner/CEO Information" />

            <Number_Input
                label="Owner/CEO Date of Birth"
                error={error}
                importent={true}
                onChangeNumber={setDob}
                type='dob'
                placeholder="DD-MM-YYYY"
                value={dob}
                max={true}
            />
            <Number_Input
                label="Brand/Company Name"
                error={error1}
                importent={true}
                onChangeNumber={setName}
                type='text'
                placeholder="Enter your business or brand name"
                value={name}
            />
            <Number_Input
                label="Business Address"
                error={error2}
                importent={true}
                onChangeNumber={setAddress}
                type='text'
                placeholder="Enter your business address"
                value={address}
            />


            <View style={{ marginTop: ms(30) }}>
                <H2 text="Employee Information" />

                <Number_Input
                    label="Employee Date of Birth"
                    error={error3}
                    importent={true}
                    onChangeNumber={setEDob}
                    type='dob'
                    placeholder="DD-MM-YYYY"
                    value={eDob}
                />
            </View>

            <Warning text="This analysis will evalfuate the numerological compatibility between the employee, business owner, and the joining date to determine potential success and harmony in the workplace." />

            <Button text="Employee Comaptibility" onPress={submit} />
        </Wrapper>
    )
}

export default Hiring

const styles = StyleSheet.create({})