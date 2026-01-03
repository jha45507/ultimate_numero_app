import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useRef, useState } from 'react'
import { Button, PremiumText } from '../../../../common/input'
import Wrapper from '../../../Wrapper'
import { Number_Input } from '../../../../common/Number_Input'
import { moderateScale, ms, scale } from 'react-native-size-matters'
import { fs } from '../../../../common/fontSize'
import Icon from '../../../../common/icons'
import { API } from '@env'
import axios from 'axios'
import { userToken } from '../../../../utils/userToken'
import { Colors } from '../../../../common/color'
import { Para } from '../../../../common/TestTag'

const Input = ({ navigation }) => {

    const [dob, setDob] = useState('');
    const [dobList, setDobList] = useState(['']); // ✅ renamed dob1 → dobList for clarity

    // const [error, setError] = useState('');
    // const [error1, setError1] = useState('');

    const [dobError, setDobError] = useState('');
    const [dateErrors, setDateErrors] = useState(['']);


    const dobRef = useRef(null);
    const listRefs = useRef([]);

    const resetFields = () => {
     setDob('');
     setDobList(['']);
     setDobError('');
     setDateErrors(['']);
     dobRef.current?.blur();
     listRefs.current?.forEach(ref => ref?.blur());
    };


    const handleDateChange = (index, value) => {
        const updated = [...dobList];
        updated[index] = value;
        setDobList(updated);

        // ---- INDIVIDUAL ERROR HANDLING ----
        const err = [...dateErrors];

        if (index === 0) {
            err[0] = !value?.apiDate ? 'Meeting date is required' : '';
        } else {
            err[index] = !value?.apiDate ? 'Meeting date is required' : '';
        }

        setDateErrors(err);
    };

    const addDateField = () => {
        if (dobList.length < 5) {
            setDobList([...dobList, '']);
            setDateErrors([...dateErrors, '']);
        }
    };

    const removeDateField = (index) => {
        if (dobList.length > 1) {
            const updatedDates = [...dobList];
            const updatedErrors = [...dateErrors];

            updatedDates.splice(index, 1);
            updatedErrors.splice(index, 1);

            setDobList(updatedDates);
            setDateErrors(updatedErrors);
        }
    };

    const submit = async () => {
        console.log('---- VALIDATION START ----');

        setDobError('');
        setDateErrors([...dateErrors]);

        // ✅ DOB VALIDATION
        if (!dob || !dob.apiDate) {
            setDobError('Date of Birth is required');
            return;
        }

        // ✅ FILTER FILLED DATES
        const filledDates = dobList
            .map(d => d?.apiDate)
            .filter(d => d);

        // ✅ AT LEAST ONE DATE REQUIRED
        if (filledDates.length === 0) {
            const err = [...dateErrors];
            err[0] = 'Meeting date is required';
            setDateErrors(err);
            return;
        }

        // ✅ CHECK EACH DATE
        let hasError = false;
        const err = [...dateErrors];

        dobList.forEach((date, index) => {
            if (!date || !date.apiDate) {
                err[index] = 'Meeting date is required';
                hasError = true;
            }
        });

        setDateErrors(err);
        if (hasError) return;

        console.log('All validations passed');

        const payload = {
            dob: dob.apiDate,
            meetingDates: filledDates,
        };

        console.log('📦 API PAYLOAD:', JSON.stringify(payload, null, 2));

        try {
            const headers = await userToken();
            const { data } = await axios.post(
                `${API}marriage/meetingDate`,
                payload,
                { headers }
            );

            if (data?.success) {
                resetFields();
                navigation.navigate('MeetingDateResult', { data: data?.data });
            }
        } catch (err) {
            console.log(err);
        }
    };

    // const handleDateChange = (index, value) => {
    //     const updated = [...dobList];
    //     updated[index] = value;
    //     setDobList(updated);
    // };
    

    // const addDateField = () => {
    //     if (dobList.length < 5) setDobList([...dobList, '']); // ✅ up to 5 launch dates
    // };

    // const removeDateField = (index) => {
    //     if (dobList.length > 1) {
    //         const updated = [...dobList];
    //         updated.splice(index, 1);
    //         setDobList(updated);
    //     }
    // };

    // const submit = async () => {
    //     setError('');
    //     setError1('');

    //     if (!dob) return setError("This field is required");
    //     if (dobList.length < 1) return setError1("This field is required");

    //     try {
    //         const formattedPartners = dobList.map((p) => (p.apiDate));

    //         const headers = await userToken();
    //         const { data } = await axios.post(`${API}marriage/meetingDate`, { dob: dob?.apiDate, meetingDates: formattedPartners }, { headers });

    //         if (data?.success) {
    //             navigation.navigate('MeetingDateResult', { data: data?.data })
    //         }
    //     } catch (err) {
    //         console.log(err);
    //         setError1("Something went wrong. Please try again.");
    //     }
    // };

    return (
        <Wrapper>
            <PremiumText text="Find the most auspicious dates for your important meetings based on your numerological profile." />

            <Number_Input ref={dobRef} label="Your Date of Birth" placeholder="DD-MM-YYYY" type='dob' importent={true} max={true} onChangeNumber={setDob} value={dob} error={dobError} />
            <Para style={{marginVertical: moderateScale(0), fontSize: scale(12),textAlign:'left' }}
                         text="Your birth date for numerological calculations"
                         />
            {dobList.map((date, index) => (
                <View key={index} style={styles.nameRow}>
                    <Number_Input
                        //label="Potential Meeting Dates (up to 5)"
                        label={index === 0 ? 'Potential Meeting Dates (up to 5)' : ''}
                        placeholder="DD-MM-YYYY"
                        type='dob'
                        importent={true}
                        // max={true}
                        onChangeNumber={(value) => handleDateChange(index, value)}
                        value={date}
                        error={dateErrors[index]}
                        //error={error1}
                        style={{ flex: 1 }}
                        ref={el => (listRefs.current[index] = el)}
                    />

                    {dobList.length > 1 && (
                        <TouchableOpacity
                            onPress={() => removeDateField(index)}
                            style={{
                            position: 'absolute',
                            right: ms(5),
                            top: index === 0 ? ms(25) : ms(-10),
                            }}
                            //style={styles.deleteBtn}
                        >
                            <Text style={styles.deleteText}>Delete</Text>
                        </TouchableOpacity>
                    )}
                </View>
            ))}
            {dobList.length < 5 && (
             <>
                <TouchableOpacity
                    onPress={addDateField}
                    style={styles.addBtn}
                    // style={[styles.addBtn, { backgroundColor: dobList.length >= 5 ? "#d6d6d6" : "#f0f0f0" }]}
                    // disabled={dobList.length >= 5}
                >
                    <Text style={styles.addBtnText}>+ Add Another Date</Text>
                </TouchableOpacity>
                <Para style={{marginVertical: moderateScale(10), fontSize: scale(12),textAlign:'center', }}
                text="Add multiple potential meeting dates to find the best options"
                />
             </>
            )}
           

            <View style={{ backgroundColor: Colors.bgBlue50, padding: ms(20), borderRadius: ms(10), borderWidth: 0.5, borderColor:Colors.borderBlue300, marginTop: ms(20) }}>
                <Text style={{ fontSize: fs.m, fontWeight: 500, color: '#1875d1' }}>What You'll Get:</Text>
                {
                    ["Compatibility rating for each date", "Best recommended dates from your list", "Alternative auspicious dates if needed", "Best time of day for your meeting"].map((ele) => (
                        <View style={{ flexDirection: 'row', alignItems: 'center' }} key={ele}>
                            <Icon color="#1875d1" name="dot-single" size={ms(30)} type="Entypo" />
                            <Text style={{ fontSize: fs.sm, fontWeight: 400, color: '#1875d1' }}>{ele}</Text>
                        </View>
                    ))
                }
            </View>

            <Button text="Find Lucky Meeting Dates" onPress={submit} />
        </Wrapper>
    )
}

export default Input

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
    deleteBtn: {
        position: 'absolute',
        right: ms(10),
        top: ms(25),
    },
    deleteText: {
        color: 'red',
        fontSize: moderateScale(12),
        fontWeight: 'bold',
    },
    nameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: moderateScale(10),
        position: 'relative',
    },
});