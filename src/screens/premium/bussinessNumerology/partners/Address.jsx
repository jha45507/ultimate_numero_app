import React, { useState } from "react"
import { StyleSheet, Text, View } from "react-native"
import Wrapper from "../../../Wrapper"
import { Button, PremiumText } from "../../../../common/input"
import { Number_Input } from "../../../../common/Number_Input"
import { fs } from "../../../../common/fontSize"
import { ms } from "react-native-size-matters"
import axios from "axios"
import { API } from '@env'
import { userToken } from "../../../../utils/userToken"
import { Warning } from "../../../../common/UsingChaldeanSystemDisclaimer"

const Address = ({ navigation }) => {
    const [dob, setDob] = useState('');
    const [address, setAddress] = useState('');
    const [errorDob, setErrorDob] = useState('');
    const [errorAddress, setErrorAddress] = useState('');

    const handleSubmit = async () => {
        try {
            if (!dob) return setErrorDob('Please enter your date of birth');
            if (!address) return setErrorAddress('Please enter your business address');

            let headers = await userToken()

            const res = await axios.post(API + 'business/partner/businessAddress', { ownerDob: dob.apiDate, businessAddress: address }, { headers })

            if (res?.data.success) {
                navigation.navigate('WithPartnerAddressResults', { data: res.data.data })
            }

        } catch (error) {
            console.log(error)
        }
    };

    return (
        <Wrapper>
            <PremiumText text="Analyze your business address compatibility with your numerological profile for optimal success and prosperity." />
            {/* <H2 text="Owner Date of Birth" /> */}
            <Number_Input
                type="dob"
                placeholder="DD-MM-YYYY"
                label="Owner Date of Birth"
                importent={true}
                value={dob}
                onChangeNumber={setDob}
                error={errorDob}
                max={true}
            />

            <Number_Input
                type="text"
                placeholder="Enter Your Business Address"
                label="Business Address"
                importent={true}
                value={address}
                onChangeNumber={setAddress}
                error={errorAddress}
            />

            {/* Example Box */}
            <View style={styles.exampleBox}>
                <Text style={styles.exampleTitle}>Example formats:</Text>

                <View style={styles.exampleTags}>
                    {['123 Main St', 'A-45 Business Park', 'B/12 Tower'].map((item, index) => (
                        <Text key={index} style={styles.exampleTag}>
                            {item}
                        </Text>
                    ))}
                </View>

                <Text style={styles.exampleNote}>
                    Enter your business address — we'll automatically extract the numbers for analysis.
                </Text>
            </View>

            <Warning text="Your business address energy affects success, prosperity, and growth. We'll analyze how well it aligns with your personal numerology." />

            <Button text="Analyze Address" onPress={handleSubmit} />
        </Wrapper>
    );
}

export default Address

const styles = StyleSheet.create({
    exampleBox: {
        backgroundColor: '#E8F1FC',
        padding: ms(12),
        borderRadius: ms(10),
        borderWidth: 1,
        borderColor: '#689af8',
        elevation: 2,
        marginTop: ms(15),
    },
    exampleTitle: {
        fontWeight: '700',
        fontSize: fs.m,
        color: '#3B5998',
        lineHeight: 24,
        marginBottom: ms(8),
    },
    exampleTags: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: ms(10),
        marginBottom: ms(10),
    },
    exampleTag: {
        backgroundColor: '#CFE4FF',
        // paddingVertical: ms(6),
        padding: ms(5),
        // borderRadius: ms(6),
        fontSize: fs.sm,
        fontWeight: '600',
        color: '#2B6CB0',
    },
    exampleNote: {
        fontSize: fs.m,
        color: '#795548',
        lineHeight: 22,
        textAlign: 'justify',
    },
});