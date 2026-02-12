import React from 'react'
import { Dimensions, View } from 'react-native'
import { SelectList } from 'react-native-dropdown-select-list'
import { ms } from 'react-native-size-matters';
import { Button } from '../../../common/input';
import { fs } from '../../../common/fontSize';
import { Colors } from '../../../common/color';
const screenHeight = Dimensions.get('window').height / 1.6;

const CountriesName = ({ button, selectedCountry, setSelectedCountry, onPress }) => {
    const data = [
        { key: 'IN', value: 'India' },

        { key: 'AE', value: 'United Arab Emirates' },

        { key: 'SA', value: 'Saudi Arabia' },

        { key: 'OM', value: 'Oman' },

        { key: 'KW', value: 'Kuwait' },

        { key: 'QA', value: 'Qatar' },

        { key: 'BH', value: 'Bahrain' },

        { key: 'IR', value: 'Iran, Islamic Republic of' },

        { key: 'YE', value: 'Yemen' },

        { key: 'SG', value: 'Singapore' },

        { key: 'US', value: 'United States' },

        { key: 'NP', value: 'Nepal' },

        { key: 'PK', value: 'Pakistan' },

        { key: 'PH', value: 'Philippines' },

        { key: 'NG', value: 'Nigeria' },

        { key: 'BD', value: 'Bangladesh' },

        { key: 'GB', value: 'United Kingdom' },

        { key: 'AF', value: 'Afghanistan' },

        { key: 'AL', value: 'Albania' },

        { key: 'DZ', value: 'Algeria' },

        { key: 'AS', value: 'AmericanSamoa' },

        { key: 'AD', value: 'Andorra' },

        { key: 'AO', value: 'Angola' },

        { key: 'AI', value: 'Anguilla' },

        { key: 'AG', value: 'Antigua and Barbuda' },

        { key: 'AR', value: 'Argentina' },

        { key: 'AM', value: 'Armenia' },

        { key: 'AW', value: 'Aruba' },

        { key: 'AU', value: 'Australia' },

        { key: 'AT', value: 'Austria' },

        { key: 'AZ', value: 'Azerbaijan' },

        { key: 'BS', value: 'Bahamas' },

        { key: 'BB', value: 'Barbados' },

        { key: 'BY', value: 'Belarus' },

        { key: 'BE', value: 'Belgium' },

        { key: 'BZ', value: 'Belize' },

        { key: 'BJ', value: 'Benin' },

        { key: 'BM', value: 'Bermuda' },

        { key: 'BT', value: 'Bhutan' },

        { key: 'BA', value: 'Bosnia and Herzegovina' },

        { key: 'BW', value: 'Botswana' },

        { key: 'BR', value: 'Brazil' },

        { key: 'IO', value: 'British Indian Ocean Territory' },

        { key: 'BG', value: 'Bulgaria' },

        { key: 'BF', value: 'Burkina Faso' },

        { key: 'BI', value: 'Burundi' },

        { key: 'KH', value: 'Cambodia' },

        { key: 'CM', value: 'Cameroon' },

        { key: 'CA', value: 'Canada' },

        { key: 'CV', value: 'Cape Verde' },

        { key: 'KY', value: 'Cayman Islands' },

        { key: 'CF', value: 'Central African Republic' },

        { key: 'TD', value: 'Chad' },

        { key: 'CL', value: 'Chile' },

        { key: 'CN', value: 'China' },

        { key: 'CX', value: 'Christmas Island' },

        { key: 'CO', value: 'Colombia' },

        { key: 'KM', value: 'Comoros' },

        { key: 'CG', value: 'Congo' },

        { key: 'CK', value: 'Cook Islands' },

        { key: 'CR', value: 'Costa Rica' },

        { key: 'HR', value: 'Croatia' },

        { key: 'CU', value: 'Cuba' },

        { key: 'CY', value: 'Cyprus' },

        { key: 'CZ', value: 'Czech Republic' },

        { key: 'DK', value: 'Denmark' },

        { key: 'DJ', value: 'Djibouti' },

        { key: 'DM', value: 'Dominica' },

        { key: 'DO', value: 'Dominican Republic' },

        { key: 'EC', value: 'Ecuador' },

        { key: 'EG', value: 'Egypt' },

        { key: 'SV', value: 'El Salvador' },

        { key: 'GQ', value: 'Equatorial Guinea' },

        { key: 'ER', value: 'Eritrea' },

        { key: 'EE', value: 'Estonia' },

        { key: 'ET', value: 'Ethiopia' },

        { key: 'FO', value: 'Faroe Islands' },

        { key: 'FJ', value: 'Fiji' },

        { key: 'FI', value: 'Finland' },

        { key: 'FR', value: 'France' },

        { key: 'GF', value: 'French Guiana' },

        { key: 'PF', value: 'French Polynesia' },

        { key: 'GA', value: 'Gabon' },

        { key: 'GM', value: 'Gambia' },

        { key: 'GE', value: 'Georgia' },

        { key: 'DE', value: 'Germany' },

        { key: 'GH', value: 'Ghana' },

        { key: 'GI', value: 'Gibraltar' },

        { key: 'GR', value: 'Greece' },

        { key: 'GL', value: 'Greenland' },

        { key: 'GD', value: 'Grenada' },

        { key: 'GP', value: 'Guadeloupe' },

        { key: 'GU', value: 'Guam' },

        { key: 'GT', value: 'Guatemala' },

        { key: 'GN', value: 'Guinea' },

        { key: 'GW', value: 'Guinea-Bissau' },

        { key: 'GY', value: 'Guyana' },

        { key: 'HT', value: 'Haiti' },

        { key: 'HN', value: 'Honduras' },

        { key: 'HU', value: 'Hungary' },

        { key: 'IS', value: 'Iceland' },

        { key: 'ID', value: 'Indonesia' },

        { key: 'IQ', value: 'Iraq' },

        { key: 'IE', value: 'Ireland' },

        { key: 'IL', value: 'Israel' },

        { key: 'IT', value: 'Italy' },

        { key: 'JM', value: 'Jamaica' },

        { key: 'JP', value: 'Japan' },

        { key: 'JO', value: 'Jordan' },

        { key: 'KZ', value: 'Kazakhstan' },

        { key: 'KE', value: 'Kenya' },

        { key: 'KI', value: 'Kiribati' },

        { key: 'KG', value: 'Kyrgyzstan' },

        { key: 'LV', value: 'Latvia' },

        { key: 'LB', value: 'Lebanon' },

        { key: 'LS', value: 'Lesotho' },

        { key: 'LR', value: 'Liberia' },

        { key: 'LI', value: 'Liechtenstein' },

        { key: 'LT', value: 'Lithuania' },

        { key: 'LU', value: 'Luxembourg' },

        { key: 'MG', value: 'Madagascar' },

        { key: 'MW', value: 'Malawi' },

        { key: 'MY', value: 'Malaysia' },

        { key: 'MV', value: 'Maldives' },

        { key: 'ML', value: 'Mali' },

        { key: 'MT', value: 'Malta' },

        { key: 'MH', value: 'Marshall Islands' },

        { key: 'MQ', value: 'Martinique' },

        { key: 'MR', value: 'Mauritania' },

        { key: 'MU', value: 'Mauritius' },

        { key: 'YT', value: 'Mayotte' },

        { key: 'MX', value: 'Mexico' },

        { key: 'MC', value: 'Monaco' },

        { key: 'MN', value: 'Mongolia' },

        { key: 'ME', value: 'Montenegro' },

        { key: 'MS', value: 'Montserrat' },

        { key: 'MA', value: 'Morocco' },

        { key: 'MM', value: 'Myanmar' },

        { key: 'NA', value: 'Namibia' },

        { key: 'NR', value: 'Nauru' },

        { key: 'NL', value: 'Netherlands' },

        { key: 'AN', value: 'Netherlands Antilles' },

        { key: 'NC', value: 'New Caledonia' },

        { key: 'NZ', value: 'New Zealand' },

        { key: 'NI', value: 'Nicaragua' },

        { key: 'NE', value: 'Niger' },

        { key: 'NU', value: 'Niue' },

        { key: 'NF', value: 'Norfolk Island' },

        { key: 'MP', value: 'Northern Mariana Islands' },

        { key: 'NO', value: 'Norway' },

        { key: 'PW', value: 'Palau' },

        { key: 'PA', value: 'Panama' },

        { key: 'PG', value: 'Papua New Guinea' },

        { key: 'PY', value: 'Paraguay' },

        { key: 'PE', value: 'Peru' },

        { key: 'PL', value: 'Poland' },

        { key: 'PT', value: 'Portugal' },

        { key: 'PR', value: 'Puerto Rico' },

        { key: 'RO', value: 'Romania' },

        { key: 'RW', value: 'Rwanda' },

        { key: 'WS', value: 'Samoa' },

        { key: 'SM', value: 'San Marino' },

        { key: 'SN', value: 'Senegal' },

        { key: 'RS', value: 'Serbia' },

        { key: 'SC', value: 'Seychelles' },

        { key: 'SL', value: 'Sierra Leone' },

        { key: 'SK', value: 'Slovakia' },

        { key: 'SI', value: 'Slovenia' },

        { key: 'SB', value: 'Solomon Islands' },

        { key: 'ZA', value: 'South Africa' },

        { key: 'GS', value: 'South Georgia and the South Sandwich Islands' },

        { key: 'ES', value: 'Spain' },

        { key: 'LK', value: 'Sri Lanka' },

        { key: 'SD', value: 'Sudan' },

        { key: 'SR', value: 'Suriname' },

        { key: 'SZ', value: 'Swaziland' },

        { key: 'SE', value: 'Sweden' },

        { key: 'CH', value: 'Switzerland' },

        { key: 'TJ', value: 'Tajikistan' },

        { key: 'TH', value: 'Thailand' },

        { key: 'TG', value: 'Togo' },

        { key: 'TK', value: 'Tokelau' },

        { key: 'TO', value: 'Tonga' },

        { key: 'TT', value: 'Trinidad and Tobago' },

        { key: 'TN', value: 'Tunisia' },

        { key: 'TR', value: 'Turkey' },

        { key: 'TM', value: 'Turkmenistan' },

        { key: 'TC', value: 'Turks and Caicos Islands' },

        { key: 'TV', value: 'Tuvalu' },

        { key: 'UG', value: 'Uganda' },

        { key: 'UA', value: 'Ukraine' },

        { key: 'UY', value: 'Uruguay' },

        { key: 'UZ', value: 'Uzbekistan' },

        { key: 'VU', value: 'Vanuatu' },

        { key: 'WF', value: 'Wallis and Futuna' },

        { key: 'ZM', value: 'Zambia' },

        { key: 'ZW', value: 'Zimbabwe' },

        { key: 'AQ', value: 'Antarctica' },

        { key: 'BO', value: 'Bolivia, Plurinational State of' },

        { key: 'BN', value: 'Brunei Darussalam' },

        { key: 'CC', value: 'Cocos (Keeling) Islands' },

        { key: 'CD', value: 'Congo, The Democratic Republic of the' },

        { key: 'CI', value: "Cote d'Ivoire" },

        { key: 'FK', value: 'Falkland Islands (Malvinas)' },

        { key: 'GG', value: 'Guernsey' },

        { key: 'VA', value: 'Holy See (Vatican City State)' },

        { key: 'HK', value: 'Hong Kong' },

        { key: 'IM', value: 'Isle of Man' },

        { key: 'JE', value: 'Jersey' },

        { key: 'KP', value: "Korea, Democratic People's Republic of" },

        { key: 'KR', value: 'Korea, Republic of' },

        { key: 'LA', value: "Lao People's Democratic Republic" },

        { key: 'LY', value: 'Libyan Arab Jamahiriya' },

        { key: 'MO', value: 'Macao' },

        { key: 'MK', value: 'Macedonia, The Former Yugoslav Republic of' },

        { key: 'FM', value: 'Micronesia, Federated States of' },

        { key: 'MD', value: 'Moldova, Republic of' },

        { key: 'MZ', value: 'Mozambique' },

        { key: 'PS', value: 'Palestinian Territory, Occupied' },

        { key: 'PN', value: 'Pitcairn' },

        { key: 'RE', value: 'RÃ©union' },

        { key: 'RU', value: 'Russia' },

        { key: 'BL', value: 'Saint BarthÃ©lemy' },

        { key: 'SH', value: 'Saint Helena, Ascension and Tristan Da Cunha' },

        { key: 'KN', value: 'Saint Kitts and Nevis' },

        { key: 'LC', value: 'Saint Lucia' },

        { key: 'MF', value: 'Saint Martin' },

        { key: 'PM', value: 'Saint Pierre and Miquelon' },

        { key: 'VC', value: 'Saint Vincent and the Grenadines' },

        { key: 'ST', value: 'Sao Tome and Principe' },

        { key: 'SO', value: 'Somalia' },

        { key: 'SJ', value: 'Svalbard and Jan Mayen' },

        { key: 'SY', value: 'Syrian Arab Republic' },

        { key: 'TW', value: 'Taiwan, Province of China' },

        { key: 'TZ', value: 'Tanzania, United Republic of' },

        { key: 'TL', value: 'Timor-Leste' },

        { key: 'VE', value: 'Venezuela, Bolivarian Republic of' },

        { key: 'VN', value: 'Viet Nam' },

        { key: 'VG', value: 'Virgin Islands, British' },

        { key: 'VI', value: 'Virgin Islands, U.S.' },
    ]

    return (
        <View>
            <SelectList
                setSelected={setSelectedCountry} // ✅ Fixed: proper setter function
                data={data}
                search={true}
                defaultOption={data.find((item) => item.value === selectedCountry)}
                // defaultOption={selectedCountry}
                placeholder="Select Country"
                searchPlaceholder="Search Country"
                maxHeight={screenHeight}
                boxStyles={{ borderWidth: 1 }}
                // dropdownStyles={{ padding: ms(20) }}
                // dropdownTextStyles={{ fontSize: fs.s }}
                // dropdownItemStyles={{
                //     elevation: 4,
                //     backgroundColor: 'white',
                //     borderRadius: 5,
                //     marginBottom: ms(20),
                // }}
                // inputStyles={{ fontSize: fs.s }}
                dropdownItemStyles={{paddingHorizontal:10, borderColor: '#D1D5DB',borderRadius: 8, backgroundColor: '#fff',  }}
                dropdownStyles={{borderColor: '#D1D5DB',borderRadius: 8,backgroundColor: '#fff',borderWidth: 1,elevation: 3,}}       
                dropdownTextStyles={{fontSize: fs.sm,color: Colors.gray,}}
                inputStyles={{fontSize: fs.sm,color: Colors.gray, }}   
                // onSelect={() => console.log('Selected:', selectedCountry)}
            />

            {button && <Button onPress={onPress} text="Continue" containerStyle={{marginBottom:20}} />}
        </View>
    )
}

export default CountriesName