import { StyleSheet, Text, View } from 'react-native'
import React, { useRef, useState } from 'react'
import Wrapper from '../../../Wrapper'
import { Button, PremiumText } from '../../../../common/input'
import { Number_Input } from '../../../../common/Number_Input'
import { Para } from '../../../../common/TestTag'
import { moderateScale, ms, scale } from 'react-native-size-matters'
import Icon from '../../../../common/icons'
import { fs } from '../../../../common/fontSize'
import axios from 'axios'
import { API } from '@env'
import { userToken } from '../../../../utils/userToken'
import { Warning } from '../../../../common/UsingChaldeanSystemDisclaimer'
import { Colors } from '../../../../common/color'

const LogoColor = ({ navigation }) => {
    const [dob, setDob] = useState('')
    const [error, setError] = useState('')
    const dobRef = useRef(null);

    const resetFields = () => {
     setDob('');
     setError('');
     dobRef.current?.blur();
    };  

    const submit = async () => {
        setError('')
        if (!dob || !dob.apiDate) {
            setError('Owner Date of Birth is required')
            return;
        }
        console.log('✔ All validations passed');

        try {
            //if (!dob) return setError('')
            let headers = await userToken()
            const res = await axios.post(API + 'business/businessLogoColor', { ownerDob: dob.apiDate }, { headers })
            if (res?.data.success) {
                resetFields();
                navigation.navigate('LogoColorResults', { data: res.data.data })
            }
        } catch (error) {
            console.log(error)
        }
    }
  
    return (
        <Wrapper>
            <PremiumText text="Discover the most auspicious colors for your brand logo based on your numerological profile for maximum success and positive energy." />
            <Number_Input
                type='dob'
                placeholder="DD-MM-YYYY"
                value={dob}
                onChangeNumber={setDob}
                error={error}
                importent={true}
                label="Owner Date of Birth"
                max={true}
                ref={dobRef}
            />
            <Para style={{ marginVertical: moderateScale(1), fontSize: scale(11) }} text="This helps us calculate your lucky numbers and corresponding colors for your brand" />
            <Warning
                title="About Logo Colors:"
                text={` Your brand logo colors significantly impact customer perception, brand energy, and business success. We'll analyze the most favorable colors based on your personal numerology.`}
                backgroundColor={Colors.bgBlue50}
                borderColor={Colors.borderBlue300}
                titleColor={Colors.textBlue600}
                textColor={Colors.textBlue600}
                iconColor={Colors.textBlue600}

            />
            <Warning
                title="Tip:"
                text={` Choose colors that resonate with your energy for better brand recognition, customer attraction, and business prosperity.`}
                iconName='lightbulb'
                iconType='Foundation'
            />
            {/* <View style={{
                backgroundColor: '#cce4f8ff',
                padding: ms(10),
                borderRadius: ms(5),
                marginBottom: ms(20),

                borderWidth: 1,
                borderColor: '#689af8ff',
                elevation: 2
            }}>
                <Text style={{
                    fontSize: fs.m,
                    color: '#795548',
                    lineHeight: 25,
                    textAlign: 'justify',
                }}>
                    <Text style={{ fontWeight: 'bold' }}>ⓘ About Logo Colors:</Text>{' '}
                    Your brand logo colors significantly impact customer perception, brand energy, and business success. We'll analyze the most favorable colors based on your personal numerology.
                </Text>
            </View>

            <View style={{
                backgroundColor: '#fffdecff', // light yellow
                padding: ms(15),
                borderRadius: ms(10),
                borderWidth: 0.5,
                borderColor: '#FBC02D', // darker yellow border
                elevation: 2,
            }}>
                <View
                    style={{
                        flexDirection: 'row',
                        alignItems: 'center'
                    }}
                >
                    <Icon color="#d1d416ff" name="lightbulb" size={ms(30)} type="Foundation" />
                    <Text
                        style={{
                            fontSize: scale(14),
                            color: '#795548', // brown text for contrast
                            lineHeight: 25,
                            textAlign: 'justify',
                        }}
                    >
                        <Text style={{ fontWeight: 'bold' }}> Tip:</Text>
                    </Text>
                </View>
                <Text
                    style={{
                        fontSize: fs.m,
                        lineHeight: 25,
                        textAlign: 'justify',
                    }}
                >
                    Choose colors that resonate with your energy for better brand recognition, customer attraction, and business prosperity.
                </Text>
            </View> */}

            <Button text="Discover Lucky Colors" onPress={submit} />
        </Wrapper>
    )
}

export default LogoColor

const styles = StyleSheet.create({})