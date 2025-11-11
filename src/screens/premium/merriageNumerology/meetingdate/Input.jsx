import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { Button, PremiumText } from '../../../../common/input'
import Wrapper from '../../../Wrapper'
import { Number_Input } from '../../../../common/Number_Input'
import { moderateScale, ms } from 'react-native-size-matters'
import { fs } from '../../../../common/fontSize'
import Icon from '../../../../common/icons'
import { API } from '@env'
import axios from 'axios'
import { userToken } from '../../../../utils/userToken'

const Input = ({ navigation }) => {

    const [dob, setDob] = useState('');
    const [dobList, setDobList] = useState(['']); // ✅ renamed dob1 → dobList for clarity

    const [error, setError] = useState('');
    const [error1, setError1] = useState('');

    const handleDateChange = (index, value) => {
        const updated = [...dobList];
        updated[index] = value;
        setDobList(updated);
    };

    const addDateField = () => {
        if (dobList.length < 5) setDobList([...dobList, '']); // ✅ up to 5 launch dates
    };

    const removeDateField = (index) => {
        if (dobList.length > 1) {
            const updated = [...dobList];
            updated.splice(index, 1);
            setDobList(updated);
        }
    };

    const submit = async () => {
        setError('');
        setError1('');

        if (!dob) return setError("This field is required");
        if (dobList.length < 1) return setError1("This field is required");

        try {
            const formattedPartners = dobList.map((p) => (p.apiDate));

            const headers = await userToken();
            const { data } = await axios.post(`${API}marriage/meetingDate`, { dob: dob?.apiDate, meetingDates: formattedPartners }, { headers });

            if (data?.success) {
                navigation.navigate('MeetingDateResult', { data: data.data })
            }
        } catch (err) {
            console.log(err);
            setError1("Something went wrong. Please try again.");
        }
    };

    return (
        <Wrapper>
            <PremiumText text="Find the most auspicious dates for your important meetings based on your numerological profile." />

            <Number_Input label="Your Date of Birth" placeholder="DD-MM-YYYY" type='dob' importent={true} max={true} onChangeNumber={setDob} value={dob} error={error} />

            {dobList.map((date, index) => (
                <View key={index} style={styles.nameRow}>
                    <Number_Input
                        label="Potential Meeting Dates (up to 5)"
                        placeholder="DD-MM-YYYY"
                        type='dob'
                        importent={true}
                        // max={true}
                        onChangeNumber={(value) => handleDateChange(index, value)}
                        value={date.displayDate}
                        error={error1}
                        style={{ flex: 1 }}
                    />

                    {dobList.length > 1 && (
                        <TouchableOpacity
                            onPress={() => removeDateField(index)}
                            style={styles.deleteBtn}
                        >
                            <Text style={styles.deleteText}>Delete</Text>
                        </TouchableOpacity>
                    )}
                </View>
            ))}

            <TouchableOpacity
                onPress={addDateField}
                style={[styles.addBtn, { backgroundColor: dobList.length >= 5 ? "#d6d6d6" : "#f0f0f0" }]}
                disabled={dobList.length >= 5}
            >
                <Text style={styles.addBtnText}>+ Add Another Date</Text>
            </TouchableOpacity>

            <View style={{ backgroundColor: '#dcebfdff', padding: ms(20), borderRadius: ms(10), borderWidth: 0.5, borderColor: 'blue', marginTop: ms(20) }}>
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

            <Button text="Find Meeting Dates" onPress={submit} />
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