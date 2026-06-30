import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Platform,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { moderateScale, ms, scale } from 'react-native-size-matters';
import { format } from 'date-fns';
import Icon from 'react-native-vector-icons/Feather';
import { Styles } from '../styles/styles';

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
  importent,
  future,
  max,
  min,
  onlyFutureDate,
  ...props
}) => {
  const [secure, setSecure] = useState(type === 'password');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const isPickerType = useMemo(() => type === 'dob' || type === 'time', [type]);

  const keyboardType = useMemo(() => {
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
  }, [type]);

  const handleChange = useCallback(
    (text) => {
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
      //setShowDatePicker(Platform.OS === 'ios');31
      if (Platform.OS !== 'ios') {
        setShowDatePicker(false);
      }
      if (selectedDate && event.type === 'set') {
        try {
          if (type === 'dob') {
            const displayDate = format(selectedDate, 'dd-MM-yyyy');
            const apiDate = format(selectedDate, 'yyyy-MM-dd');
            onChangeNumber({ displayDate, apiDate });
          } else if (type === 'time') {
            onChangeNumber(format(selectedDate, 'HH:mm'));
          }
        } catch (err) {
          console.log('Date formatting error:', err);
        }
      }
    },
    [type, onChangeNumber],
  );

  const toggleSecure = useCallback(() => {
    setSecure(prev => !prev);
  }, []);

  const handleFocus = useCallback(() => {
    setIsFocused(true);
  }, []);

  const handleBlur = useCallback(() => {
    setIsFocused(false);
  }, []);

  // Gender input component
  if (type === 'gender') {
    const genderOptions = ['Male', 'Female', 'Other'];

    return (
      <View style={[Styles.container, style]}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          {label && <Text style={Styles.label}>{label}</Text>}
          {importent && <Text style={{ marginLeft: ms(5), color: 'red' }}>*</Text>}
        </View>

        <View style={[
          Styles.genderOptions,
          {
            borderWidth: 1,
            borderColor: error ? '#ff4444' : (isFocused ? '#007AFF' : '#ddd'),
            elevation: 1,
            shadowRadius: 2,
            shadowOpacity: 0.1,
            shadowOffset: { width: 0, height: 1 },
            shadowColor: '#000',
            backgroundColor: editable ? '#fff' : '#f3f3f3ff',
            height: ms(45),
            borderRadius: moderateScale(8),
          }
        ]}>
          {genderOptions.map(option => (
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

        {error && (
          <Text style={[Styles.errorText, {
            color: '#ff4444',
            fontSize: ms(12),
            marginTop: ms(4),
            marginLeft: ms(5)
          }]}>
            {error}
          </Text>
        )}
      </View>
    );
  }

  // Get current date for picker
  const getCurrentDate = useCallback(() => {
    if (type === 'dob' && value?.apiDate) {
      return new Date(value.apiDate);
    }
    return new Date();
  }, [type, value]);

  // Get display value
  const displayValue = useMemo(() => {
    if (type === 'dob' && value?.displayDate) {
      return value.displayDate;
    }
    return value || '';
  }, [type, value]);

  return (
    <View style={[Styles.container, style]}>
      {/* Label with required indicator */}
      {label && <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: ms(8) }}>
        {label && (
          <Text style={[
            Styles.label,
            // {
            //   fontSize: ms(14),
            //   fontWeight: '500',
            //   color: '#333'
            // }
          ]}>
            {label}
          </Text>
        )}
        {importent && (
          <Text style={{
            marginLeft: ms(5),
            color: '#ff4444',
            fontSize: ms(14),
            fontWeight: 'bold'
          }}>
            *
          </Text>
        )}
      </View>
      }

      {/* Input container */}
      <TouchableOpacity
        disabled={!isPickerType || !editable}
        onPress={() => isPickerType && editable && setShowDatePicker(true)}
        activeOpacity={isPickerType ? 0.7 : 1}
      >
        <TextInput
          style={[
            disabled === true ? Styles.input : Styles.input1,
            type === 'multiline' && Styles.multiline,
            type === 'password' && Styles.passwordInput,
            {
              backgroundColor: editable ? '#fff' : '#f3f3f3ff',
              borderColor: error ? '#ff4444' : (isFocused ? '#007AFF' : '#ddd'),
              borderWidth: 1,
              // height: ms(50),
              paddingHorizontal: ms(15),
              borderRadius: ms(8),
              // fontSize: ms(16),
              color: editable ? '#333' : '#666',
              fontSize:ms(14),
            },
            error && { borderColor: '#ff4444', borderWidth: 1.5 },
            isFocused && !error && { borderColor: '#007AFF' },
          ]}
          value={displayValue}
          placeholderTextColor="#999"
          onChangeText={handleChange}
          placeholder={placeholder}
          secureTextEntry={secure}
          keyboardType={keyboardType}
          multiline={type === 'multiline'}
          numberOfLines={type === 'multiline' ? 4 : 1}
          editable={editable && !isPickerType}
          pointerEvents={isPickerType ? 'none' : 'auto'}
          onFocus={handleFocus}
          onBlur={handleBlur}
          maxLength={getMaxLength(type)}
          autoCapitalize={getAutoCapitalize(type)}
          autoCorrect={type === 'email' ? false : true}
          {...props}
        />
      </TouchableOpacity>

      {/* Password toggle icon */}
      {type === 'password' && editable && (
        <TouchableOpacity
          style={[
            Styles.icon,
            {
              position: 'absolute',
              right: ms(15),
              top: ms(55), // Adjust based on label height
              zIndex: 1,
            }
          ]}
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

      {/* Error text */}
      {error && (
        <Text style={{
          color: '#ff4444',
          fontSize: ms(12),
          marginTop: type === 'multiline' ? ms(90) : ms(4),
          //marginTop: ms(4),
          marginLeft: ms(5),
          fontWeight: '400'
        }}>
          {error}
        </Text>
      )}

      {/* Date/Time picker */}
      {showDatePicker && isPickerType && editable && (

        <DateTimePicker
          value={getCurrentDate()}
          mode={type === 'time' ? 'time' : 'date'}
          minimumDate={new Date(1900, 0, 1)}  // 👈 Add this line
          maximumDate={
            max
              ? new Date()
              : onlyFutureDate
                ? new Date(
                  new Date(onlyFutureDate).setDate(
                    new Date(onlyFutureDate).getDate() + 10
                  )
                )
                : undefined
          }
          // maximumDate={max ? new Date() : onlyFutureDate && new Date(new Date().setDate(new Date().getDate() + 10))}
          display="default"
          onChange={handleDateChange}
          dateFormat="yyyy-MM-dd"
          themeVariant="light"   // ✅ Forces light theme regardless of system dark mode
          textColor="#000000"    // ✅ Ensures text is always visible
          accentColor="#007AFF"  // ✅ Keeps your blue accent color
        />
      )}
    </View>
  );
};

// Helper functions
const getMaxLength = (type) => {
  switch (type) {
    case 'number':
    case 'phone':
      return 18;
    case 'email':
      return 100;
    case 'multiline':
      return 500;
    default:
      return 250;
  }
};

const getAutoCapitalize = (type) => {
  switch (type) {
    case 'email':
      return 'none';
    case 'text':
      return 'words';
    default:
      return 'sentences';
  }
};