import { StyleSheet, Text, ToastAndroid, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import Wrapper from '../../../Wrapper'
import { Button, PremiumText } from '../../../../common/input'
import { RightResult } from '../../../../common/UsingChaldeanSystemDisclaimer'
import { H2, Para } from '../../../../common/TestTag'
import { Number_Input } from '../../../../common/Number_Input'
import { fs } from '../../../../common/fontSize'
import { moderateScale, ms } from 'react-native-size-matters'
import axios from 'axios'
import { API } from '@env'
import { userToken } from '../../../../utils/userToken'

const BrandName = ({ navigation }) => {
    const [name, setName] = useState()
    const [dob, setDob] = useState()
    const [brandName, setBrandName] = useState([''])

    const [error, setError] = useState()
    const [error1, setError1] = useState()
    const [error2, setError2] = useState()

    // ✅ Validate only letters and spaces
    const handleNameChange = (index, value) => {
        const regex = /^[a-zA-Z\s]*$/;
        if (!regex.test(value)) {
            ToastAndroid.show(
                'Please enter a valid name (letters and spaces only).',
                ToastAndroid.SHORT
            );
            return;
        }

        const updated = [...brandName];
        updated[index] = value;
        setBrandName(updated);
    };

    const addNameField = () => {
        if (brandName.length < 10) setBrandName([...brandName, '']);
    };

    const removeNameField = (index) => {
        if (brandName.length > 1) {
            const updated = [...brandName];
            updated.splice(index, 1);
            setBrandName(updated);
        }
    };

    const submit = async () => {
        try {
            if (!name) return setError('Full Name Required')
            if (!dob) return setError1('Date of Birth Required')
            if (!brandName) return setError2('BrandName Required')

            // Validate brand names
            const validBrandNames = brandName.filter(name => name.trim());
            if (validBrandNames.length === 0) {
                return setError('BrandName Required')
            }

            let headers = await userToken()

            const res = await axios.post(API + "business/brandNameCompatible",
                { ownerName: name, ownerDateOfBirth: dob?.apiDate, brandNames: brandName },
                { headers }
            )

            if (res?.data.success) {
                navigation.navigate('BrandNameResults', { data: res.data.data })
            }

        } catch (error) {
            console.log(error)
        }
    }

    return (
        <Wrapper>
            <PremiumText text="Discover how compatible your brand names are with the owner and partners based on numerological analysis." />

            <View>
                <H2 text="Owner Details" />
                <Number_Input
                    type='text'
                    placeholder="Enter Your Full Name"
                    label="Full Name"
                    importent={true}
                    value={name}
                    onChangeNumber={setName}
                    error={error}
                />
                <Number_Input
                    type='dob'
                    placeholder="DD-MM-YYYY"
                    label="Date Of Birth"
                    importent={true}
                    value={dob}
                    onChangeNumber={setDob}
                    error={error1}
                    max={true}
                />

                {brandName.map((name, index) => (
                    <View key={index} style={styles.nameRow}>
                        <Number_Input
                            label={`Brand Name ${index + 1}`}
                            type='text'
                            placeholder="Enter brand name"
                            importent={true}
                            value={brandName}
                            onChangeNumber={(value) => handleNameChange(index, value)}
                            error={error2}
                            style={{ flex: 1 }}
                        />

                        <View style={{ position: 'absolute', right: ms(5), top: ms(25) }}>
                            {brandName.length > 1 && (
                                <TouchableOpacity onPress={() => removeNameField(index)}>
                                    <Text style={{ color: 'red', fontSize: fs.s, fontWeight: 'bold' }}>Delete</Text>
                                </TouchableOpacity>
                            )}
                        </View>
                    </View>
                ))}

                {brandName.length < 10 && (
                    <TouchableOpacity
                        onPress={addNameField}
                        style={[styles.addBtn, { backgroundColor: brandName.length >= 5 ? "#d6d6d6" : "#f0f0f0" }]}
                        disabled={brandName.length >= 5}
                    >
                        <Text style={styles.addBtnText}>+ Add Another Name</Text>
                    </TouchableOpacity>
                )}

                <View>
                    <Para text="You can add up to 5 brand names for comparison. Enter the exact brand names as you plan to use them." />
                </View>
            </View>

            <RightResult text1="Your business name carries a specific vibration that can influence your business success, brand strength, and public response. The right alignment between your personal numbers and business name can support smoother growth and long-term achievements." />

            <Button text="Check  Comapatibility" onPress={submit} />
        </Wrapper>
    )
}

export default BrandName

const styles = StyleSheet.create({
    addBtn: {
        backgroundColor: '#f0f0f0',
        padding: moderateScale(10),
        borderRadius: 8,
        alignItems: 'center',
        marginTop: moderateScale(10),
    },
    addBtnText: {
        color: '#333',
        fontWeight: '500',
    },
    nameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: moderateScale(10),
        position: 'relative'
    },
})