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

const PartnerBusinessReportForm = ({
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
  const [errorPartner1FirstName, setErrorPartner1FirstName] = useState('');
  const [errorPartner1MiddleName, setErrorPartner1MiddleName] = useState('');
  const [errorPartner1LastName, setPartner1ErrorLastName] = useState('');
  const [errorPartner1Dob, setErrorPartner1Dob] = useState('');

  const [partner1FirstName, setPartner1FirstName] = useState('');
  const [partner1MiddleName, setPartner1MiddleName] = useState('');
  const [partner1LastName, setPartner1LastName] = useState('');
  const [partner1DateOfBirth, setPartner1DateOfBirth] = useState('');

  const partner1FirstNameRef = useRef(null);
  const partner1MiddleNameRef = useRef(null);
  const partner1LastNameRef = useRef(null);
  const partner1DobRef = useRef(null);

  //Partner 2
  const [partner2FirstName, setPartner2FirstName] = useState('');
  const [partner2MiddleName, setPartner2MiddleName] = useState('');
  const [partner2LastName, setPartner2LastName] = useState('');
  const [partner2DateOfBirth, setPartner2DateOfBirth] = useState('');

  const [errorPartner2FirstName, setErrorPartner2FirstName] = useState('');
  const [errorPartner2MiddleName, setErrorPartner2MiddleName] = useState('');
  const [errorPartner2LastName, setPartner2ErrorLastName] = useState('');
  const [errorPartner2Dob, setErrorPartner2Dob] = useState('');

  const partner2FirstNameRef = useRef(null);
  const partner2MiddleNameRef = useRef(null);
  const partner2LastNameRef = useRef(null);
  const partner2DobRef = useRef(null);

  //business details

  const [brandName, setBrandName] = useState('');
  const [businessAddress, setBusinessAddress] = useState('');

  const [errorBrandName, setErrorBrandName] = useState('');
  const [errorBusinessAddress, setErrorBusinessAddress] = useState('');

  const brandNameRef = useRef(null);
  const businessAddressRef = useRef(null);

  const resetFields = () => {
    setPartner1FirstName('');
    setPartner1MiddleName('');
    setPartner1LastName('');
    setPartner1DateOfBirth('');

    setPartner2FirstName('');
    setPartner2MiddleName('');
    setPartner2LastName('');
    setPartner2DateOfBirth('');

    setBrandName('');
    setBusinessAddress('');

    partner1FirstNameRef.current?.blur();
    partner1MiddleNameRef.current?.blur();
    partner1LastNameRef.current?.blur();
    partner1DobRef.current?.blur();

    partner2FirstNameRef.current?.blur();
    partner2MiddleNameRef.current?.blur();
    partner2LastNameRef.current?.blur();
    partner2DobRef.current?.blur();

    brandNameRef.current?.blur();
    businessAddressRef.current?.blur();
  };

  const validateName = (value, min = 2, max = 50) => {
    const regex = new RegExp(`^[a-zA-Z\\s]{${min},${max}}$`);
    return regex.test(value.trim());
  };

  const submit = async () => {
    // clear all errors
    setErrorPartner1FirstName('');
    setErrorPartner1MiddleName('');
    setPartner1ErrorLastName('');
    setErrorPartner1Dob('');

    setErrorPartner2FirstName('');
    setErrorPartner2MiddleName('');
    setPartner2ErrorLastName('');
    setErrorPartner2Dob('');

    setErrorBrandName('');
    setErrorBusinessAddress('');

    if (!partner1FirstName.trim()) {
      setErrorPartner1FirstName('First name is required');
      return;
    }

    if (!validateName(partner1FirstName)) {
      setErrorPartner1FirstName(
        'First name must contain only letters (2-50 characters)',
      );
      return;
    }

    if (partner1MiddleName && !validateName(partner1MiddleName)) {
      setErrorPartner1MiddleName(
        'Middle name must contain only letters (2-50 characters)',
      );
      return;
    }

    if (!partner1LastName.trim()) {
      setPartner1ErrorLastName('Last name is required');
      return;
    }

    if (!validateName(partner1LastName)) {
      setPartner1ErrorLastName(
        'Last name must contain only letters (2-50 characters)',
      );
      return;
    }

    if (!partner1DateOfBirth || !partner1DateOfBirth.apiDate) {
      setErrorPartner1Dob('Date of Birth is required');
      console.log('Validation Failed: DOB missing');
      return;
    }

    //partner 2

    if (!partner2FirstName.trim()) {
      setErrorPartner2FirstName('First name is required');
      return;
    }

    if (!validateName(partner2FirstName)) {
      setErrorPartner2FirstName(
        'First name must contain only letters (2-50 characters)',
      );
      return;
    }

    if (partner2MiddleName && !validateName(partner2MiddleName)) {
      setErrorPartner2MiddleName(
        'Middle name must contain only letters (2-50 characters)',
      );
      return;
    }

    if (!partner2LastName.trim()) {
      setPartner2ErrorLastName('Last name is required');
      return;
    }

    if (!validateName(partner2LastName)) {
      setPartner2ErrorLastName(
        'Last name must contain only letters (2-50 characters)',
      );
      return;
    }

    if (!partner2DateOfBirth || !partner2DateOfBirth.apiDate) {
      setErrorPartner2Dob('Date of Birth is required');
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
      partner1FirstName,
      partner1MiddleName,
      partner1LastName,
      partner1Dob: partner1DateOfBirth.apiDate, // ✅ STRING

      partner2FirstName,
      partner2MiddleName,
      partner2LastName,
      partner2Dob: partner2DateOfBirth.apiDate, // ✅ STRING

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
      const partner1FullName = `${finalPayload.partner1FirstName.trim()}${
        finalPayload.partner1MiddleName
          ? ' ' + finalPayload.partner1MiddleName.trim()
          : ''
      } ${finalPayload.partner1LastName.trim()}`;
      const partner2FullName = `${finalPayload.partner2FirstName.trim()}${
        finalPayload.partner2MiddleName
          ? ' ' + finalPayload.partner2MiddleName.trim()
          : ''
      } ${finalPayload.partner2LastName.trim()}`;
      // ✅ API FORMAT SAME AS WEB
      const paymentData = {
        reportId: report?._id,
        partners: [
          {
            name: partner1FullName,
            dateOfBirth: finalPayload.partner1Dob,
          },
          {
            name: partner2FullName,
            dateOfBirth: finalPayload.partner2Dob,
          },
        ],
        brandName: finalPayload.brandName.trim(),
        businessAddress: finalPayload.businessAddress.trim(),
      };

      console.log('FINAL API PAYLOAD:', paymentData);
      await handlePayment(paymentData);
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
        text={`🤝 Partnership Business Report`}
        textStyle={{ marginBottom: ms(0) }}
      >
        <Para
          text={`Get comprehensive numerological analysis for your partnership business including partner compatibility, brand name analysis, and success guidance for both partners.`}
        />
      </CommonCard>

      {/* <H2 text={'Partner 1 Details'} style={{marginTop:20}} /> */}
      <CommonBox heading={'Partner 1 Details'}>
        <Number_Input
          label="Partner 1 Name"
          placeholder="First Name"
          type="text"
          importent={true}
          error={errorPartner1FirstName}
          //onChangeNumber={setPartner1FirstName}
          onChangeNumber={v =>
            setPartner1FirstName(v.replace(/[^a-zA-Z]/g, ''))
          }
          value={partner1FirstName}
          ref={partner1FirstNameRef}
        />
        <Number_Input
          label=""
          placeholder="Middle Name (Optional)"
          type="text"
          importent={true}
          error={errorPartner1MiddleName}
          //onChangeNumber={setPartner1MiddleName}
          onChangeNumber={v =>
            setPartner1MiddleName(v.replace(/[^a-zA-Z]/g, ''))
          }
          value={partner1MiddleName}
          ref={partner1MiddleNameRef}
        />
        <Number_Input
          label=""
          placeholder="Last Name"
          type="text"
          importent={true}
          error={errorPartner1LastName}
          //onChangeNumber={setPartner1LastName}
          onChangeNumber={v => setPartner1LastName(v.replace(/[^a-zA-Z]/g, ''))}
          value={partner1LastName}
          ref={partner1LastNameRef}
        />
        <Para
          style={{
            marginVertical: moderateScale(0),
            fontSize: scale(10),
            fontWeight: '400',
            lineHeight: 15,
          }}
          text={`Enter partner 1's complete name as per official documents`}
        />

        <Number_Input
          ref={partner1DobRef}
          label="Partner 1 Date of Birth"
          placeholder="DD-MM-YYYY"
          type="dob"
          importent={true}
          max={true}
          error={errorPartner1Dob}
          onChangeNumber={setPartner1DateOfBirth}
          value={partner1DateOfBirth}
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

      <CommonBox heading={'Partner 2 Details'}>
        <Number_Input
          label="Partner 2 Name"
          placeholder="First Name"
          type="text"
          importent={true}
          error={errorPartner2FirstName}
          //onChangeNumber={setPartner2FirstName}
          onChangeNumber={v =>
            setPartner2FirstName(v.replace(/[^a-zA-Z]/g, ''))
          }
          value={partner2FirstName}
          ref={partner2FirstNameRef}
        />
        <Number_Input
          label=""
          placeholder="Middle Name (Optional)"
          type="text"
          importent={true}
          error={errorPartner2MiddleName}
          //onChangeNumber={setPartner2MiddleName}
          onChangeNumber={v =>
            setPartner2MiddleName(v.replace(/[^a-zA-Z]/g, ''))
          }
          value={partner2MiddleName}
          ref={partner2MiddleNameRef}
        />
        <Number_Input
          label=""
          placeholder="Last Name"
          type="text"
          importent={true}
          error={errorPartner2LastName}
          //onChangeNumber={setPartner2LastName}
          onChangeNumber={v => setPartner2LastName(v.replace(/[^a-zA-Z]/g, ''))}
          value={partner2LastName}
          ref={partner2LastNameRef}
        />
        <Para
          style={{
            marginVertical: moderateScale(0),
            fontSize: scale(10),
            fontWeight: '400',
            lineHeight: 15,
          }}
          text={`Enter partner 2's complete name as per official documents`}
        />

        <Number_Input
          ref={partner2DobRef}
          label="Partner 2 Date of Birth"
          placeholder="DD-MM-YYYY"
          type="dob"
          importent={true}
          max={true}
          error={errorPartner2Dob}
          onChangeNumber={setPartner2DateOfBirth}
          value={partner2DateOfBirth}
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
                  text="Partner 1 Details"
                  backgroundColor={Colors.bgGray50}
                >
                  <View style={styles.column}>
                    <Text style={styles.label}>Full Name</Text>
                    <Text style={styles.value}>
                      {finalPayload?.partner1FirstName}{' '}
                      {finalPayload?.partner1MiddleName}{' '}
                      {finalPayload?.partner1LastName}
                    </Text>
                  </View>

                  <View style={styles.column}>
                    <Text style={styles.label}>Date of Birth</Text>
                    <Text style={styles.value}>
                      {finalPayload?.partner1Dob
                        ? formatDate(finalPayload.partner1Dob)
                        : 'N/A'}
                    </Text>
                  </View>
                </CommonCard>

                <CommonCard
                  text="Partner 2 Details"
                  backgroundColor={Colors.bgGray50}
                >
                  <View style={styles.column}>
                    <Text style={styles.label}>Full Name</Text>
                    <Text style={styles.value}>
                      {finalPayload?.partner2FirstName}{' '}
                      {finalPayload?.partner2MiddleName}{' '}
                      {finalPayload?.partner2LastName}
                    </Text>
                  </View>

                  <View style={styles.column}>
                    <Text style={styles.label}>Date of Birth</Text>
                    <Text style={styles.value}>
                      {finalPayload?.partner2Dob
                        ? formatDate(finalPayload.partner2Dob)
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
                    {`I confirm that all the information provided above is correct and accurate for both partners. I understand that the partnership business report will be generated based on these details.`}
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

export default PartnerBusinessReportForm;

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
