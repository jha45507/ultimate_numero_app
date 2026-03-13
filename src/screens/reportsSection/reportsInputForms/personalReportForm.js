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

const PersonalReportForm = ({ navigation, report, onBack, handlePayment }) => {
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [finalPayload, setFinalPayload] = useState(null);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [house, setHouse] = useState('');
  const [selectedOption, setSelectedOption] = useState(null);
  const [open, setOpen] = useState(false);

  const [selectedHTypeOption, setSelectedHTypeOption] = useState(null);
  const [openHType, setHTypeOpen] = useState(false);

  const [errorFirstName, setErrorFirstName] = useState('');
  const [errorMiddleName, setErrorMiddleName] = useState('');
  const [errorLastName, setErrorLastName] = useState('');
  const [errorDob, setErrorDob] = useState('');
  const [errorPhone, setErrorPhone] = useState('');
  const [errorHouse, setErrorHouse] = useState('');
  const [errorHouseStatus, setErrorHouseStatus] = useState('');
  const [errorHouseStatusType, setErrorHouseStatusType] = useState('');

  const [errorSpouseDob, setErrorSpouseDob] = useState('');
  const [errorAadhar, setErrorAadhar] = useState('');
  const [errorPassport, setErrorPassport] = useState('');
  const [errorDriving, setErrorDriving] = useState('');
  const [errorBank, setErrorBank] = useState('');

  const [firstName, setFirstName] = useState('');
  const [middleName, setMiddleName] = useState('');
  const [lastName, setLastName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [phone, setPhoneNumber] = useState('');
  const [spouseDob, setSpouseDob] = useState('');
  const [aadharNumber, setAadharNumber] = useState('');
  const [passportNumber, setPassportNumber] = useState('');
  const [drivingNumber, setDrivingNumber] = useState('');
  const [bankNumber, setBankNumber] = useState('');

  const firstNameRef = useRef(null);
  const middleNameRef = useRef(null);
  const lastNameRef = useRef(null);
  const dobRef = useRef(null);
  const phoneRef = useRef(null);
  const houseRef = useRef(null);

  const spouseRef = useRef(null);
  const aadharRef = useRef(null);
  const passportRef = useRef(null);
  const drivingRef = useRef(null);
  const bankRef = useRef(null);

  //   const handlePhoneNumberChange = value => {
  //     const regex = /^\d{0,15}$/;
  //     if (regex.test(value)) {
  //       setPhoneNumber(value);
  //     }
  //   };

  const validatePhone = v => /^\d{8,15}$/.test(v);

  const validateAlphaNumericWithBoth = v => {
    if (v.length > 25) return false;
    const hasLetter = /[a-zA-Z]/.test(v);
    const hasNumber = /\d/.test(v);
    const onlyAlphaNum = /^[a-zA-Z0-9]+$/.test(v);

    return hasLetter && hasNumber && onlyAlphaNum;
  };

  const handleAadharChange = v => {
    const val = v.replace(/\D/g, '').slice(0, 12); // only digits + max 12
    setAadharNumber(val);
    if (val.length === 12 || val.length === 0) setErrorAadhar('');
  };

  const handlePassportChange = v => {
    const val = v.replace(/[^a-zA-Z0-9]/g, '').slice(0, 25);
    setPassportNumber(val);

    if (val && !validateAlphaNumericWithBoth(val)) {
      setErrorPassport('Must contain letters and numbers only');
    } else {
      setErrorPassport('');
    }
  };

  const handleDrivingChange = v => {
    const val = v.replace(/[^a-zA-Z0-9]/g, '').slice(0, 25);
    setDrivingNumber(val);

    if (val && !validateAlphaNumericWithBoth(val)) {
      setErrorDriving('Must contain letters and numbers only');
    } else {
      setErrorDriving('');
    }
  };

  const handleBankChange = v => {
    const val = v.replace(/\D/g, '').slice(0, 18); // only digits + max 18
    setBankNumber(val);
    setErrorBank('');
  };

  const [items, setItems] = useState([
    //{ label: 'Select Housing Status', value: '' },
    { label: 'Owned', value: 'Owned' },
    { label: 'Rented', value: 'Rented' },
    // { label: 'Company Provided', value: 'Rented' },
  ]);

  const [itemsType, setItemsType] = useState([
    { label: 'Existing House', value: 'Existing' },
    { label: 'New House', value: 'New' },
  ]);

  const resetFields = () => {
    setFirstName('');
    setMiddleName('');
    setLastName('');
    setDateOfBirth('');
    setPhoneNumber('');
    setHouse('');
    setSelectedOption(null);
    setSelectedHTypeOption(null);
    setSpouseDob('');
    setAadharNumber('');
    setPassportNumber('');
    setDrivingNumber('');
    setBankNumber('');

    firstNameRef.current?.blur();
    middleNameRef.current?.blur();
    lastNameRef.current?.blur();
    dobRef.current?.blur();
    phoneRef.current?.blur();
    houseRef.current?.blur();
    spouseRef.current?.blur();
    aadharRef.current?.blur();
    passportRef.current?.blur();
    drivingRef.current?.blur();
    bankRef.current?.blur();
  };

  const validateName = (value, min = 2, max = 50) => {
    const regex = new RegExp(`^[a-zA-Z\\s]{${min},${max}}$`);
    return regex.test(value.trim());
  };

  const submit = async () => {
    // clear all errors
    setErrorFirstName('');
    setErrorMiddleName('');
    setErrorLastName('');
    setErrorDob('');
    setErrorPhone('');
    setErrorHouse('');
    setErrorHouseStatus('');
    setErrorHouseStatusType('');
    setErrorSpouseDob('');
    setErrorAadhar('');
    setErrorPassport('');
    setErrorDriving('');
    setErrorBank('');

    // --------------------
    // REQUIRED VALIDATION
    // --------------------

    // REQUIRED
    // if (!firstName.trim()) return setErrorFirstName('First name is required');
    // if (!lastName.trim()) return setErrorLastName('Last name is required');
    // --------------------
    // NAME VALIDATION
    // --------------------

    if (!firstName.trim()) {
      setErrorFirstName('First name is required');
      return;
    }

    if (!validateName(firstName)) {
      setErrorFirstName(
        'First name must contain only letters (2-50 characters)',
      );
      return;
    }

    if (middleName && !validateName(middleName)) {
      setErrorMiddleName(
        'Middle name must contain only letters (2-50 characters)',
      );
      return;
    }

    if (!lastName.trim()) {
      setErrorLastName('Last name is required');
      return;
    }

    if (!validateName(lastName)) {
      setErrorLastName('Last name must contain only letters (2-50 characters)');
      return;
    }

    //if (!dateOfBirth) return setErrorDob('Date of birth is required');
    if (!dateOfBirth || !dateOfBirth.apiDate) {
      setErrorDob('Date of Birth is required');
      console.log('Validation Failed: DOB missing');
      return;
    }
    if (!phone || !validatePhone(phone))
      return setErrorPhone('Enter valid phone number');
    if (!house.trim()) return setErrorHouse('House number is required');
    if (!selectedOption)
      return setErrorHouseStatus('Housing status is required');
    if (!selectedHTypeOption)
      return setErrorHouseStatusType('House type is required');

    let hasError = false;

    if (aadharNumber) {
      if (!/^\d{12}$/.test(aadharNumber)) {
        setErrorAadhar('Aadhar must be exactly 12 digits');
        hasError = true;
      }
    }

    if (passportNumber) {
      if (!validateAlphaNumericWithBoth(passportNumber)) {
        setErrorPassport('Passport must contain both letters and numbers');
        hasError = true;
      }
    }

    if (drivingNumber) {
      if (!validateAlphaNumericWithBoth(drivingNumber)) {
        setErrorDriving(
          'Driving license must contain both letters and numbers',
        );
        hasError = true;
      }
    }

    if (bankNumber) {
      if (!/^\d{9,18}$/.test(bankNumber)) {
        setErrorBank('Bank account must be 9 to 18 digits');
        hasError = true;
      }
    }

    if (hasError) return; // 🚫 STOP HERE – modal will NOT open

    // --------------------
    // PAYLOAD
    // --------------------

    // const payload = {
    //   firstName,
    //   middleName,
    //   lastName,
    //   dateOfBirth,
    //   phone,
    //   houseNumber: house.trim(),
    //   housingStatus: selectedOption,
    //   houseType: selectedHTypeOption,

    //   spouseDob: spouseDob || null,
    //   aadharNumber: aadharNumber || null,
    //   passportNumber: passportNumber || null,
    //   drivingNumber: drivingNumber || null,
    //   bankNumber: bankNumber || null,
    // };
    const payload = {
      firstName,
      middleName,
      lastName,
      phone,
      houseNumber: house.trim(),
      housingStatus: selectedOption,
      houseType: selectedHTypeOption,

      dob: dateOfBirth.apiDate, // ✅ STRING
      spouseDOB: spouseDob?.apiDate || '',

      aadharNumber: aadharNumber || '',
      passportNumber: passportNumber || '',
      drivingLicenseNumber: drivingNumber || '',
      accountNumber: bankNumber || '',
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

      //const fullName = `${finalPayload.firstName} ${finalPayload.middleName ? finalPayload.middleName + ' ' : ''}${finalPayload.lastName}`;
      const fullName = `${finalPayload.firstName.trim()}${
        finalPayload.middleName ? ' ' + finalPayload.middleName.trim() : ''
      } ${finalPayload.lastName.trim()}`;

      //console.log('✅ FINAL PAYLOAD', finalRequestPayload);
      //setShowVerificationModal(false);
      await handlePayment({ ...finalPayload, fullName });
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
      {/* <PremiumText text="Discover if your house number is compatible with your married life. Enter both partners' details to analyze numerological harmony." /> */}

      <H2 text={'Complete Your Personal Details'} />
      <Para
        text={
          'Please fill in your information to generate your comprehensive personal numerology report'
        }
      />

      <Number_Input
        label="Full Name"
        placeholder="First Name"
        type="text"
        importent={true}
        error={errorFirstName}
        //onChangeNumber={setFirstName}
        onChangeNumber={v => setFirstName(v.replace(/[^a-zA-Z]/g, ''))}
        value={firstName}
        ref={firstNameRef}
      />
      <Number_Input
        label=""
        placeholder="Middle Name (Optional)"
        type="text"
        importent={true}
        error={errorMiddleName}
        //onChangeNumber={setMiddleName}
        onChangeNumber={v => setMiddleName(v.replace(/[^a-zA-Z]/g, ''))}
        value={middleName}
        ref={middleNameRef}
      />
      <Number_Input
        label=""
        placeholder="Last Name"
        type="text"
        importent={true}
        error={errorLastName}
        //onChangeNumber={setLastName}
        onChangeNumber={v => setLastName(v.replace(/[^a-zA-Z]/g, ''))}
        value={lastName}
        ref={lastNameRef}
      />
      <Para
        style={{
          marginVertical: moderateScale(0),
          fontSize: scale(10),
          fontWeight: '400',
          lineHeight: 15,
        }}
        text="Enter your complete name as per official documents"
      />

      <Number_Input
        ref={dobRef}
        label="Date of Birth"
        placeholder="DD-MM-YYYY"
        type="dob"
        importent={true}
        max={true}
        error={errorDob}
        onChangeNumber={setDateOfBirth}
        value={dateOfBirth}
      />
      <Para
        style={{
          marginVertical: moderateScale(0),
          fontSize: scale(10),
          fontWeight: '400',
          lineHeight: 15,
        }}
        text="Your birth date is crucial for accurate numerological analysis"
      />

      <Number_Input
        ref={phoneRef}
        label="Phone Number"
        type="number"
        placeholder="Enter your phone number"
        onChangeNumber={setPhoneNumber}
        value={phone}
        error={errorPhone}
        importent={true}
        max={15}
      />
      <Para
        style={{
          marginVertical: moderateScale(0),
          fontSize: scale(10),
          fontWeight: '400',
          lineHeight: 15,
        }}
        text="Enter 8-15 digit phone number without country code"
      />

      <Number_Input
        ref={houseRef}
        label="House Number"
        placeholder="e.g., E22, A-45, 123, B-502,"
        type="text"
        importent={true}
        onChangeNumber={setHouse}
        value={house}
        error={errorHouse}
      />
      <Para
        style={{
          marginVertical: moderateScale(0),
          fontSize: scale(10),
          fontWeight: '400',
          lineHeight: 15,
        }}
        text="Enter your current residence house/flat number for house numerology analysis"
      />

      <>
        <View style={[styles.dropdownWrapper, { zIndex: 3000 }]}>
          <DropDownPicker
            open={open}
            value={selectedOption}
            items={items}
            setOpen={setOpen}
            setValue={setSelectedOption}
            setItems={setItems}
            placeholder={`Select Housing Status`}
            style={styles.dropdown}
            dropDownContainerStyle={styles.dropDownContainer}
            textStyle={styles.text}
            listMode="SCROLLVIEW"
            zIndex={3000}
            zIndexInverse={1000}
            dropDownDirection="BOTTOM"
            autoScroll={false}
            keyboardShouldPersistTaps="handled"
          />
        </View>
        <Para
          style={{ fontSize: scale(10), fontWeight: '400', lineHeight: 15 }}
          text="Select your current housing status for house numerology analysis"
        />
        {errorHouseStatus ? (
          <Text style={{ color: 'red', marginTop: ms(0) }}>
            {errorHouseStatus}
          </Text>
        ) : null}

        <View style={[styles.dropdownWrapper, { zIndex: 2000 }]}>
          <DropDownPicker
            open={openHType}
            value={selectedHTypeOption}
            items={itemsType}
            setOpen={setHTypeOpen}
            setValue={setSelectedHTypeOption}
            setItems={setItemsType}
            placeholder={`Select House Type`}
            style={styles.dropdown}
            dropDownContainerStyle={styles.dropDownContainer}
            textStyle={styles.text}
            listMode="SCROLLVIEW"
            dropDownDirection="BOTTOM"
            zIndex={2000}
            zIndexInverse={2000}
            autoScroll={false}
            keyboardShouldPersistTaps="handled"
          />
        </View>
        <Para
          style={{ fontSize: scale(10), fontWeight: '400', lineHeight: 15 }}
          text="Select the type of your house for house numerology analysis"
        />
        {errorHouseStatusType ? (
          <Text style={{ color: 'red', marginTop: ms(0) }}>
            {errorHouseStatusType}
          </Text>
        ) : null}
      </>

      <H2
        text={`Optional Information`}
        style={{ color: Colors.text, paddingTop: ms(20) }}
      />
      <Para text={'These fields are optional and will enhance your report'} />

      <Number_Input
        ref={spouseRef}
        label="Spouse Date of Birth"
        placeholder="DD-MM-YYYY"
        type="dob"
        max={true}
        error={errorSpouseDob}
        onChangeNumber={setSpouseDob}
        value={spouseDob}
      />
      <Para
        style={{
          marginVertical: moderateScale(0),
          fontSize: scale(10),
          fontWeight: '400',
          lineHeight: 15,
        }}
        text="Optional: Helps analyze relationship compatibility"
      />

      <Number_Input
        ref={aadharRef}
        label="Aadhar Number"
        type="number"
        placeholder="Enter 12-digit Aadhar number"
        onChangeNumber={handleAadharChange}
        value={aadharNumber}
        error={errorAadhar}
        max={12}
      />
      <Para
        style={{
          marginVertical: moderateScale(0),
          fontSize: scale(10),
          fontWeight: '400',
          lineHeight: 15,
        }}
        text="Optional: 12-digit number without spaces"
      />

      <Number_Input
        ref={passportRef}
        label="Passport Number"
        placeholder="Enter your passport number"
        type="text"
        onChangeNumber={handlePassportChange}
        value={passportNumber}
        error={errorPassport}
        max={25}
      />
      <Para
        style={{
          marginVertical: moderateScale(0),
          fontSize: scale(10),
          fontWeight: '400',
          lineHeight: 15,
        }}
        text="Optional: Your official passport number"
      />

      <Number_Input
        ref={drivingRef}
        label="Driving License Number"
        placeholder="Enter your driving license number"
        type="text"
        onChangeNumber={handleDrivingChange}
        value={drivingNumber}
        error={errorDriving}
        max={25}
      />
      <Para
        style={{
          marginVertical: moderateScale(0),
          fontSize: scale(10),
          fontWeight: '400',
          lineHeight: 15,
        }}
        text="Optional: Your driving license number"
      />

      <Number_Input
        ref={bankRef}
        label="Bank Account Number"
        type="number"
        placeholder="Enter your bank account number"
        onChangeNumber={handleBankChange}
        value={bankNumber}
        error={errorBank}
        max={18}
      />
      <Para
        style={{
          marginVertical: moderateScale(0),
          fontSize: scale(10),
          fontWeight: '400',
          lineHeight: 15,
        }}
        text="Optional: Your bank account number"
      />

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
                  text="Required Information"
                  backgroundColor={Colors.bgGray50}
                >
                  <View style={styles.column}>
                    <Text style={styles.label}>Full Name</Text>
                    <Text style={styles.value}>
                      {finalPayload?.firstName} {finalPayload?.middleName}{' '}
                      {finalPayload?.lastName}
                    </Text>
                  </View>
                  <View style={styles.column}>
                    <Text style={styles.label}>Phone Number</Text>
                    <Text style={styles.value}>{finalPayload?.phone}</Text>
                  </View>
                  <View style={styles.column}>
                    <Text style={styles.label}>Date of Birth</Text>
                    <Text style={styles.value}>
                      {finalPayload?.dob ? formatDate(finalPayload.dob) : 'N/A'}
                    </Text>

                    {/* <Text style={styles.value}>{formatDate(finalPayload?.dateOfBirth.apiDate)}</Text> */}
                  </View>
                  <View style={styles.column}>
                    <Text style={styles.label}>House Number</Text>
                    <Text style={styles.value}>
                      {finalPayload?.houseNumber} [
                      {finalPayload?.housingStatus + ' House'}]
                    </Text>
                  </View>
                  {/* <GradientButton style={{marginBottom:0,marginTop:ms(20)}} width="100%" icon={{ type: 'FontAwesome', name: 'pencil', }} size={15} text={"EDIT PROFILE"} onPress={handleAccessProfile}/> */}
                </CommonCard>

                {(finalPayload?.spouseDOB ||
                  finalPayload?.aadharNumber ||
                  finalPayload?.passportNumber ||
                  finalPayload?.drivingNumber ||
                  finalPayload?.bankNumber) && (
                  <CommonCard
                    text="Additional Information (Optional)"
                    backgroundColor={Colors.bgGray50}
                  >
                    {/* {finalPayload?.spouseDob && ( */}
                    {finalPayload?.spouseDOB && (
                      <View style={styles.column}>
                        <Text style={styles.label}>Spouse Date of Birth</Text>
                        <Text style={styles.value}>
                          {/* {formatDate(finalPayload.spouseDob.apiDate)} */}
                          {formatDate(finalPayload.spouseDOB)}
                        </Text>
                      </View>
                    )}

                    {finalPayload?.aadharNumber && (
                      <View style={styles.column}>
                        <Text style={styles.label}>Aadhar Number</Text>
                        <Text style={styles.value}>
                          {finalPayload.aadharNumber}
                        </Text>
                      </View>
                    )}

                    {finalPayload?.passportNumber && (
                      <View style={styles.column}>
                        <Text style={styles.label}>Passport Number</Text>
                        <Text style={styles.value}>
                          {finalPayload.passportNumber}
                        </Text>
                      </View>
                    )}

                    {finalPayload?.drivingNumber && (
                      <View style={styles.column}>
                        <Text style={styles.label}>Driving License Number</Text>
                        <Text style={styles.value}>
                          {finalPayload.drivingNumber}
                        </Text>
                      </View>
                    )}
                    {/* 
                  {finalPayload?.bankNumber && (
                    <View style={styles.column}>
                      <Text style={styles.label}>Bank Account</Text>
                      <Text style={styles.value}>{finalPayload.bankNumber}</Text>
                    </View>
                  )} */}
                  </CommonCard>
                )}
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
                    I confirm that all the details above are correct. I
                    understand that my report will be generated based on this
                    information.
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

export default PersonalReportForm;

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
