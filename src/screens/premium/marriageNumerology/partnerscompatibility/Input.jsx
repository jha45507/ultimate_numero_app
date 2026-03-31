import { StyleSheet, Text, View } from 'react-native'
import React, { useRef, useState } from 'react'
import { Button, PremiumText } from '../../../../common/input'
import Wrapper from '../../../Wrapper'
import { Number_Input } from '../../../../common/Number_Input'
import { ms } from 'react-native-size-matters'
import { fs } from '../../../../common/fontSize'
import Icon from '../../../../common/icons'
import { H2 } from '../../../../common/TestTag'
import { API } from "@env"
import axios from 'axios'
import { userToken } from '../../../../utils/userToken'
import { Colors } from '../../../../common/color'
import CommonBox from '../../../../common/commonBox'

const Input = ({ navigation }) => {
    const [boyName, setBoyName] = useState('')
    const [error, setError] = useState('')
    const [boyDob, setBoyDob] = useState('')
    const [error1, setError1] = useState('')
    const [loading, setLoading] = useState(false);

    const [girlName, setGirlName] = useState('')
    const [error2, setError2] = useState('')
    const [girlDob, setGirlDob] = useState('')
    const [error3, setError3] = useState('')

    const boyDobRef = useRef(null);
    const boyNameRef = useRef(null);
    const girlDobRef = useRef(null);
    const girlNameRef = useRef(null);

      const resetFields = () => {
        setBoyName('');
        setBoyDob('');
        setGirlName('');
        setGirlDob('');
        boyDobRef.current?.blur();
        boyNameRef.current?.blur();
        girlDobRef.current?.blur();
        girlNameRef.current?.blur();
      }
    
    const validateFullName = (value, min = 2, max = 100) => {
        const regex = new RegExp(`^[a-zA-Z\\s]{${min},${max}}$`);
        return regex.test(value.trim());
    };
  
    const submit = async () => {
        if (loading) return;
        setError('');
        setError1('');
        setError2('');
        setError3('');

        // if (!boyName || boyName.trim() === '') return setError("Name is Required")
        if (!boyName || !boyName.trim()) {return setError('Full Name is required');}
        if (!validateFullName(boyName)) {return setError('Name must contain only letters and spaces (2-100 characters)');}
        if (!boyDob || !boyDob.apiDate) return setError1("Date of birth is Required")
        // if (!girlName || girlName.trim() === '') return setError2("Name is Required")
        if (!girlName || !girlName.trim()) {return setError2('Full Name is required');}
        if (!validateFullName(girlName)) {return setError2('Name must contain only letters and spaces (2-100 characters)');}
        if (!girlDob || !girlDob.apiDate) return setError3("Date of birth is Required")

        const payload = {
            boyName: boyName.replace(/\s+/g, ' ').trim(),
            boyDOB: boyDob.apiDate,
            girlName: girlName.replace(/\s+/g, ' ').trim(),
            girlDOB: girlDob.apiDate
        };

        console.log("Sending-Payload",payload)
        try {
            setLoading(true);
            let headers = await userToken();
            const { data } = await axios.post(API + 'marriage/relationshipCompatibility',
                payload,
                // { boyName, boyDOB: boyDob.apiDate, girlName, girlDOB: girlDob.apiDate },
                { headers }
            )
            if (data?.success) {
                resetFields();
                navigation.navigate('CompatibilityResult', { data: data?.data })
            }
        } catch (error) {
            console.log(error)
        } finally {
        setLoading(false);
    }
    }

    return (
        <Wrapper>
            <PremiumText text="Discover the numerological compatibility between you and your partner based on names and birth dates." />

            <H2 text="Boy's Details" />
            <Number_Input
                label="Full Name"
                placeholder="Enter Your Full Name"
                type='text'
                importent={true}
                value={boyName}
                onChangeNumber={(v) => {
                const clean = v.replace(/[^a-zA-Z\s]/g, '');
                setBoyName(clean);
                }}
                //onChangeNumber={setBoyName}
                error={error}
                ref={boyNameRef}

            />
            <Number_Input
                label="Date of Birth"
                placeholder="DD-MM-YYYY"
                type='dob'
                importent={true}
                max={true}
                error={error1}
                value={boyDob}
                onChangeNumber={setBoyDob}
                ref={boyDobRef}
            />

            <H2 text="Girl's Details" style={{ marginTop: 30 }} />
            <Number_Input
                label="Full Name"
                placeholder="Enter Your Full Name"
                type='text'
                importent={true}
                error={error2}
                onChangeNumber={(v) => {
                const clean = v.replace(/[^a-zA-Z\s]/g, '');
                setGirlName(clean);
                }}
                //onChangeNumber={setGirlName}
                value={girlName}
                ref={girlNameRef}
            />
            <Number_Input
                label="Date of Birth"
                placeholder="DD-MM-YYYY"
                type='dob'
                importent={true}
                max={true}
                error={error3}
                value={girlDob}
                onChangeNumber={setGirlDob}
                ref={girlDobRef}
            />

            <CommonBox titleColor={Colors.textBlue600} containerStyle={{paddingVertical: ms(10),}} heading={"Compatibility analysis includes:"} backgroundColor={Colors.bgBlue50} borderColor={Colors.borderBlue300}>
                {
                    ["Overall compatibility score and analysis", "Individual numerological profiles", "name and date compatibility breakdown", "Relationship strengths and challenges", "Best dates for marriage and important events"].map((ele) => (
                        <View style={{ flexDirection: 'row', alignItems: 'center' }} key={ele}>
                            <Icon color="#1875d1" name="dot-single" size={ms(30)} type="Entypo" />
                            <Text style={{ fontSize: fs.sm, fontWeight: 400, color: Colors.textBlue600 }}>{ele}</Text>
                        </View>
                    ))
                }
            </CommonBox>

            <Button text="Check Compatibility" onPress={submit} loading={loading} disabled={loading} />
        </Wrapper>
    )
}
export default Input