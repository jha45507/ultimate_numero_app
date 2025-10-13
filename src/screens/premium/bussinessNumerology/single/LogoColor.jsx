import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import Wrapper from '../../../Wrapper'
import { Button, PremiumText } from '../../../../common/input'
import { Number_Input } from '../../../../common/Number_Input'
import { Para } from '../../../../common/TestTag'
import { ms, scale } from 'react-native-size-matters'
import Icon from '../../../../common/icons'
import { fs } from '../../../../common/fontSize'

const LogoColor = () => {
    const [dob, setDob] = useState()
    const [error, setError] = useState()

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
            />
            <Para text="This helps us calculate your lucky numbers and corresponding colors for your brand" />

            <View style={{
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
            </View>

            <Button text="Discover Lucky Colors" />
        </Wrapper>
    )
}

export default LogoColor

const styles = StyleSheet.create({})