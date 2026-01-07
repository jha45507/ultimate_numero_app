import React, { useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Wrapper from '../../../Wrapper';
import { Button, PremiumText } from '../../../../common/input';
import { Number_Input } from '../../../../common/Number_Input';
import { Warning } from '../../../../common/UsingChaldeanSystemDisclaimer';
import { moderateScale, ms, scale } from 'react-native-size-matters';
import { fs } from '../../../../common/fontSize';
import axios from 'axios';
import { API } from '@env'
import { userToken } from '../../../../utils/userToken';
import CommonBox from '../../../../common/commonBox';
import { Colors } from '../../../../common/color';
import { Para } from '../../../../common/TestTag';
import { set } from 'date-fns';

const Address = ({ navigation }) => {
    const [dob, setDob] = useState('');
    const [address, setAddress] = useState('');
    const [errorDob, setErrorDob] = useState('');
    const [errorAddress, setErrorAddress] = useState('');

     const handleBusinessAddressChange = value => {
        const regex = /^[a-zA-Z0-9\s\-\/\\#.,]*$/;
        if (regex.test(value) && value.length <= 20) {
          setAddress(value);
        }
      };
    
    const dobRef = useRef(null);
    const addressRef = useRef(null);

    const resetFields = () => {
    setDob('');
    setAddress('');
    setErrorDob('');
    setErrorAddress('');

    // Reset refs
    dobRef.current?.blur();
    addressRef.current?.blur();
  };

    const handleSubmit = async () => {
        setErrorDob('');
        setErrorAddress('');

        try {
            // if (!dob) return setErrorDob('Please enter your date of birth');
            // if (!address) return setErrorAddress('Please enter your business address');
            if (!dob || !dob.apiDate) {
            setErrorDob('Please enter your date of birth');
            return;
            }

            if (!address || !address.trim()) {
            setErrorAddress('Please enter your business address');
            return;
            }

            let headers = await userToken()

            const res = await axios.post(API + 'business/businessAddress', { ownerDob: dob.apiDate, businessAddress: address }, { headers })

            if (res?.data.success) {
                resetFields();
                navigation.navigate('AddressResults', { data: res.data.data })
            }

        } catch (error) {
            console.log(error)
        }
    };

    return (
        <Wrapper>
            <PremiumText text="Analyze your business address compatibility with your numerological profile for optimal success and prosperity." />
            <Number_Input
                type="dob"
                placeholder="DD-MM-YYYY"
                label="Owner Date of Birth"
                importent={true}
                value={dob}
                onChangeNumber={setDob}
                error={errorDob}
                max={true}
                ref={dobRef} 
            />
            <Para style={{ marginVertical: moderateScale(1), fontSize: scale(12) }}
              text="This helps us calculate your destiny number for compatibility analysis"
            />

            <Number_Input
                type="text"
                placeholder="e.g., 123 Main St, A-45 Business Park, #456 Commercial Plaza"
                label="Business Address"
                importent={true}
                value={address}
                onChangeNumber={handleBusinessAddressChange}
                error={errorAddress}
                ref={addressRef}
            />

            {/* Example Box */}
           <CommonBox heading={'Example formats:'} backgroundColor={Colors.bgBlue50} borderColor={Colors.borderBlue300} >
                <View style={styles.exampleTags}>
                    {['123 Main St', '#456 Plaza', 'B/12 Tower', 'A-45 Business Park'].map((item, index) => (
                        <Text key={index} style={styles.exampleTag}>
                            {item}
                        </Text>
                    ))}
                </View>
                <Para text={`Enter your business address — we'll automatically extract the numbers for analysis.`} style={{color:Colors.textBlue600}}/>
            </CommonBox>

            <Warning text=" Your business address energy affects success, prosperity, and growth. We'll analyze how well it aligns with your personal numerology." />

            <Button text="Analyze Address" onPress={handleSubmit} />
        </Wrapper>
    );
};

export default Address;

const styles = StyleSheet.create({
    exampleBox: {
        backgroundColor: '#E8F1FC',
        padding: ms(12),
        borderRadius: ms(10),
        borderWidth: 1,
        borderColor: '#689af8',
        elevation: 2,
        marginTop: ms(15),
    },
    exampleTitle: {
        fontWeight: '700',
        fontSize: fs.m,
        color: '#3B5998',
        lineHeight: 24,
        marginBottom: ms(8),
    },
    exampleTags: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: ms(10),
       //marginBottom: ms(10),
    },
    exampleTag: {
        backgroundColor: '#CFE4FF',
        // paddingVertical: ms(6),
        padding: ms(5),
        // borderRadius: ms(6),
        fontSize: fs.sm,
        fontWeight: '600',
        color: '#2B6CB0',
    },
    exampleNote: {
        fontSize: fs.m,
        color: '#795548',
        lineHeight: 22,
        textAlign: 'justify',
    },
});