import React, { useRef, useState } from 'react';
import {
    StyleSheet,
    TouchableOpacity,
    View,
    Text
} from 'react-native';
import { moderateScale, ms, scale } from 'react-native-size-matters';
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
    const [loading, setLoading] = useState(false);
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
            err[0] = !value?.apiDate ? 'Launch date is required' : '';
        } else {
            err[index] = !value?.apiDate ? 'Launch date is required' : '';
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
        if (loading) return;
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
            err[0] = 'Launch date is required';
            setDateErrors(err);
            return;
        }

        // ✅ CHECK EACH DATE
        let hasError = false;
        const err = [...dateErrors];

        dobList.forEach((date, index) => {
            if (!date || !date.apiDate) {
                err[index] = 'Launch date is required';
                hasError = true;
            }
        });

        setDateErrors(err);
        if (hasError) return;

        console.log('All validations passed');

        const payload = {
            ownerDateOfBirth: dob.apiDate,
            launchDates: filledDates,
        };

        console.log('📦 API PAYLOAD:', JSON.stringify(payload, null, 2));

        try {
            setLoading(true);
            const headers = await userToken();
            const { data } = await axios.post(
                `${API}business/launchDate`,
                payload,
                { headers }
            );

            if (data?.success) {
                resetFields();
                navigation.navigate('LauchDateAnalysis', { data: data?.data });
            }
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };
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
                error={dobError}
                max={true}
                ref={dobRef}
            />
            <Para style={{marginVertical: moderateScale(0), fontSize: scale(12),textAlign:'left' }}
                text="Your birth date for numerological calculations"/>

            {dobList.map((date, index) => (
                <View key={index} style={styles.nameRow}>
                    <Number_Input
                        label={index === 0 ? 'Potential Business Launch Dates (up to 5)' : ''}
                        //label={`Potential Business Launch Date ${index + 1}`}
                        importent={true}
                        placeholder="DD-MM-YYYY"
                        onChangeNumber={(value) => handleDateChange(index, value)}
                        value={date}
                        type="dob"
                        error={dateErrors[index]}
                        style={{ flex: 1 }}
                        ref={el => (listRefs.current[index] = el)}
                    />

                    {dobList.length > 1 && (
                        <TouchableOpacity
                            onPress={() => removeDateField(index)}
                             style={{position: 'absolute',right: ms(5),top: index === 0 ? ms(25) : ms(-10),}}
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
                        style={styles.addBtn}>
                        <Text style={styles.addBtnText}>+ Add Another Date</Text>
                    </TouchableOpacity>
                            <Para style={{marginVertical: moderateScale(10), fontSize: scale(12),textAlign:'center', }}
                            text="Add multiple potential launch dates to find the best options"
                            />
                         </>
                        )}
            <Button text="Find Lucky Launch Dates" onPress={submit} loading={loading} disabled={loading} />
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