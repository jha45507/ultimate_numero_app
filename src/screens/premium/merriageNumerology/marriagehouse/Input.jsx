import { StyleSheet, Text, View } from 'react-native'
import React, { useRef, useState } from 'react'
import { Button, PremiumText } from '../../../../common/input'
import Wrapper from '../../../Wrapper'
import { Number_Input } from '../../../../common/Number_Input'
import { moderateScale, ms } from 'react-native-size-matters'
import { fs } from '../../../../common/fontSize'
import Icon from '../../../../common/icons'
import { H2 } from '../../../../common/TestTag'
import { userToken } from '../../../../utils/userToken'
import axios from 'axios'
import { API } from '@env'
import { Colors } from '../../../../common/color'
import DropDownPicker from 'react-native-dropdown-picker'
import { Styles } from '../../../../styles/styles'

const Input = ({ navigation }) => {
    const [hDob, setHDob] = useState("");
    const [wDob, setWDob] = useState("");
    const [house, setHouse] = useState("");
    const [selectedOption, setSelectedOption] = useState(null);
    const [open, setOpen] = useState(false);
    const [error, setError] = useState("");
    const [error1, setError1] = useState("");
    const [error2, setError2] = useState("");
    const [error3, setError3] = useState("");


    const hDobRef = useRef(null);
    const wDobRef = useRef(null);
    const houseRef = useRef(null);

    const [items, setItems] = useState([
        //{ label: 'Select Housing Status', value: '' },
        { label: 'Owned', value: 'Owned' },
        { label: 'Rented', value: 'Rented' },
    ]);


    const resetFields = () => {
        setHDob('');
        setWDob('');
        setHouse('');
        setSelectedOption(null);
        hDobRef.current?.blur();
        wDobRef.current?.blur();
        houseRef.current?.blur();
    }

    const submit = async () => {
        setError('');
        setError1('');
        setError2('');
        setError3('');

        if (!hDob || !hDob.apiDate) return setError("Date of birthis Required");
        if (!wDob || !wDob.apiDate) return setError1("Date of birth is Required");
        if (!house || house.trim() === '') return setError2("House Number is Required");
        if (!selectedOption) return setError3('Housing status is required');


        const payload = { 
            husbandDob: hDob.apiDate,
            wifeDob: wDob.apiDate,
            houseNumber: house.replace(/\s+/g, ' ').trim(),
            housingStatus: selectedOption,
        };
         console.log("Sending-Payload",payload)
        try {
            let headers = await userToken()
            const { data } = await axios.post(API + 'marriage/houseNumberAfterMarriage',
                //{ husbandDob: hDob.apiDate, wifeDob: wDob.apiDate, houseNumber: house },
                payload,
                { headers }
            )
            if (data?.success) {
                resetFields();
                navigation.navigate('MarriageHouseResult', { data: data?.data,housingStatus: selectedOption, })
            }
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <Wrapper>
            <PremiumText text="Discover if your house number is compatible with your married life. Enter both partners' details to analyze numerological harmony." />

            <H2 text="Husband Details" />
            <Number_Input ref={hDobRef} label="Date of Birth" placeholder="DD-MM-YYYY" type='dob' importent={true} max={true} onChangeNumber={setHDob} value={hDob} error={error} />

            <View style={{ marginVertical: ms(10) }}>
                <H2 text="Wife Details" />
                <Number_Input ref={wDobRef}  label="Date of Birth" placeholder="DD-MM-YYYY" type='dob' importent={true} max={true} onChangeNumber={setWDob} value={wDob} error={error1} />
            </View>

            <H2 text="House Details" />
            <Number_Input ref={houseRef} label="House Number" placeholder="e.g., E22, A-45, 008, B/12, #456" type='text' importent={true} onChangeNumber={setHouse} value={house} error={error2} />

             <>
                <H2
                text={`Housing Status`}
                style={{ color: Colors.labelColor, paddingTop: ms(20) }}
                />

                <View style={[styles.dropdownWrapper, { zIndex: 1000 }]}>
                <DropDownPicker
                    open={open}
                    value={selectedOption}
                    items={items}
                    setOpen={setOpen}
                    setValue={setSelectedOption}
                    setItems={setItems}
                    placeholder={`Selecting Housing Status`}
                    style={styles.dropdown}
                    dropDownContainerStyle={styles.dropDownContainer}
                    textStyle={styles.text}
                    listMode="SCROLLVIEW"
                />
                </View>
                {error3 ? (
                <Text style={{ color: Colors.textRed700, marginTop: ms(5) }}>
                    {error3}
                </Text>
                ) : null}

            </>
            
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

            <Button text="Analyze House Compatibility" onPress={submit} />
        </Wrapper>
    )
}

export default Input

const styles = StyleSheet.create({
    exampleBox: {
        backgroundColor: Colors.bgBlue50,
        padding: ms(12),
        borderRadius: ms(10),
        borderWidth: 1,
        borderColor: Colors.borderBlue300,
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
        color: Colors.textBlue700,
        lineHeight: 22,
        textAlign: 'justify',
    },
    dropdownWrapper: {
        width: '100%',
        marginTop: ms(12),
      },
      dropdown: {
        borderColor: '#D1D5DB', // gray-300
        borderRadius: 8,
        paddingHorizontal: 8,
        backgroundColor: '#fff',
        height: moderateScale(44),
      },
      dropDownContainer: {
        borderColor: '#D1D5DB',
        borderRadius: 8,
        backgroundColor: '#fff',
      },
      text: {
        fontSize: 14,
        color: Colors.text,
      },
});