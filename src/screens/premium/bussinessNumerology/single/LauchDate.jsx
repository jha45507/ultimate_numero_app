import { StyleSheet } from 'react-native'
import React, { useState } from 'react'
import Wrapper from '../../../Wrapper'
import { Button, PremiumText } from '../../../../common/input'
import { Number_Input } from '../../../../common/Number_Input'

const LauchDate = () => {
    const [dob, setDob] = useState()
    const [dob1, setDob1] = useState()

    const [error, setError] = useState()
    const [error1, setError1] = useState()

    return (
        <Wrapper>
            <PremiumText text="Find the most auspicious dates to launch your business based on your numerological profile." />
            <Number_Input
                label="Your Date of Birth"
                importent={true}
                placeholder="DD-MM-YYYY"
                onChangeNumber={setDob}
                value={dob}
                type='dob'
                error={error}
            />

            <Number_Input
                label="Potential Business Launch Dates (up to 5)"
                importent={true}
                placeholder="DD-MM-YYYY"
                onChangeNumber={setDob1}
                value={dob1}
                type='dob'
                error={error1}
            />

            <Button text="Find Lucky Dates" />
        </Wrapper>
    )
}

export default LauchDate

const styles = StyleSheet.create({})