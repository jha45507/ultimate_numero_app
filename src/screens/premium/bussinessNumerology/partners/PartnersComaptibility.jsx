import { StyleSheet, Text, View } from 'react-native'
import React, { useRef, useState } from 'react'
import Wrapper from '../../../Wrapper'
import { Button, PremiumText } from '../../../../common/input'
import { H2 } from '../../../../common/TestTag'
import { Number_Input } from '../../../../common/Number_Input'
import { ms } from 'react-native-size-matters'
import { fs } from '../../../../common/fontSize'
import axios from 'axios'
import { userToken } from '../../../../utils/userToken'
import { API } from '@env'

const PartnersComaptibility = ({ navigation }) => {
    const [name, setName] = useState()
    const [dob, setDob] = useState()
    const [pName, setPName] = useState()
    const [pDob, setPdob] = useState()
    const [loading, setLoading] = useState(false);

    const [error, setError] = useState()
    const [error1, setError1] = useState()
    const [error2, setError2] = useState()
    const [error3, setError3] = useState()

    const nameRef = useRef(null);
    const dobRef = useRef(null);
    const pNameRef = useRef(null);
    const pDobRef = useRef(null);
    
    const resetFields = () => {
            setName('');
            setDob('');
            setPName('');
            setPdob('');
            nameRef.current?.blur();
            dobRef.current?.blur();
            pNameRef.current?.blur();
            pDobRef.current?.blur();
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
        //if (!name || name.trim() === '') return setError('First Partner Name is Required')
        if (!name || !name.trim()) {return setError('Full Name is required');}
        if (!validateFullName(name)) {return setError('Name must contain only letters and spaces (2-100 characters)');}
        if (!dob || !dob.apiDate) return setError1('First Partner Date of Birth is Required')
        // if (!pName || pName.trim() === '') return setError2('Second Partner Name is Required')
        if (!pName || !pName.trim()) {return setError2('Second Partner Name is required');}
        if (!validateFullName(pName)) {return setError2('Name must contain only letters and spaces (2-100 characters)');}
        if (!pDob || !pDob.apiDate) return setError3('Second Partner Date of Birth is Required')
        try {
            setLoading(true);
            const partner1 = { name: name.replace(/\s+/g, ' ').trim(), dateOfBirth: dob.apiDate }
            const partner2 = { name: pName.replace(/\s+/g, ' ').trim(), dateOfBirth: pDob.apiDate }

            let headers = await userToken()

            const res = await axios.post(API + 'business/partner/partnerCompatibility', { partner1, partner2 }, { headers })
            if (res?.data?.success) {
                resetFields();
                navigation.navigate('PartnershipResult', { data: res.data.data })
            }
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false); // ✅ always stop loading
        }
    }

    return (
        <Wrapper>
            <PremiumText text="Discover the numerological compatibility between two business partners based on names and birth dates." />
            <H2 text="First Partner Details" />
            <Number_Input
                label="Full Name"
                error={error}
                importent={true}
                //onChangeNumber={setName}
                onChangeNumber={(v) => {
                const clean = v.replace(/[^a-zA-Z\s]/g, '');
                setName(clean);
                }}
                value={name}
                type='text'
                placeholder="Enter First Partner's Full name"
                ref={nameRef}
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
                ref={dobRef}
            />

            <H2 text="Second Partner Details" style={{ marginTop: ms(25) }} />
            <Number_Input
                label="Full Name"
                error={error2}
                importent={true}
                //onChangeNumber={setPName}
                onChangeNumber={(v) => {
                const clean = v.replace(/[^a-zA-Z\s]/g, '');
                setPName(clean);
                }}
                value={pName}
                type='text'
                placeholder="Enter Second Partner's Full name"
                ref={pNameRef}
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
                ref={pDobRef}
            />
            <Button text="Check Compatibility" onPress={submit} loading={loading} disabled={loading} />
        </Wrapper>
    )
}

export default PartnersComaptibility

const styles = StyleSheet.create({})