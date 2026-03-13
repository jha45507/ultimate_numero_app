import {
  StyleSheet,
  Text,
  View,
  Modal,
  ScrollView,
  TouchableOpacity,
  Pressable,
  Alert,
} from 'react-native';
import React, { useRef, useState } from 'react';
import axios from 'axios';
import { API } from '@env';
import Wrapper from '../../Wrapper';
import { Button, PremiumText } from '../../../common/input';
import { H2, Para } from '../../../common/TestTag';
import { Number_Input } from '../../../common/Number_Input';
import DropDownPicker from 'react-native-dropdown-picker';
import CommonBox from '../../../common/commonBox';
import { moderateScale, ms, scale } from 'react-native-size-matters';
import { fs } from '../../../common/fontSize';
import { Colors } from '../../../common/color';
import { userToken } from '../../../utils/userToken';
import LinearGradient from 'react-native-linear-gradient';
import { Warning } from '../../../common/UsingChaldeanSystemDisclaimer';
import CommonCard from '../../../common/commonCard';
import Icon from '../../../common/icons';
import { formatDate } from '../../../utils/dateCalculationFunction';

const SingleBusinessReportForm = ({
  navigation,
  report,
  onBack,
  handlePayment,
}) => {
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [finalPayload, setFinalPayload] = useState(null);

  const [isSubmitting, setIsSubmitting] = useState(false);

  //Partner 1
  const [errorOwnerFirstName, setErrorOwnerFirstName] = useState('');
  const [errorOwnerMiddletName, setErrorOwnerMiddleName] = useState('');
  const [errorOwnerLastName, setErrorOwnerLastName] = useState('');
  const [errorOwnerDob, setErrorOwnerDob] = useState('');

  const [ownerFirstName, setOwnerFirstName] = useState('');
  const [ownerMiddleName, setOwnerMiddleName] = useState('');
  const [ownerLastName, setOwnerLastName] = useState('');
  const [ownerDOB, setOwnerDob] = useState('');

  const ownerFirstNameRef = useRef(null);
  const ownerMiddleNameRef = useRef(null);
  const ownerLastNameRef = useRef(null);
  const ownerDobRef = useRef(null);

  //business details

  const [brandName, setBrandName] = useState('');
  const [businessAddress, setBusinessAddress] = useState('');

  const [errorBrandName, setErrorBrandName] = useState('');
  const [errorBusinessAddress, setErrorBusinessAddress] = useState('');

  const brandNameRef = useRef(null);
  const businessAddressRef = useRef(null);

  const resetFields = () => {
    setOwnerFirstName('');
    setOwnerMiddleName('');
    setOwnerLastName('');
    setOwnerDob('');

    setBrandName('');
    setBusinessAddress('');

    ownerFirstNameRef.current?.blur();
    ownerMiddleNameRef.current?.blur();
    ownerLastNameRef.current?.blur();
    ownerDobRef.current?.blur();

    brandNameRef.current?.blur();
    businessAddressRef.current?.blur();
  };

  const validateName = (value, min = 2, max = 50) => {
    const regex = new RegExp(`^[a-zA-Z\\s]{${min},${max}}$`);
    return regex.test(value.trim());
  };

  const submit = async () => {
    // clear all errors
    setErrorOwnerFirstName('');
    setErrorOwnerMiddleName('');
    setErrorOwnerLastName('');
    setErrorOwnerDob('');

    setErrorBrandName('');
    setErrorBusinessAddress('');

    if (!ownerFirstName.trim()) {
      setErrorOwnerFirstName('First name is required');
      return;
    }

    if (!validateName(ownerFirstName)) {
      setErrorOwnerFirstName(
        'First name must contain only letters (2-50 characters)',
      );
      return;
    }

    if (ownerMiddleName && !validateName(ownerMiddleName)) {
      setErrorOwnerMiddleName(
        'Middle name must contain only letters (2-50 characters)',
      );
      return;
    }

    if (!ownerLastName.trim()) {
      setErrorOwnerLastName('Last name is required');
      return;
    }

    if (!validateName(ownerLastName)) {
      setErrorOwnerLastName(
        'Last name must contain only letters (2-50 characters)',
      );
      return;
    }

    if (!ownerDOB || !ownerDOB.apiDate) {
      setErrorOwnerDob('Date of Birth is required');
      console.log('Validation Failed: DOB missing');
      return;
    }

    //business section

    if (!brandName.trim()) {
      setErrorBrandName('Brand name is required');
      return;
    }

    if (!validateName(brandName)) {
      setErrorBrandName(
        'Brand name must contain only letters (2-50 characters)',
      );
      return;
    }

    if (!businessAddress.trim()) {
      setErrorBusinessAddress('Business address is required');
      return;
    }

    // if (!validateName(businessAddress)) {
    // setErrorBusinessAddress('Business address must contain only letters (2-50 characters)');
    // return;
    // }

    const payload = {
      ownerFirstName,
      ownerMiddleName,
      ownerLastName,
      ownerDateOfBirth: ownerDOB.apiDate, // ✅ STRING

      brandName: brandName.trim(),
      businessAddress: businessAddress,
    };

    console.log('Submitting payload:', payload);
    // 👉 STORE PAYLOAD AND OPEN MODAL
    setFinalPayload(payload);
    setIsConfirmed(false);
    setShowVerificationModal(true);
  };

  const handleConfirmSubmit = async () => {
    if (!isConfirmed) {
      Alert.alert('Please confirm your details');
      return;
    }

    try {
      setIsSubmitting(true);
      const ownerFullName = `${finalPayload.ownerFirstName.trim()}${
        finalPayload.ownerMiddleName
          ? ' ' + finalPayload.ownerMiddleName.trim()
          : ''
      } ${finalPayload.ownerLastName.trim()}`;
      // ✅ API FORMAT SAME AS WEB
      const paymentData = {
        reportId: report?._id,
        ownerName: ownerFullName,
        ownerDateOfBirth: finalPayload.ownerDateOfBirth,
        brandName: finalPayload.brandName.trim(),
        businessAddress: finalPayload.businessAddress.trim(),
      };

      console.log('FINAL API PAYLOAD:', paymentData);
      await handlePayment(paymentData);
      // await handlePayment({...finalPayload, ownerFullName});
      //await handlePayment({ ...finalPayload, partner1FullName,partner2FullName });
      setIsSubmitting(false);
      setShowVerificationModal(false);
      resetFields();
    } catch (e) {
      console.log(e);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View style={{ flex: 1, paddingHorizontal: 10 }}>
      <CommonCard
        text={`💼 Single Business Report`}
        textStyle={{ marginBottom: ms(0) }}
      >
        <Para
          text={`Get comprehensive numerological analysis for your business including brand name compatibility, owner's favorable numers, and business success guidance`}
        />
      </CommonCard>

      {/* <H2 text={'Partner 1 Details'} style={{marginTop:20}} /> */}
      <CommonBox heading={'Owner Details'}>
        <Number_Input
          label="Owner Name"
          placeholder="First Name"
          type="text"
          importent={true}
          error={errorOwnerFirstName}
          //onChangeNumber={setOwnerFirstName}
          onChangeNumber={v => setOwnerFirstName(v.replace(/[^a-zA-Z]/g, ''))}
          value={ownerFirstName}
          ref={ownerFirstNameRef}
        />
        <Number_Input
          label=""
          placeholder="Middle Name (Optional)"
          type="text"
          importent={true}
          error={errorOwnerMiddletName}
          //onChangeNumber={setOwnerMiddleName}
          onChangeNumber={v => setOwnerMiddleName(v.replace(/[^a-zA-Z]/g, ''))}
          value={ownerMiddleName}
          ref={ownerMiddleNameRef}
        />
        <Number_Input
          label=""
          placeholder="Last Name"
          type="text"
          importent={true}
          error={errorOwnerLastName}
          //onChangeNumber={setOwnerLastName}
          onChangeNumber={v => setOwnerLastName(v.replace(/[^a-zA-Z]/g, ''))}
          value={ownerLastName}
          ref={ownerLastNameRef}
        />
        <Para
          style={{
            marginVertical: moderateScale(0),
            fontSize: scale(10),
            fontWeight: '400',
            lineHeight: 15,
          }}
          text={`Enter owner's complete name as per official documents`}
        />

        <Number_Input
          ref={ownerDobRef}
          label="Owner Date of Birth"
          placeholder="DD-MM-YYYY"
          type="dob"
          importent={true}
          max={true}
          error={errorOwnerDob}
          onChangeNumber={setOwnerDob}
          value={ownerDOB}
        />
        <Para
          style={{
            marginVertical: moderateScale(0),
            fontSize: scale(10),
            fontWeight: '400',
            lineHeight: 15,
          }}
          text="Birth date is essential for compatibility analysis"
        />
      </CommonBox>

      <CommonBox heading={'Business Details'}>
        <Number_Input
          label="Brand/Business Name"
          placeholder="Enter your business or brand name"
          type="text"
          importent={true}
          error={errorBrandName}
          onChangeNumber={v => setBrandName(v)}
          // onChangeNumber={(v) => setBrandName(v.replace(/\s/g, ''))}
          value={brandName}
          ref={brandNameRef}
        />
        <Para
          style={{
            marginVertical: moderateScale(0),
            fontSize: scale(10),
            fontWeight: '400',
            lineHeight: 15,
          }}
          text={`Your business name will be analyzed for numerological compatibility with both partners`}
        />

        <Number_Input
          label="Business Address"
          placeholder="Enter complete business address"
          type="multiline"
          importent={true}
          error={errorBusinessAddress}
          onChangeNumber={v => setBusinessAddress(v)}
          // onChangeNumber={(v) => setBusinessAddress(v.replace(/\s/g, ''))}
          value={businessAddress}
          ref={businessAddressRef}
        />
        <View style={{ marginTop: 90 }}></View>
        <Para
          style={{
            marginVertical: moderateScale(0),
            fontSize: scale(10),
            fontWeight: '400',
            lineHeight: 15,
          }}
          text="Include complete address for location-based numerological analysis"
        />
      </CommonBox>

      <Button text="Submit" onPress={submit} />

      <Modal
        visible={showVerificationModal}
        transparent
        animationType="fade"
        statusBarTranslucent
      >
        <View style={styles.overlay}>
          <View style={styles.container}>
            <LinearGradient
              colors={[Colors.primary, Colors.secondary]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <View style={{ padding: 20 }}>
                <Text style={styles.title}>Verify Your Details</Text>
                <Text style={styles.subtitle}>
                  Please review all information carefully
                </Text>
              </View>
            </LinearGradient>

            <View style={styles.container2}>
              <ScrollView
                style={{ maxHeight: 460 }}
                showsVerticalScrollIndicator={false}
              >
                <Warning
                  title={'⚠️ Important:'}
                  titleColor={Colors.textBlue800}
                  containerStyle={{ marginTop: moderateScale(0) }}
                  showIcon={false}
                  borderColor={Colors.borderBlue300}
                  backgroundColor={Colors.bgBlue50}
                  textColor={Colors.textBlue600}
                  text={
                    ' Your numerology report will be generated based on the details below. Please check everything carefully before confirming.'
                  }
                />
                <CommonCard
                  text="Owner Details"
                  backgroundColor={Colors.bgGray50}
                >
                  <View style={styles.column}>
                    <Text style={styles.label}>Full Name</Text>
                    <Text style={styles.value}>
                      {finalPayload?.ownerFirstName}{' '}
                      {finalPayload?.ownerMiddleName}{' '}
                      {finalPayload?.ownerLastName}
                    </Text>
                  </View>

                  <View style={styles.column}>
                    <Text style={styles.label}>Date of Birth</Text>
                    <Text style={styles.value}>
                      {finalPayload?.ownerDateOfBirth
                        ? formatDate(finalPayload.ownerDateOfBirth)
                        : 'N/A'}
                    </Text>
                  </View>
                </CommonCard>

                <CommonCard
                  text="Business Details"
                  backgroundColor={Colors.bgGray50}
                >
                  <View style={styles.column}>
                    <Text style={styles.label}>Brand Name</Text>
                    <Text style={styles.value}>{finalPayload?.brandName}</Text>
                  </View>

                  <View style={styles.column}>
                    <Text style={styles.label}>Business Address</Text>
                    <Text style={styles.value}>
                      {finalPayload?.businessAddress}
                    </Text>
                  </View>
                </CommonCard>
              </ScrollView>

              <View style={styles.checkboxRow}>
                <TouchableOpacity
                  style={styles.checkboxContainer}
                  onPress={() => setIsConfirmed(!isConfirmed)}
                  activeOpacity={0.7}
                >
                  <Icon
                    type={'Ionicons'}
                    name={isConfirmed ? 'checkbox' : 'square-outline'}
                    size={20}
                    color={isConfirmed ? Colors.textPurple900 : Colors.text}
                  />

                  <Text style={styles.checkboxText}>
                    {`I confirm that all the information provided above is correct and accurate. I understand that the business report will be generated based on these details.`}
                  </Text>
                </TouchableOpacity>
              </View>

              <View style={styles.buttonRow}>
                <TouchableOpacity
                  style={styles.editBtn}
                  onPress={() => setShowVerificationModal(false)}
                >
                  <Text
                    style={{ color: Colors.labelColor, fontSize: scale(12) }}
                  >
                    Edit Details
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.confirmBtn, !isConfirmed && { opacity: 0.5 }]}
                  disabled={!isConfirmed || isSubmitting}
                  onPress={handleConfirmSubmit}
                >
                  <Text style={{ color: Colors.white, fontSize: scale(12) }}>
                    {isSubmitting
                      ? 'Processing...'
                      : 'Confirm & Generate Report'}
                  </Text>
                </TouchableOpacity>
              </View>

              {/* </ScrollView> */}
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default SingleBusinessReportForm;

const styles = StyleSheet.create({
  dropdownWrapper: {
    width: '100%',
    marginTop: ms(12),
  },
  dropdown: {
    borderColor: '#D1D5DB', // gray-300
    borderRadius: 8,
    paddingHorizontal: 8,
    backgroundColor: '#fff',
    height: moderateScale(44),
  },
  dropDownContainer: {
    borderColor: '#D1D5DB',
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  text: {
    fontSize: ms(14),
    color: Colors.text,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 16,
  },
  container: {
    backgroundColor: '#fff',
    borderRadius: 12,
    //padding: 16,
    overflow: 'hidden',
  },
  container2: {
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
    color: Colors.white,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 5,
    color: Colors.white,
  },
  checkboxRow: {
    marginTop: ms(15),
  },

  checkboxContainer: {
    flexDirection: 'row',
    //alignItems: 'center',
  },

  checkboxText: {
    //marginLeft: ms(10),
    fontSize: scale(10),
    color: Colors.text,
    fontWeight: '500',
    paddingHorizontal: 10,
  },

  buttonRow: {
    flexDirection: 'row',
    marginTop: 15,
  },
  editBtn: {
    flex: 1,
    padding: 12,
    backgroundColor: '#eee',
    alignItems: 'center',
    borderRadius: 8,
    marginRight: 10,
  },
  confirmBtn: {
    flex: 2,
    padding: 12,
    backgroundColor: '#4F46E5',
    alignItems: 'center',
    borderRadius: 8,
  },

  column: {
    flexDirection: 'column',
    //justifyContent: 'space-between',
    //alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f1f1',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f1f1',
  },
  label: {
    fontSize: scale(11),
    fontWeight: '500',
    color: Colors.text, // gray-600
  },
  value: {
    fontSize: scale(13),
    fontWeight: '500',
    color: Colors.black,
    marginTop: 5,
  },
});
