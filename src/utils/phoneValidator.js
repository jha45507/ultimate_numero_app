// import { parsePhoneNumberFromString } from "libphonenumber-js";
// import metadata from "libphonenumber-js/metadata.full.json";


// // Convert +91 → IN
// const getISOFromCallingCode = (callingCode) => {

//   const code = callingCode.replace("+","");

//   const iso =
//     metadata.country_calling_codes[code]?.[0];

//   return iso || null;
// };


// // MAIN VALIDATOR
// export const validatePhoneNumberIntl = (countryCode, phone) => {

//   const iso = getISOFromCallingCode(countryCode);

//   if (!iso) {
//     return {
//       isValid:false,
//       error:"Invalid country code"
//     }
//   }

//   try {

//     const parsed =
//       parsePhoneNumberFromString(
//         phone,
//         iso
//       );

//     if(parsed && parsed.isValid()){
//       return {
//         isValid:true,
//         error:null
//       }
//     }

//   } catch {}

//   return {
//     isValid:false,
//     error:"Please enter valid phone number"
//   }

// };

// import { parsePhoneNumberFromString, getCountries, getCountryCallingCode } from "libphonenumber-js";


// const getISOFromCallingCode = (callingCode) => {

//   if (!callingCode) return null;

//   const code = callingCode.replace("+", "");

//   const countries = getCountries();

//   for (let country of countries) {
//     if (getCountryCallingCode(country) === code) {
//       return country;
//     }
//   }

//   return null;
// };


// export const validatePhoneNumberIntl = (countryCode, phone) => {

//   if (!phone || phone.length < 4) {
//     return {
//       isValid: false,
//       error: "Please enter valid phone number"
//     };
//   }

//   const iso = getISOFromCallingCode(countryCode);

//   if (!iso) {
//     return {
//       isValid: false,
//       error: "Invalid country code"
//     };
//   }

//   try {

//     const parsed = parsePhoneNumberFromString(phone, iso);

//     if (parsed && parsed.isValid()) {
//       return {
//         isValid: true,
//         error: null
//       };
//     }

//   } catch (e) {
//     console.log("Phone parse error:", e);
//   }

//   return {
//     isValid: false,
//     error: "Please enter valid phone number"
//   };
// };

import {
  parsePhoneNumberFromString,
  getCountries,
  getCountryCallingCode,
  getExampleNumber
} from "libphonenumber-js";
import examples from "libphonenumber-js/examples.mobile.json";


/**
 * Convert +91 → IN
 */
const getISOFromCallingCode = (callingCode) => {

  if (!callingCode) return null;

  const code = callingCode.replace("+", "");

  const countries = getCountries();

  for (let country of countries) {
    if (getCountryCallingCode(country) === code) {
      return country;
    }
  }

  return null;
};


/**
 * Get expected length for country
 */
const getCountryLength = (iso) => {

  try {

    const example = getExampleNumber(iso, examples);

    if (example) {
      return example.nationalNumber.length;
    }

  } catch {}

  return null;
};


/**
 * MAIN VALIDATOR
 */
export const validatePhoneNumberIntl = (countryCode, phone) => {

  if (!phone) {
    return {
      isValid: false,
      error: "Phone number required"
    };
  }

  const iso = getISOFromCallingCode(countryCode);

  if (!iso) {
    return {
      isValid: false,
      error: "Invalid country code"
    };
  }

  const expectedLength = getCountryLength(iso);

  try {

    const parsed = parsePhoneNumberFromString(phone, iso);

    if (parsed && parsed.isValid()) {
      return {
        isValid: true,
        error: null
      };
    }

  } catch {}

  return {
    isValid: false,
    error: expectedLength
      ? `Please enter valid ${expectedLength}-digit phone number`
      : "Please enter valid phone number"
  };

};