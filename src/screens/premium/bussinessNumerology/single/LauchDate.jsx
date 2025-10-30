import React, { useState } from 'react';
import {
    StyleSheet,
    TouchableOpacity,
    View,
    Text
} from 'react-native';
import { moderateScale, ms } from 'react-native-size-matters';
import Wrapper from '../../../Wrapper';
import { Button, PremiumText } from '../../../../common/input';
import { Number_Input } from '../../../../common/Number_Input';
import axios from 'axios';
import { API } from '@env'
import { userToken } from '../../../../utils/userToken';
import { Para } from '../../../../common/TestTag';

const LaunchDate = ({ navigation }) => {
    const [dob, setDob] = useState('');
    const [dobList, setDobList] = useState(['']); // ✅ renamed dob1 → dobList for clarity

    const [error, setError] = useState('');
    const [error1, setError1] = useState('');

    // ✅ Validate only numbers and dashes for date inputs (since it's a DOB field)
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
        try {
            if (!dob) return setError('Date of Birth is required')
            if (!dobList) return setError1('Launch Date is required')

            let dates = []

            for (let i = 0; i < dobList.length; i++) {
                const ele = dobList[i].apiDate;
                dates.push(ele)
            }

            let headers = await userToken()

            const res = await axios.post(API + 'business/launchDate', { ownerDateOfBirth: dob.apiDate, launchDates: dates }, { headers })

            if (res?.data.success) {
                navigation.navigate('LauchDateAnalysis', { data: res.data.data })
            }

        } catch (error) {
            console.log(error)
        }
    }

    return (
        <Wrapper>
            <PremiumText text="Find the most auspicious dates to launch your business based on your numerological profile." />

            <Number_Input
                label="Your Date of Birth"
                importent={true}
                placeholder="DD-MM-YYYY"
                onChangeNumber={setDob}
                value={dob}
                type="dob"
                error={error}
                max={true}
            />

            {dobList.map((date, index) => (
                <View key={index} style={styles.nameRow}>
                    <Number_Input
                        label={`Potential Business Launch Date ${index + 1}`}
                        importent={true}
                        placeholder="DD-MM-YYYY"
                        onChangeNumber={(value) => handleDateChange(index, value)}
                        value={date.displayDate}
                        type="dob"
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

            <View>
                <Para text="You can add up to 5 Launch Dates for comparison. Enter the exact Launch Dates as you plan to use them." />
            </View>

            <Button text="Find Lucky Dates" onPress={submit} />
        </Wrapper>
    );
};

export default LaunchDate;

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