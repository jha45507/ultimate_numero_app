import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import DownArrow from 'react-native-vector-icons/AntDesign';
import { CountryPicker } from 'react-native-country-codes-picker';
import { Number_Input } from './Number_Input';

const Phone_Number = ({ country, onChangeNumber, value, setError }) => {
    const [show, setShow] = useState(false);
    const [countryCode, setCountryCode] = useState('+91');

    const handleChange = (text) => {
        const numbersOnly = text.replace(/[^0-9]/g, '');
        onChangeNumber(numbersOnly);

        if (numbersOnly.length < 10 || numbersOnly.length > 15) {
            setError('Invalid phone number');
        } else {
            setError(false);
        }
    };

    const handlePickerSelect = (item) => {
        setCountryCode(item.dial_code);
        setShow(false);
        country(item.dial_code.replace('+', '')); // Send to parent without '+'
    };

    return (
        <>
            {/* <Text>Country Code</Text> */}

            <View style={styles.container}>
                <TouchableOpacity onPress={() => setShow(true)} style={styles.codeBox}>
                    <Text style={styles.countryCode}>{countryCode}</Text>
                    <DownArrow name="down" size={moderateScale(16)} style={styles.icon} color="#333" />
                </TouchableOpacity>

                <Number_Input
                    type="number"
                    placeholder="Mobile Number"
                    onChangeNumber={handleChange}
                    value={value}
                    style={styles.input}
                    // label="Mobile Number"
                />
            </View>

            <CountryPicker
                show={show}
                pickerButtonOnPress={handlePickerSelect}
                initialState={'+91'}
                searchMessage=""
                style={{
                    modal: {
                        height: verticalScale(500),
                    },
                }}
                lang="en"
                enableModalAvoiding
            />
        </>
    );
}

export default Phone_Number

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: verticalScale(10),
    },
    codeBox: {
        width: '25%',
        borderWidth: 1,
        borderBottomWidth: 1,
        marginRight: scale(10),
        borderRadius: moderateScale(8),
        paddingVertical: verticalScale(5),
        paddingHorizontal: scale(5),
        borderColor: '#ccc',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: verticalScale(40),
        paddingHorizontal: moderateScale(10)
    },
    countryCode: {
        color: '#000',
        fontSize: moderateScale(16),
    },
    icon: {
        marginLeft: scale(5),
    },
    input: {
        flex: 1
    }
});