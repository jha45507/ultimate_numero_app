import { StyleSheet, View } from 'react-native'
import React, { useRef, useState } from 'react'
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
    const [loading, setLoading] = useState(false);

    const dobRef = useRef(null);
    const eDobRef = useRef(null);
    const nameRef = useRef(null);
    const addressRef = useRef(null);

    const resetFields = () => {
        setDob('');
        setEDob('');
        setName('');
        setAddress('');
        dobRef.current?.blur();
        eDobRef.current?.blur();
        nameRef.current?.blur();
        addressRef.current?.blur();
    }

    const submit = async () => {
        if (loading) return;
        setError('');
        setError1('');
        setError2('');
        setError3('');
        
        if (!dob || !dob.apiDate) return setError('Owner Date of Birth is required')
        if (!name || name.trim() === '') return setError1('Owner Name is required')
        if (!address || address.trim() === '') return setError2('Business Address is required')
        if (!eDob || !eDob.apiDate) return setError3('Employee Date of Birth required')
        
        let headers = await userToken()
        
        const payload = { 
            ownerDob: dob.apiDate,
            brandName: name,
            employeeDob: eDob.apiDate,
            businessAddress: address,
        };
         console.log("Sending-Payload",payload)
        try {
            setLoading(true);
            const res = await axios.post(API + 'business/businessHiring',
                payload,
                //{ ownerDob: dob.apiDate, brandName: name, employeeDob: eDob.apiDate, businessAddress: address },
                { headers }
            )
            if (res?.data.success) {
                resetFields();
                navigation.navigate('HiringResults', { data: res?.data?.data })
            }
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false);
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
                ref={dobRef}
            />
            <Number_Input
                label="Brand/Company Name"
                error={error1}
                importent={true}
                onChangeNumber={setName}
                type='text'
                placeholder="e.g., ABC Technologies, XYZ Solutions"
                value={name}
                ref={nameRef}
            />
            <Number_Input
                label="Business Address"
                error={error2}
                importent={true}
                onChangeNumber={setAddress}
                type='text'
                placeholder="e.g., 123 Main St, City, Country"
                value={address}
                ref={addressRef}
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
                    ref={eDobRef}
                    max={true}
                />
            </View>

            <Warning text=" This analysis will evaluate the numerological compatibility between the employee, business owner, and the joining date to determine potential success and harmony in the workplace." />

            <Button text="Analyze Employee Compatibility" onPress={submit} loading={loading} disabled={loading} />
        </Wrapper>
    )
}

export default Hiring

const styles = StyleSheet.create({})