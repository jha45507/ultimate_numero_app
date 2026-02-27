// Phone_Number.js - Optimized with better error handling
import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { ms } from 'react-native-size-matters';
import { Number_Input } from './Number_Input';
import CountryPicker from 'react-native-country-picker-modal';
import Icon from './icons';
import { Styles } from '../styles/styles';

const Phone_Number = ({ country, onChangeNumber, value, error, disabled }) => {
  const [countryCode, setCountryCode] = useState('IN');
  const [countryIP, setCountryIP] = useState(null);
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = useCallback(
    text => {
      const numbersOnly = text.replace(/[^0-9]/g, '');
      onChangeNumber(numbersOnly);
    },
    [onChangeNumber],
  );

  const fetchCountryByIP = useCallback(async () => {
    if (loading) return;

    setLoading(true);
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);

      const res = await fetch('https://ipapi.co/json/', {
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!res.ok) throw new Error('Network response was not ok');

      const data = await res.json();
      const code = data?.country?.toUpperCase() || 'IN';
      const rawCallingCode = data?.country_calling_code || '+91';
      const cleanedCallingCode = rawCallingCode?.replace('+', '');

      setCountryCode(code);
      const countryData = {
        cca2: code,
        callingCode: [cleanedCallingCode],
      };
      setCountryIP(countryData);

      if (country) {
        country(cleanedCallingCode);
      }
    } catch (err) {
      console.log('Failed to fetch country by IP:', err);
      // Fallback to India
      const fallbackCountry = {
        cca2: 'IN',
        callingCode: ['91'],
      };
      setCountryIP(fallbackCountry);
      if (country) {
        country('91');
      }
    } finally {
      setLoading(false);
    }
  }, [country, loading]);

  const handleCountrySelect = useCallback(
    selectedCountry => {
      setCountryCode(selectedCountry.cca2);
      setCountryIP(selectedCountry);
      setShow(false);
      if (country && selectedCountry.callingCode?.[0]) {
        country(selectedCountry.callingCode[0]);
      }
    },
    [country],
  );

  useEffect(() => {
    fetchCountryByIP();
  }, []);

  return (
    <View
      style={[Styles.container, { flexDirection: 'row', alignItems: 'center',justifyContent:'center' ,}]}
    >
      <TouchableOpacity
        onPress={() => setShow(true)}
        style={[Styles.codeBox, error && Styles.codeBoxError]}
        activeOpacity={0.7}
      >
        <CountryPicker
          countryCode={countryCode}
          withFlag
          withCallingCode
          withFilter
          //withFlagButton={false}
          //withCallingCodeButton
          visible={show}
          onClose={() => setShow(false)}
          onSelect={handleCountrySelect}
        />

        {countryIP?.callingCode?.[0] && (
          <Text style={Styles.countryCodeText}>
            (+{countryIP.callingCode[0]})
          </Text>
        )}
        <Icon name="expand-more" size={ms(20)} type="MaterialIcons" />
      </TouchableOpacity>

      <Number_Input
        type="number"
        placeholder="Mobile Number"
        onChangeNumber={handleChange}
        value={value}
        error={error}
        editable={disabled}
        disabled={true}
      />
    </View>
  );
};

export default Phone_Number;
