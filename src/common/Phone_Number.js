// import React, { useEffect, useState } from 'react';
// import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
// import {
//   scale,
//   verticalScale,
//   moderateScale,
//   ms,
//   s,
// } from 'react-native-size-matters';
// import { Number_Input } from './Number_Input';
// import CountryPicker from 'react-native-country-picker-modal';
// import { Colors } from './color';
// import Icon from './icons';

// const Phone_Number = async ({ country, onChangeNumber, value }) => {
//   const [countryCode, setCountryCode] = useState('IN');
//   const [countryIP, setCountryIp] = useState(null);
//   const [show, setShow] = useState(false);

//   const handleChange = text => {
//     const numbersOnly = text.replace(/[^0-9]/g, '');
//     onChangeNumber(numbersOnly);

//     if (countryIP?.callingCode?.[0]) {
//       country(countryIP.callingCode[0]);
//     }
//   };

//   const fetchCountryByIP = async () => {
//     try {
//       const res = await fetch('https://ipapi.co/json/');
//       const data = await res?.json();
//       const code = data?.country?.toUpperCase() || 'IN';
//       const rawCallingCode = data?.country_calling_code || '+91'; // fallback
//       const cleanedCallingCode = rawCallingCode?.replace('+', '');

//       setCountryCode(code);
//       setCountryIp({
//         cca2: code,
//         callingCode: [cleanedCallingCode], // Always as string array
//       });
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   useEffect(() => {
//     fetchCountryByIP();
//   }, []);

//   return (
//     <View style={styles.container}>
//       <TouchableOpacity onPress={() => setShow(true)} style={styles.codeBox}>
//         <CountryPicker
//           countryCode={countryCode}
//           withFlag
//           withCallingCode
//           withFilter
//           withFlagButton={false}
//           visible={show}
//           onClose={() => setShow(false)}
//           onSelect={country => {
//             setCountryCode(country.cca2);
//             setCountryIp(country);
//             setShow(false);
//           }}
//         />

//         {countryIP?.callingCode?.[0] && (
//           <View style={{ flexDirection: 'row' }}>
//             <Text
//               style={{
//                 color: Colors.text,
//                 fontSize: ms(16),
//               }}
//             >
//               (+{countryIP?.callingCode[0]})
//             </Text>
//           </View>
//         )}
//         <Icon name="expand-more" size={ms(25)} type="MaterialIcons" />
//       </TouchableOpacity>

//       <Number_Input
//         type="number"
//         placeholder="Mobile Number"
//         onChangeNumber={handleChange}
//         value={value}
//         style={styles.input}
//       />
//     </View>
//   );
// };

// export default Phone_Number;

// const styles = StyleSheet.create({
//   container: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginVertical: verticalScale(10),
//   },
//   codeBox: {
//     width: '25%',
//     borderWidth: 1,
//     borderBottomWidth: 1,
//     marginRight: scale(10),
//     borderRadius: moderateScale(8),
//     borderColor: '#ccc',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     height: ms(45),
//     paddingVertical: verticalScale(5),
//     paddingLeft: moderateScale(5),
//     paddingRight: moderateScale(5),
//   },
//   countryCode: {
//     color: '#000',
//     fontSize: moderateScale(16),
//   },
//   icon: {
//     marginLeft: scale(5),
//   },
//   input: {
//     flex: 1,
//   },
// });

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
      style={[Styles.container, { flexDirection: 'row', alignItems: 'center' }]}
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
          withFlagButton={false}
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
      />
    </View>
  );
};

export default Phone_Number;
