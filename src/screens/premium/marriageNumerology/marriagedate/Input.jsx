import { StyleSheet, Text, View } from 'react-native'
import React, { useRef, useState } from 'react'
import { Button, PremiumText } from '../../../../common/input'
import Wrapper from '../../../Wrapper'
import { Number_Input } from '../../../../common/Number_Input'
import { moderateScale, ms, scale } from 'react-native-size-matters'
import { fs } from '../../../../common/fontSize'
import Icon from '../../../../common/icons'
import { Warning } from '../../../../common/UsingChaldeanSystemDisclaimer'
import { API } from "@env"
import axios from 'axios'
import { userToken } from '../../../../utils/userToken'
import { Para } from '../../../../common/TestTag'

const Input = ({ navigation }) => {
    const [dob, setDob] = useState()
    const [dob1, setDob1] = useState()
    const [dob2, setDob2] = useState()
    const [loading, setLoading] = useState(false);

    const [error, setError] = useState()
    const [error1, setError1] = useState()
    const [error2, setError2] = useState()

    const dobRef = useRef(null);
    const dob1Ref = useRef(null);
    const dob2Ref = useRef(null);

    const resetFields = () => {
        setDob('');
        setDob1('');
        setDob2('');
        dobRef.current?.blur();
        dob1Ref.current?.blur();
        dob2Ref.current?.blur();
      }

    const submit = async () => {
        if (loading) return;
        setError('');
        setError1('');
        setError2('');

        if (!dob || !dob.apiDate) return setError('Bride date of birth is Required')
        if (!dob1 || !dob1.apiDate) return setError1('Groom date of birth is Required')
        if (!dob2 || !dob2.apiDate) return setError2('Intended marriage date is Required')
        
        const payload = {
        brideDOB: dob.apiDate,
        groomDOB: dob1.apiDate,
        marriageDate: dob2.apiDate
        };

        console.log("Sending-Payload",payload)
        try {
            setLoading(true);
            let headers = await userToken();
            const { data } = await axios.post(API + 'marriage/marriageDate',
                //{ brideDOB: dob.apiDate, groomDOB: dob1.apiDate, marriageDate: dob2.apiDate },
                payload,
                { headers }
            )
            if (data?.success) {
                resetFields();
                // ✅ Navigate only if success
                navigation.navigate('MarriageDateResult', { data: data.data });
            }
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false);
        }
    }

    return (
        <Wrapper>
            <PremiumText text="Find the most auspicious date for your marriage based on both partners' numerological compatibility." />

            <Number_Input
                label="Bride's Date of Birth"
                placeholder="DD-MM-YYYY"
                type='dob'
                importent={true}
                max={true}
                value={dob}
                onChangeNumber={setDob}
                error={error}
                ref={dobRef}
            />
            <Para style={{marginVertical: moderateScale(0), fontSize: scale(12),textAlign:'left' }}
             text="Bride's birth date for compatibility calculation"
             />

            <Number_Input
                label="Groom's Date of Birth"
                placeholder="DD-MM-YYYY"
                type='dob'
                importent={true}
                max={true}
                value={dob1}
                onChangeNumber={setDob1}
                error={error1}
                ref={dob1Ref}
            />
            <Para style={{marginVertical: moderateScale(0), fontSize: scale(12),textAlign:'left' }}
             text="Groom's birth date for compatibility calculation"
             />


            <Number_Input
                label="Intended Marriage Date"
                placeholder="DD-MM-YYYY"
                type='dob'
                importent={true}
                // max={true}
                value={dob2}
                onChangeNumber={setDob2}
                error={error2}
                ref={dob2Ref}
            />
            <Para style={{marginVertical: moderateScale(0), fontSize: scale(12),textAlign:'left' }}
             text="Your planned marriage date for analysis"
             />

            <View style={{ backgroundColor: '#fce4ec', padding: ms(20), borderRadius: ms(10), borderWidth: 0.5, borderColor: '#fce4ec', marginTop: ms(20) }}>
                <Text style={{ fontSize: fs.m, fontWeight: 500, color: '#ad1457' }}>What You'll Get:</Text>
                {
                    ["Compatibility analysis of your chosen date", "Alternative auspicious dates if needed", "Best time and guidelines for the ceremony",].map((ele) => (
                        <View style={{ flexDirection: 'row', alignItems: 'center' }} key={ele}>
                            <Icon color="#ad1457" name="dot-single" size={ms(30)} type="Entypo" />
                            <Text style={{ fontSize: fs.sm, fontWeight: '500', color: '#ad1457' }}>{ele}</Text>
                        </View>
                    ))
                }
            </View>

            <Warning text=" This analysis considers both partners' numerological profiles to find the most harmonious date for your union." />

            <Button text="Analyze Marriage Date" onPress={submit} loading={loading} disabled={loading} />
        </Wrapper>
    )
}

export default Input