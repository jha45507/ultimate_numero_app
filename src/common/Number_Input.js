// Number_Input.js - Optimized with better error handling and responsiveness
import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Platform,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { moderateScale, ms } from 'react-native-size-matters';
import { format } from 'date-fns';
import Icon from 'react-native-vector-icons/Feather';
import { Styles } from '../styles/styles';
import { fs } from './fontSize';

export const Number_Input = ({
  type = 'text',
  value,
  onChangeNumber,
  placeholder,
  label,
  style = {},
  editable = true,
  error,
  disabled,
  ...props
}) => {
  const [secure, setSecure] = useState(type === 'password');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const isPickerType = type === 'dob' || type === 'time';

  const getKeyboardType = () => {
    switch (type) {
      case 'email':
        return 'email-address';
      case 'number':
        return 'numeric';
      case 'phone-pad':
        return 'phone-pad';
      default:
        return 'default';
    }
  };

  const handleChange = useCallback(
    text => {
      if (type === 'number') {
        const numbersOnly = text.replace(/[^0-9]/g, '');
        onChangeNumber(numbersOnly);
      } else {
        onChangeNumber(text);
      }
    },
    [type, onChangeNumber],
  );

  const handleDateChange = useCallback(
    (event, selectedDate) => {
      setShowDatePicker(Platform.OS === 'ios');
      if (selectedDate && event.type === 'set') {
        try {
          if (type === 'dob') {
            const displayDate = format(selectedDate, 'dd-MM-yyyy');
            const apiDate = format(selectedDate, 'yyyy-MM-dd');
            onChangeNumber({ displayDate, apiDate });
          } else {
            onChangeNumber(format(selectedDate, 'HH:mm'));
          }
        } catch (err) {
          console.warn('Date formatting error:', err);
        }
      }
    },
    [type, onChangeNumber],
  );

  const toggleSecure = useCallback(() => {
    setSecure(prev => !prev);
  }, []);

  if (type === 'gender') {
    const options = ['Male', 'Female', 'Other'];

    return (
      <View style={[
        Styles.genderContainer,
      ]}>
        {label && <Text style={Styles.label}>{label}</Text>}
        <View style={[
          Styles.genderOptions,
          {
            borderWidth: 1,
            borderColor: '#ddd',
            elevation: 1,
            shadowRadius: 2,
            shadowOpacity: 0.1,
            shadowOffset: { width: 0, height: 1 },
            shadowColor: '#000',
            backgroundColor: '#fff',
            height: ms(45),
            borderRadius: moderateScale(8),
          }
        ]}
        >
          {options.map(option => (
            <TouchableOpacity
              key={option}
              style={Styles.genderOption}
              onPress={() => editable && onChangeNumber(option)}
              disabled={!editable}
              activeOpacity={0.7}
            >
              <View
                style={[
                  Styles.radioOuter,
                  value === option && Styles.radioOuterSelected,
                ]}
              >
                {value === option && <View style={Styles.radioInner} />}
              </View>
              <Text style={Styles.genderLabel}>{option}</Text>
            </TouchableOpacity>
          ))}
        </View>
        {error && <Text style={Styles.errorText}>{error}</Text>}
      </View>
    );
  }

  return (
    <View style={[Styles.container, style]}>
      {label && <Text style={Styles.label}>{label}</Text>}

      <TouchableOpacity
        disabled={!isPickerType}
        onPress={() => setShowDatePicker(true)}
        activeOpacity={1}
      >
        <TextInput
          style={[
            disabled === true ? Styles.input : Styles.input1,
            type === 'multiline' && Styles.multiline,
            type === 'password' && Styles.passwordInput,
            isFocused && Styles.inputFocused,
            error && Styles.inputError,
          ]}
          value={
            type === 'dob' && value?.displayDate ? value.displayDate : value
          }
          placeholderTextColor="#999"
          onChangeText={handleChange}
          placeholder={placeholder}
          secureTextEntry={secure}
          keyboardType={isPickerType ? 'default' : getKeyboardType()}
          multiline={type === 'multiline'}
          numberOfLines={type === 'multiline' ? 4 : 1}
          editable={editable && !isPickerType}
          // editable={(editable && !isPickerType) || disabled ? true : false}
          pointerEvents={isPickerType ? 'none' : 'auto'}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          maxLength={type === 'number' ? 15 : 250}
          {...props}
        />
      </TouchableOpacity>

      {type === 'password' && editable && (
        <TouchableOpacity
          style={Styles.icon}
          onPress={toggleSecure}
          activeOpacity={0.7}
        >
          <Icon
            name={secure ? 'eye-off' : 'eye'}
            size={moderateScale(20)}
            color="#888"
          />
        </TouchableOpacity>
      )}

      {error && <Text style={Styles.errorText}>{error}</Text>}

      {showDatePicker && isPickerType && editable && (
        <DateTimePicker
          value={value?.apiDate ? new Date(value.apiDate) : new Date()}
          mode={type === 'time' ? 'time' : 'date'}
          display="default"
          maximumDate={type === 'dob' ? new Date() : undefined}
          onChange={handleDateChange}
          dateFormat="yyyy-MM-dd"
        />
      )}
    </View>
  );
};