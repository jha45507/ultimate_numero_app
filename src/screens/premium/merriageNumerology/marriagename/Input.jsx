import { StyleSheet, Text, View } from 'react-native'
import React, { useRef, useState } from 'react'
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
import { Colors } from '../../../../common/color'

const Input = ({ navigation }) => {

    const [name, setName] = useState()
    const [name1, setName1] = useState()
    const [name2, setName2] = useState()
    const [dob, setDob] = useState()

    const [error, setError] = useState()
    const [error1, setError1] = useState()
    const [error2, setError2] = useState()
    const [error3, setError3] = useState()

    const nameRef = useRef(null);
    const name1Ref = useRef(null);
    const name2Ref = useRef(null);
    const dobRef = useRef(null);

    const resetFields = () => {
        setName('');
        setName1('');
        setName2('');
        setDob('');
        nameRef.current?.blur();
        name1Ref.current?.blur();
        name2Ref.current?.blur();
        dobRef.current?.blur();
      }

    const submit = async () => {

        setError('');
        setError1('');
        setError2('');
        setError3('');

        if (!name || name.trim() === '') return setError("Husband name is Required")
        if (!name1 || name1.trim() === '') return setError1("Wife name is Required")
        if (!dob || !dob.apiDate) return setError2("Date of Birth is Required")
        if (!name2 || name2.trim() === '') return setError3("Proposed name is Required")

        const payload = {
            husbandName: name.replace(/\s+/g, ' ').trim(),
            wifeName: name1.replace(/\s+/g, ' ').trim(),
            wifeDOB: dob.apiDate,
            proposedMarriedName: name2.replace(/\s+/g, ' ').trim()
        };
        console.log("Sending-Payload",payload)
        try {
            let headers = await userToken();
            const { data } = await axios.post(API + 'marriage/nameAfterMarriage',
                payload,
                //{ husbandName: name, wifeName: name1, wifeDOB: dob.apiDate, proposedMarriedName: name2 },
                { headers }
            )
            if (data?.success) {
                resetFields();
                navigation.navigate('MarriageNameResult', { data: data?.data })
            }
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <Wrapper>
            <PremiumText text="Discover the most auspicious name for the wife after marriage using numerological guidance." />

            <H2 text="Husband Details" />
            <Number_Input ref={nameRef} label="Full Name" placeholder="Enter Husband's Full Name" type='text' importent={true} error={error} value={name} onChangeNumber={setName} />

            <H2 text="Wife Details" style={{ marginTop: 30 }} />
            <Number_Input ref={name1Ref}label="Full Name (Current)" placeholder="Enter Wife's Full Name" type='text' importent={true} error={error1} value={name1} onChangeNumber={setName1} />
            <Number_Input ref={dobRef}label="Date of Birth" placeholder="DD-MM-YYYY" type='dob' importent={true} max={true} error={error2} value={dob} onChangeNumber={setDob} />

            <View style={{ marginVertical: ms(20) }}>
                <Number_Input ref={name2Ref}label="Proposed Name After Marriage" placeholder="Enter Proposed Name After Marriage" type='text' importent={true} error={error3} value={name2} onChangeNumber={setName2} />
                <Text style={{ fontSize: fs.sm, fontWeight: 500, color: '#1875d1' }}>This is the name you're considering for after marriage</Text>
            </View>

            <View style={{ backgroundColor: Colors.bgBlue50, padding: ms(20), borderRadius: ms(10), borderWidth: 0.5, borderColor: Colors.borderBlue300, marginTop: ms(20) }}>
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

            <Button text="Analyze Name Compatibility" onPress={submit} />
        </Wrapper>
    )
}

export default Input

const styles = StyleSheet.create({})