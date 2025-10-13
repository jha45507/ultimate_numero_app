import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import Wrapper from '../../../Wrapper'
import { Button, PremiumText } from '../../../../common/input'
import { RightResult } from '../../../../common/UsingChaldeanSystemDisclaimer'
import { H2, Para } from '../../../../common/TestTag'
import { Number_Input } from '../../../../common/Number_Input'

const BrandName = () => {
    const [name, setName] = useState()
    const [dob, setDob] = useState()
    const [BrandName, setBrandName] = useState()

    const [error, setError] = useState()
    const [error1, setError1] = useState()
    const [error2, setError2] = useState()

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
                />
                <Number_Input
                    label="Brand Name"
                    type='text'
                    placeholder="Enter brand name"
                    importent={true}
                    value={BrandName}
                    onChangeNumber={setBrandName}
                    error={error2}
                />

                <View>
                    <Para text="You can add up to 5 brand names for comparison. Enter the exact brand names as you plan to use them." />
                </View>
            </View>

            <RightResult text1="Your business name carries a specific vibration that can influence your business success, brand strength, and public response. The right alignment between your personal numbers and business name can support smoother growth and long-term achievements." />

            <Button text="Check  Comapatibility" />
        </Wrapper>
    )
}

export default BrandName

const styles = StyleSheet.create({})