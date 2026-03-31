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
import CommonBox from '../../../../common/commonBox'

const Input = ({ navigation }) => {

    const [name, setName] = useState()
    const [name1, setName1] = useState()
    const [name2, setName2] = useState()
    const [dob, setDob] = useState()
    const [loading, setLoading] = useState(false);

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

    const validateFullName = (value, min = 2, max = 100) => {
        const regex = new RegExp(`^[a-zA-Z\\s]{${min},${max}}$`);
        return regex.test(value.trim());
    };
  
    const submit = async () => {
        if (loading) return;
        setError('');
        setError1('');
        setError2('');
        setError3('');

        // if (!name || name.trim() === '') return setError("Husband name is Required")
        // if (!name1 || name1.trim() === '') return setError1("Wife name is Required")
        if (!name || !name.trim()) {return setError('Husband Name is required');}
        if (!validateFullName(name)) {return setError('Name must contain only letters and spaces (2-100 characters)');}
        if (!name1 || !name1.trim()) {return setError1('Wife Name is required');}
        if (!validateFullName(name1)) {return setError1('Name must contain only letters and spaces (2-100 characters)');}

        if (!dob || !dob.apiDate) return setError2("Date of Birth is Required")
        if (!name2 || !name2.trim()) {return setError3('Proposed Name is required');}
        if (!validateFullName(name2)) {return setError3('Name must contain only letters and spaces (2-100 characters)');}
        //if (!name2 || name2.trim() === '') return setError3("Proposed name is Required")

        const payload = {
            husbandName: name.replace(/\s+/g, ' ').trim(),
            wifeName: name1.replace(/\s+/g, ' ').trim(),
            wifeDOB: dob.apiDate,
            proposedMarriedName: name2.replace(/\s+/g, ' ').trim()
        };
        console.log("Sending-Payload",payload)
        try {
            setLoading(true);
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
        } finally {
            setLoading(false);
        }
    }

    return (
        <Wrapper>
            <PremiumText text="Discover the most auspicious name for the wife after marriage using numerological guidance." />

            <H2 text="Husband Details" />
            <Number_Input ref={nameRef} label="Full Name" placeholder="Enter Husband's Full Name" type='text' importent={true} error={error} value={name} onChangeNumber={(v) => {const clean = v.replace(/[^a-zA-Z\s]/g, '');setName(clean);}} />

            <H2 text="Wife Details" style={{ marginTop: 30 }} />
            <Number_Input ref={name1Ref}label="Full Name (Current)" placeholder="Enter Wife's Full Name" type='text' importent={true} error={error1} value={name1} onChangeNumber={(v) => {const clean = v.replace(/[^a-zA-Z\s]/g, '');setName1(clean);}} />
            <Number_Input ref={dobRef}label="Date of Birth" placeholder="DD-MM-YYYY" type='dob' importent={true} max={true} error={error2} value={dob} onChangeNumber={setDob} />

            <View style={{ marginVertical: ms(20) }}>
                <Number_Input ref={name2Ref}label="Proposed Name After Marriage" placeholder="Enter Full Name" type='text' importent={true} error={error3} value={name2} onChangeNumber={(v) => {const clean = v.replace(/[^a-zA-Z\s]/g, '');setName2(clean);}} />
                <Text style={{ fontSize: fs.sm, fontWeight: 500, color: '#1875d1' }}>This is the name you're considering for after marriage</Text>
            </View>

           <CommonBox titleColor={Colors.textBlue600} containerStyle={{paddingVertical: ms(10),}} heading={"Analysis includes:"} backgroundColor={Colors.bgBlue50} borderColor={Colors.borderBlue300}>
                {
                    ["Numerological compatibility analysis", "Name number harmony assessment", "Personalized name suggestions"].map((ele,index) => (
                        <View style={{ flexDirection: 'row', alignItems: 'center' }} key={index}>
                            <Icon color="#1875d1" name="dot-single" size={ms(30)} type="Entypo" />
                            <Text style={{ fontSize: fs.sm, fontWeight: "500", color: '#1875d1' }}>{ele}</Text>
                        </View>
                    ))
                }
            </CommonBox>

            <Button text="Analyze Name Compatibility" onPress={submit} loading={loading} disabled={loading} />
        </Wrapper>
    )
}

export default Input