import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { Button, PremiumText } from '../../../../common/input'
import Wrapper from '../../../Wrapper'
import { Number_Input } from '../../../../common/Number_Input'
import { ms } from 'react-native-size-matters'
import { fs } from '../../../../common/fontSize'
import Icon from '../../../../common/icons'
import { userToken } from '../../../../utils/userToken'
import axios from 'axios'
import { API } from '@env'

const Input = ({ navigation }) => {
    const [name, setName] = useState('')
    const [dob, setDob] = useState('')
    const [error, setError] = useState('')
    const [error1, setError1] = useState('')

    const submit = async () => {
        // Reset previous errors
        setError('');
        setError1('');

        // ✅ Validate name
        if (!name || name.trim() === '') {
            return setError('Name is required');
        }

        // ✅ Validate DOB
        if (!dob || !dob.apiDate) {
            return setError1('Date of birth is required');
        }

        // ✅ Age calculation
        const today = new Date();
        const birthDate = new Date(dob.apiDate);
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();

        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }

        // ✅ Age validation
        if (age < 18) {
            return setError1('You must be at least 18 years old for marriage analysis');
        }

        try {
            // ✅ Get user token (assuming function returns headers)
            const headers = await userToken();

            // ✅ API request
            const { data } = await axios.post(
                `${API}marriage/rightAgeForMarriage`,
                { name, dob: dob.apiDate },
                { headers }
            );

            if (data?.success) {
                // ✅ Navigate only if success
                navigation.navigate('RightAgeResult', { data: data.data });
            } else {
                setError1('Failed to fetch result. Please try again.');
            }

        } catch (error) {
            console.log('Error submitting:', error);
            setError1('Something went wrong. Please try again.');
        }
    };


    return (
        <Wrapper>
            <PremiumText text="Enter your date of birth to find out the best age window for you to get married." />

            <Number_Input
                label="Full Name"
                placeholder="Enter Your Full Name"
                type='text'
                importent={true}
                error={error}
                onChangeNumber={setName}
                value={name}
            />

            <Number_Input
                label="Date of Birth"
                placeholder="DD-MM-YYYY"
                type='dob'
                importent={true}
                max={true}
                error={error1}
                onChangeNumber={setDob}
                value={dob}
            />

            <View style={{ backgroundColor: '#dcebfdff', padding: ms(20), borderRadius: ms(10), borderWidth: 0.5, borderColor: 'blue', marginTop: ms(20) }}>
                <Text style={{ fontSize: fs.m, fontWeight: 500, color: '#1875d1' }}>Analysis includes:</Text>
                {
                    ["Primary recommended marriage ages", "Secondary favorable periods", "Ages to avoid for marriage"].map((ele) => (
                        <View style={{ flexDirection: 'row', alignItems: 'center' }} key={ele}>
                            <Icon color="#1875d1" name="dot-single" size={ms(30)} type="Entypo" />
                            <Text style={{ fontSize: fs.sm, fontWeight: 400, color: '#1875d1' }}>{ele}</Text>
                        </View>
                    ))
                }
            </View>

            <Button text="Discover Marriage Ages" onPress={submit} />
        </Wrapper>
    )
}

export default Input

const styles = StyleSheet.create({})