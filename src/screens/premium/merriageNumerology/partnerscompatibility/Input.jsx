import { StyleSheet, Text, View } from 'react-native'
import React, { useRef, useState } from 'react'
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
import { Colors } from '../../../../common/color'

const Input = ({ navigation }) => {
    const [boyName, setBoyName] = useState('')
    const [error, setError] = useState('')
    const [boyDob, setBoyDob] = useState('')
    const [error1, setError1] = useState('')

    const [girlName, setGirlName] = useState('')
    const [error2, setError2] = useState('')
    const [girlDob, setGirlDob] = useState('')
    const [error3, setError3] = useState('')

    const boyDobRef = useRef(null);
    const boyNameRef = useRef(null);
    const girlDobRef = useRef(null);
    const girlNameRef = useRef(null);

      const resetFields = () => {
        setBoyName('');
        setBoyDob('');
        setGirlName('');
        setGirlDob('');
        boyDobRef.current?.blur();
        boyNameRef.current?.blur();
        girlDobRef.current?.blur();
        girlNameRef.current?.blur();
      }

    const submit = async () => {
        
        setError('');
        setError1('');
        setError2('');
        setError3('');

        if (!boyName || boyName.trim() === '') return setError("Name is Required")
        if (!boyDob || !boyDob.apiDate) return setError1("Date of birth is Required")
        if (!girlName || girlName.trim() === '') return setError2("Name is Required")
        if (!girlDob || !girlDob.apiDate) return setError3("Date of birth is Required")

        const payload = {
            boyName: boyName.replace(/\s+/g, ' ').trim(),
            boyDOB: boyDob.apiDate,
            girlName: girlName.replace(/\s+/g, ' ').trim(),
            girlDOB: girlDob.apiDate
        };

        console.log("Sending-Payload",payload)
        try {
            let headers = await userToken();
            const { data } = await axios.post(API + 'marriage/relationshipCompatibility',
                payload,
                // { boyName, boyDOB: boyDob.apiDate, girlName, girlDOB: girlDob.apiDate },
                { headers }
            )
            if (data?.success) {
                resetFields();
                navigation.navigate('CompatibilityResult', { data: data?.data })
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
                ref={boyNameRef}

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
                ref={boyDobRef}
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
                ref={girlNameRef}
            />
            <Number_Input
                label="Date of Birth"
                placeholder="DD-MM-YYYY"
                type='dob'
                importent={true}
                max={true}
                error={error3}
                value={girlDob}
                onChangeNumber={setGirlDob}
                ref={girlDobRef}
            />

            <View style={{ backgroundColor: Colors.bgBlue50, padding: ms(20), borderRadius: ms(10), borderWidth: 0.5, borderColor:Colors.borderBlue300, marginTop: ms(20) }}>
                <Text style={{ fontSize: fs.m, fontWeight: 700, color: Colors.textBlue600 }}>Compatibility analysis includes:</Text>
                {
                    ["Overall compatibility score and analysis", "Individual numerological profiles", "name and date compatibility breakdown", "Relationship strengths and challenges", "Best dates for marriage and important events"].map((ele) => (
                        <View style={{ flexDirection: 'row', alignItems: 'center' }} key={ele}>
                            <Icon color="#1875d1" name="dot-single" size={ms(30)} type="Entypo" />
                            <Text style={{ fontSize: fs.sm, fontWeight: 400, color: Colors.textBlue600 }}>{ele}</Text>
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