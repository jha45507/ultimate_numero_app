import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Alert,
} from 'react-native';
import React, { useRef, useState } from 'react';
import Wrapper from '../../../Wrapper';
import { Button, PremiumText } from '../../../../common/input';
import { RightResult } from '../../../../common/UsingChaldeanSystemDisclaimer';
import { H2, Para } from '../../../../common/TestTag';
import { Number_Input } from '../../../../common/Number_Input';
import { fs } from '../../../../common/fontSize';
import { moderateScale, ms } from 'react-native-size-matters';
import axios from 'axios';
import { API } from '@env';
import { userToken } from '../../../../utils/userToken';
import CommonBox from '../../../../common/commonBox';
import { Colors } from '../../../../common/color';

const BrandName = ({ navigation }) => {
  const [ownerName, setOwnerName] = useState('');
  const [dob, setDob] = useState('');
  const [brandNames, setBrandNames] = useState(['']);

  const [ownerError, setOwnerError] = useState('');
  const [dobError, setDobError] = useState('');
  const [brandNameErrors, setBrandNameErrors] = useState(['']);
  const [loading, setLoading] = useState(false);

  const brandNameRefs = useRef([]);
  const dobRef = useRef(null);
  const ownerNameRef = useRef(null);

  // ✅ Brand name change (same logic as LuckyNameInput)
  const handleBrandNameChange = (index, value) => {
    const regex = /^[a-zA-Z\s]*$/;
    if (!regex.test(value)) return;

    const updated = [...brandNames];
    updated[index] = value;
    setBrandNames(updated);

    const err = [...brandNameErrors];
    if (index === 0) {
      err[0] = value.trim() === '' ? 'Brand name is required' : '';
    } else {
      err[index] = value.trim() === '' ? 'Brand name is required' : '';
    }

    setBrandNameErrors(err);
  };

  const addBrandField = () => {
    if (brandNames.length < 5) {
      setBrandNames([...brandNames, '']);
      setBrandNameErrors([...brandNameErrors, '']);
    }
  };

  const removeBrandField = index => {
    if (brandNames.length > 1) {
      const updatedNames = [...brandNames];
      const updatedErrors = [...brandNameErrors];

      updatedNames.splice(index, 1);
      updatedErrors.splice(index, 1);

      setBrandNames(updatedNames);
      setBrandNameErrors(updatedErrors);
    }
  };
  const validateFullName = (value, min = 2, max = 100) => {
    const regex = new RegExp(`^[a-zA-Z\\s]{${min},${max}}$`);
    return regex.test(value.trim());
  };


  const resetFields = () => {
    setOwnerName('');
    setOwnerError('');
    setDob('');
    setDobError('');
    setBrandNames(['']);
    setBrandNameErrors(['']);
    ownerNameRef.current?.blur();
    dobRef.current?.blur();
    brandNameRefs.current.forEach(ref => ref?.blur());
  };

  // ✅ Submit with reference-style validation
  const submit = async () => {
    if (loading) return;
    setOwnerError('');
    setDobError('');
    setBrandNameErrors([...brandNameErrors]);

    // if (!ownerName.trim()) {
    //   setOwnerError('Full Name is required');
    //   return;
    // }
    // ✅ Validate name
    if (!ownerName || !ownerName.trim()) {
        return setOwnerError('Full Name is required');
    }

    if (!validateFullName(ownerName)) {
        return setOwnerError('Name must contain only letters and spaces (2-100 characters)');
    }

    if (!dob?.apiDate) {
      setDobError('Date of Birth is required');
      return;
    }

    const filledBrandNames = brandNames
      .map(n => n.trim())
      .filter(n => n !== '');

    if (filledBrandNames.length === 0) {
      const err = [...brandNameErrors];
      err[0] = 'Brand name is required';
      setBrandNameErrors(err);
      return;
    }

    let hasError = false;
    const err = [...brandNameErrors];

    brandNames.forEach((name, index) => {
      if (name.trim() === '') {
        err[index] = 'Brand name is required';
        hasError = true;
      }
    });

    setBrandNameErrors(err);
    if (hasError) return;

    const payload = {
      //ownerName: ownerName.trim(),
      ownerName: ownerName.replace(/\s+/g, ' ').trim(),
      ownerDateOfBirth: dob.apiDate,
      brandNames: filledBrandNames,
    };

    console.log('📦 API PAYLOAD:', payload);

    try {
      setLoading(true);
      const headers = await userToken();
      const res = await axios.post(
        `${API}business/brandNameCompatible`,
        payload,
        { headers }
      );

      if (res?.data?.success) {
          resetFields();
          navigation.navigate('BrandNameResults', {
          data: res.data.data,
        });
      }
    } catch (error) {
      console.log(error);
      Alert.alert("Something went wrong",);
    } finally {
      setLoading(false); // ✅ always stop loading
    }
  };

  return (
    <Wrapper>
      <PremiumText text="Discover how compatible your brand names are with the owner and partners based on numerological analysis." />

      <H2 text="Owner Details" />

      <Number_Input
        type="text"
        label="Full Name"
        placeholder="Enter Your Full Name"
        value={ownerName}
        onChangeNumber={(v) => {
          const clean = v.replace(/[^a-zA-Z\s]/g, '');
          setOwnerName(clean);
        }}
        //onChangeNumber={setOwnerName}
        error={ownerError}
        importent
        ref={ownerNameRef}
      />

      <Number_Input
        type="dob"
        label="Date Of Birth"
        placeholder="DD-MM-YYYY"
        value={dob}
        onChangeNumber={setDob}
        error={dobError}
        max
        importent
        ref={dobRef}
      />

      {brandNames.map((name, index) => (
        <View key={index} style={styles.nameRow}>
          <Number_Input
            label={`Brand Name ${index + 1}`}
            type="text"
            placeholder="Enter brand name"
            value={name}
            onChangeNumber={value =>
              handleBrandNameChange(index, value)
            }
            error={brandNameErrors[index]}
            importent
            ref={el => (brandNameRefs.current[index] = el)}
            style={{ flex: 1 }}
          />

          {brandNames.length > 1 && (
            <TouchableOpacity
              style={{ position: 'absolute', right: ms(5), top: ms(25) }}
              onPress={() => removeBrandField(index)}
            >
              <Text style={{ color: 'red', fontSize: fs.s, fontWeight: 'bold' }}>
                Delete
              </Text>
            </TouchableOpacity>
          )}
        </View>
      ))}

      {brandNames.length < 5 && (
        <TouchableOpacity onPress={addBrandField} style={styles.addBtn}>
          <Text style={styles.addBtnText}>+ Add Brand Name</Text>
        </TouchableOpacity>
      )}

      <Para text="You can add up to 5 brand names for comparison. Enter the exact brand names as you plan to use them." />
      <CommonBox backgroundColor={Colors.bgBlue50} borderColor={Colors.borderBlue300} >
         <Para text={`Your business name carries a specific vibration that can influence your business success, brand strength, and public response. The right alignment between your personal numbers and business name can support smoother growth and long-term achievements.`} style={{color:Colors.textBlue600,textAlign:'justify',fontSize:ms(14),fontWeight:'500'}}/>
      </CommonBox>
      {/* <RightResult text1="Your business name carries a specific vibration that can influence success, public trust, and long-term growth." /> */}

      <Button text="Check Brand Name Compatibility" onPress={submit} loading={loading} disabled={loading} />
    </Wrapper>
  );
};

export default BrandName;

const styles = StyleSheet.create({
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: moderateScale(10),
    position: 'relative',
  },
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
});
