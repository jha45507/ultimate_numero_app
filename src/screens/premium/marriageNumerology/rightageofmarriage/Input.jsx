import { StyleSheet, Text, View } from 'react-native'
import React, { useRef, useState } from 'react'
import { Button, PremiumText } from '../../../../common/input'
import Wrapper from '../../../Wrapper'
import { Number_Input } from '../../../../common/Number_Input'
import { ms } from 'react-native-size-matters'
import { fs } from '../../../../common/fontSize'
import Icon from '../../../../common/icons'
import { userToken } from '../../../../utils/userToken'
import axios from 'axios'
import { API } from '@env'
import { Colors } from '../../../../common/color'
import CommonBox from '../../../../common/commonBox'

const Input = ({ navigation }) => {
    const [name, setName] = useState('')
    const [dob, setDob] = useState('')
    const [errorDob, setErrorDob] = useState('');
    const [errorName, setErrorName] = useState('');
    const dobRef = useRef(null);
    const nameRef = useRef(null);
    const [loading, setLoading] = useState(false);

    const validateFullName = (value, min = 2, max = 100) => {
    const regex = new RegExp(`^[a-zA-Z\\s]{${min},${max}}$`);
    return regex.test(value.trim());
    };


    const submit = async () => {
        if (loading) return;
        // Reset previous errors
        setErrorName('');
        setErrorDob('');

        // ✅ Validate name
        if (!name || name.trim() === '') {
            return setErrorName('Name is required');
        }
        if (!validateFullName(name)) {
            return setErrorName('Name must contain only letters and spaces (2-100 characters)');
        }

        // ✅ Validate DOB
        if (!dob || !dob.apiDate) {
            return setErrorDob('Date of birth is required');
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
            return setErrorDob('You must be at least 18 years old for marriage analysis');
        }

        const payload = {
        name: name.replace(/\s+/g, ' ').trim(),
        dob: dob.apiDate,
        };

        try {
            setLoading(true);
            // ✅ Get user token (assuming function returns headers)
            const headers = await userToken();

            // ✅ API request
            const { data } = await axios.post(
                `${API}marriage/rightAgeForMarriage`,
                payload,
                { headers }
            );

            if (data?.success) {
                setName('');
                setDob('');
                setErrorDob('');
                setErrorName('');

                dobRef.current?.blur();
                nameRef.current?.blur();
                // ✅ Navigate only if success
                navigation.navigate('RightAgeResult', { data: data.data });
            } else {
                setErrorDob('Failed to fetch result. Please try again.');
            }

        } catch (error) {
            console.log('Error submitting:', error);
            setErrorDob('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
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
                error={errorName}
                onChangeNumber={(v) => {
                const clean = v.replace(/[^a-zA-Z\s]/g, '');
                setName(clean);
                }}
                //onChangeNumber={setName}
                value={name}
                ref= {nameRef}
            />
            <Number_Input
                label="Date of Birth"
                placeholder="DD-MM-YYYY"
                type='dob'
                importent={true}
                max={true}
                error={errorDob}
                onChangeNumber={setDob}
                value={dob}
                ref= {dobRef}
            />
             <CommonBox titleColor={Colors.textBlue600} containerStyle={{paddingVertical: ms(10),}} heading={"Analysis includes:"} backgroundColor={Colors.bgBlue50} borderColor={Colors.borderBlue300}>
                {
                    ["Recommended marriage ages","Ages to avoid for marriage"].map((ele) => (
                        <View style={{ flexDirection: 'row', alignItems: 'center' }} key={ele}>
                            <Icon color="#1875d1" name="dot-single" size={ms(30)} type="Entypo" />
                            <Text style={{ fontSize: fs.sm, fontWeight: "400", color: '#1875d1' }}>{ele}</Text>
                        </View>
                    ))
                }
            </CommonBox>
            <Button text="Discover My Marriage Ages" onPress={submit} loading={loading} disabled={loading} />
        </Wrapper>
    )
}

export default Input