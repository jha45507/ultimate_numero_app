import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import { format } from 'date-fns';
import Eye from 'react-native-vector-icons/Feather';
import EyeOff from 'react-native-vector-icons/Feather';

export const Number_Input = ({
    type = 'text',
    value,
    onChangeNumber,
    placeholder,
    label,
    style = {},
    editable = true,
    ...props
}) => {
    const [secure, setSecure] = useState(type === 'password');
    const [showDatePicker, setShowDatePicker] = useState(false);

    const isPickerType = type === 'dob' || type === 'time';

    const getKeyboardType = () => {
        switch (type) {
            case 'email':
                return 'email-address';
            case 'number':
                return 'numeric';
            default:
                return 'default';
        }
    };

    const handleChange = (text) => {
        if (type === 'number') {
            const numbersOnly = text.replace(/[^0-9]/g, '');
            onChangeNumber(numbersOnly);
        } else {
            onChangeNumber(text);
        }
    };

    const handleDateChange = (event, selectedDate) => {
        setShowDatePicker(Platform.OS === 'ios');
        if (selectedDate) {
            const formatted = type === 'dob'
                ? format(selectedDate, 'dd-MM-yyyy')
                : format(selectedDate, 'HH:mm');
            onChangeNumber(formatted);
        }
    };

    if (type === 'gender') {
        const options = ['Male', 'Female', 'Other'];

        return (
            <View style={[styles.genderContainer, style]}>
                {label && <Text style={styles.label}>{label}</Text>}
                <View style={styles.genderOptions}>
                    {options.map((option) => (
                        <TouchableOpacity
                            key={option}
                            style={styles.genderOption}
                            onPress={() => editable && onChangeNumber(option)}
                            disabled={!editable}
                        >
                            <View style={[
                                styles.radioOuter,
                                value === option && styles.radioOuterSelected
                            ]}>
                                {value === option && <View style={styles.radioInner} />}
                            </View>
                            <Text style={styles.genderLabel}>{option}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>
        );
    }

    return (
        <View style={[styles.container, style]}>
            {label && <Text style={styles.label}>{label}</Text>}

            <TouchableOpacity
                disabled={!editable || !isPickerType}
                onPress={() => editable && isPickerType && setShowDatePicker(true)}
            >
                <TextInput
                    style={[
                        styles.input,
                        type === 'multiline' && styles.multiline,
                        type === 'password' && styles.passwordInput,
                    ]}
                    value={value}
                    placeholderTextColor="#000"
                    onChangeText={handleChange}
                    placeholder={placeholder}
                    secureTextEntry={secure}
                    keyboardType={isPickerType ? 'default' : getKeyboardType()}
                    multiline={type === 'multiline'}
                    numberOfLines={type === 'multiline' ? 4 : 1}
                    editable={editable && !isPickerType}
                    pointerEvents={isPickerType ? 'none' : 'auto'}
                    {...props}
                />
            </TouchableOpacity>

            {type === 'password' && editable && (
                <TouchableOpacity
                    style={styles.icon}
                    onPress={() => setSecure(!secure)}
                >
                    {secure
                        ? <EyeOff name="eye-off" size={moderateScale(20)} color="#888" />
                        : <Eye name="eye" size={moderateScale(20)} color="#888" />}
                </TouchableOpacity>
            )}

            {showDatePicker && isPickerType && editable && (
                <DateTimePicker
                    value={new Date()}
                    mode={type === 'time' ? 'time' : 'date'}
                    display="default"
                    maximumDate={type === 'dob' ? new Date() : undefined}
                    onChange={handleDateChange}
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'relative',
        // marginVertical: verticalScale(10),
    },
    label: {
        fontSize: moderateScale(14),
        color: '#000',
        // marginBottom: verticalScale(6),
    },
    input: {
        flex: 1,
        borderBottomWidth: 1,
        borderWidth: 1,
        borderColor: '#ccc',
        fontSize: moderateScale(16),
        color: 'black',
        paddingVertical: verticalScale(5),
        borderRadius: moderateScale(8),
        height: verticalScale(40),
        marginVertical: verticalScale(10),
        paddingHorizontal: moderateScale(25)
    },
    multiline: {
        minHeight: verticalScale(100),
        textAlignVertical: 'top',
    },
    passwordInput: {
        paddingRight: scale(40),
    },
    icon: {
        position: 'absolute',
        right: scale(10),
        top: '50%',
        transform: [{ translateY: -verticalScale(10) }],
    },
    genderContainer: {
        marginVertical: verticalScale(10),
    },
    genderOptions: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    genderOption: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    radioOuter: {
        height: scale(20),
        width: scale(20),
        borderRadius: scale(10),
        borderWidth: 2,
        borderColor: '#ccc',
        marginRight: scale(8),
        justifyContent: 'center',
        alignItems: 'center',
    },
    radioOuterSelected: {
        borderColor: '#007AFF',
    },
    radioInner: {
        height: scale(10),
        width: scale(10),
        borderRadius: scale(5),
        backgroundColor: '#007AFF',
    },
    genderLabel: {
        fontSize: moderateScale(14),
        color: '#333',
    },
});