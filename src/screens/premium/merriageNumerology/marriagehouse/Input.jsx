import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { Button, PremiumText } from '../../../../common/input'
import Wrapper from '../../../Wrapper'
import { Number_Input } from '../../../../common/Number_Input'
import { ms } from 'react-native-size-matters'
import { fs } from '../../../../common/fontSize'
import Icon from '../../../../common/icons'
import { H2 } from '../../../../common/TestTag'
import { userToken } from '../../../../utils/userToken'
import axios from 'axios'
import { API } from '@env'

const Input = ({ navigation }) => {
    const [hDob, setHDob] = useState("");
    const [wDob, setWDob] = useState("");
    const [house, setHouse] = useState("");

    const [error, setError] = useState("");
    const [error1, setError1] = useState("");
    const [error2, setError2] = useState("");

    const submit = async () => {
        if (!hDob) return setError("This Field is Required")
        if (!wDob) return setError1("This Field is Required")
        if (!house) return setError2("This Field is Required")

        try {
            let headers = await userToken()
            const { data } = await axios.post(API + 'marriage/houseNumberAfterMarriage',
                { husbandDob: hDob.apiDate, wifeDob: wDob.apiDate, houseNumber: house },
                { headers }
            )
            if (data?.success) {
                navigation.navigate('MarriageHouseResult', { data: data.data })
            }
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <Wrapper>
            <PremiumText text="Discover if your house number is compatible with your married life. Enter both partners' details to analyze numerological harmony." />

            <H2 text="Husband Details" />
            <Number_Input label="Date of Birth" placeholder="DD-MM-YYYY" type='dob' importent={true} max={true} onChangeNumber={setHDob} value={hDob} error={error} />

            <View style={{ marginVertical: ms(10) }}>
                <H2 text="Wife Details" />
                <Number_Input label="Date of Birth" placeholder="DD-MM-YYYY" type='dob' importent={true} max={true} onChangeNumber={setWDob} value={wDob} error={error1} />
            </View>

            <H2 text="House Details" />
            <Number_Input label="House Number" placeholder="House Number" type='text' importent={true} onChangeNumber={setHouse} value={house} error={error2} />

            {/* Example Box */}
            <View style={styles.exampleBox}>
                <Text style={styles.exampleTitle}>Example formats:</Text>

                <View style={styles.exampleTags}>
                    {['E22', 'A-45', '00B', '#456'].map((item, index) => (
                        <Text key={index} style={styles.exampleTag}>
                            {item}
                        </Text>
                    ))}
                </View>

                <Text style={styles.exampleNote}>
                    Enter your house number in any format - we'll extract the numbers automatically
                </Text>
            </View>

            <Button text="analysis Compatibility" onPress={submit} />
        </Wrapper>
    )
}

export default Input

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