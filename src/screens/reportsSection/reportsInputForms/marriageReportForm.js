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

const MarriageReportForm = ({ navigation, report, onBack, handlePayment }) => {
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [finalPayload, setFinalPayload] = useState(null);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [house, setHouse] = useState('');
  const [selectedOption, setSelectedOption] = useState(null);
  const [open, setOpen] = useState(false);

  const [selectedHTypeOption, setSelectedHTypeOption] = useState(null);
  const [openHType, setHTypeOpen] = useState(false);

  const [errorHouse, setErrorHouse] = useState('');
  const [errorHouseStatus, setErrorHouseStatus] = useState('');
  const [errorHouseStatusType, setErrorHouseStatusType] = useState('');

  //Groom
  const [errorGroomFirstName, setErrorGroomFirstName] = useState('');
  const [errorGroomMiddleName, setErrorGroomMiddleName] = useState('');
  const [errorGroomLastName, setErrorGroomLastName] = useState('');
  const [errorGroomDob, setErrorGroomDob] = useState('');

  const [groomFirstName, setGroomFirstName] = useState('');
  const [groomMiddleName, setGroomMiddleName] = useState('');
  const [groomLastName, setGroomLastName] = useState('');
  const [groomDateOfBirth, setGroomDateOfBirth] = useState('');

  const groomFirstNameRef = useRef(null);
  const groomMiddleNameRef = useRef(null);
  const groomLastNameRef = useRef(null);
  const groomDobRef = useRef(null);

  //Bride
  const [brideFirstName, setBrideFirstName] = useState('');
  const [brideMiddleName, setBrideMiddleName] = useState('');
  const [brideLastName, setBrideLastName] = useState('');
  const [brideDateOfBirth, setBrideDateOfBirth] = useState('');

  const [errorBrideFirstName, setErrorBrideFirstName] = useState('');
  const [errorBrideMiddleName, setErrorBrideMiddleName] = useState('');
  const [errorBrideLastName, setBrideErrorLastName] = useState('');
  const [errorBrideDob, setErroBrideDob] = useState('');

  const brideFirstNameRef = useRef(null);
  const brideMiddleNameRef = useRef(null);
  const brideLastNameRef = useRef(null);
  const brideDobRef = useRef(null);

  //optional// Wife name after marriage (Optional)
  const [wifeFirstNameAfterMarriage, setWifeFirstNameAfterMarriage] =
    useState('');
  const [wifeMiddleNameAfterMarriage, setWifeMiddleNameAfterMarriage] =
    useState('');
  const [wifeLastNameAfterMarriage, setWifeLastNameAfterMarriage] =
    useState('');

  const [errorWifeFirstName, setErrorWifeFirstName] = useState('');
  const [errorWifeMiddleName, setErrorWifeMiddleName] = useState('');
  const [errorWifeLastName, setErrorWifeLastName] = useState('');

  const houseRef = useRef(null);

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
    setGroomFirstName('');
    setGroomMiddleName('');
    setGroomLastName('');
    setGroomDateOfBirth('');

    setBrideFirstName('');
    setBrideMiddleName('');
    setBrideLastName('');
    setBrideDateOfBirth('');

    setHouse('');

    groomFirstNameRef.current?.blur();
    groomMiddleNameRef.current?.blur();
    groomLastNameRef.current?.blur();
    groomDobRef.current?.blur();

    brideFirstNameRef.current?.blur();
    brideMiddleNameRef.current?.blur();
    brideLastNameRef.current?.blur();
    brideDobRef.current?.blur();

    houseRef.current?.blur();
  };

  const validateName = (value, min = 2, max = 50) => {
    const regex = new RegExp(`^[a-zA-Z\\s]{${min},${max}}$`);
    return regex.test(value.trim());
  };
  const validateHouseNumber = value => {
    const regex = /^[A-Za-z0-9][A-Za-z0-9\s]*$/;
    return regex.test(value);
  };

  const submit = async () => {
    // clear all errors
    setErrorGroomFirstName('');
    setErrorGroomMiddleName('');
    setErrorGroomLastName('');
    setErrorGroomDob('');

    setErrorBrideFirstName('');
    setErrorBrideMiddleName('');
    setBrideErrorLastName('');
    setErroBrideDob('');

    //setErrorHouse('');

    if (!groomFirstName.trim()) {
      setErrorGroomFirstName('First name is required');
      return;
    }

    if (!validateName(groomFirstName)) {
      setErrorGroomFirstName(
        'First name must contain only letters (2-50 characters)',
      );
      return;
    }

    if (groomMiddleName && !validateName(groomMiddleName)) {
      setErrorGroomMiddleName(
        'Middle name must contain only letters (2-50 characters)',
      );
      return;
    }

    if (!groomLastName.trim()) {
      setErrorGroomLastName('Last name is required');
      return;
    }

    if (!validateName(groomLastName)) {
      setErrorGroomLastName(
        'Last name must contain only letters (2-50 characters)',
      );
      return;
    }

    if (!groomDateOfBirth || !groomDateOfBirth.apiDate) {
      setErrorGroomDob('Date of Birth is required');
      console.log('Validation Failed: DOB missing');
      return;
    }

    //bride

    if (!brideFirstName.trim()) {
      setErrorBrideFirstName('First name is required');
      return;
    }

    if (!validateName(brideFirstName)) {
      setErrorBrideFirstName(
        'First name must contain only letters (2-50 characters)',
      );
      return;
    }

    if (brideMiddleName && !validateName(brideMiddleName)) {
      setErrorBrideMiddleName(
        'Middle name must contain only letters (2-50 characters)',
      );
      return;
    }

    if (!brideLastName.trim()) {
      setBrideErrorLastName('Last name is required');
      return;
    }

    if (!validateName(brideLastName)) {
      setBrideErrorLastName(
        'Last name must contain only letters (2-50 characters)',
      );
      return;
    }

    if (!brideDateOfBirth || !brideDateOfBirth.apiDate) {
      setErroBrideDob('Date of Birth is required');
      console.log('Validation Failed: DOB missing');
      return;
    }

    //optional section

    // Wife name after marriage (Optional validation - letters only)

    if (
      wifeFirstNameAfterMarriage &&
      !validateName(wifeFirstNameAfterMarriage)
    ) {
      setErrorWifeFirstName(
        'First name must contain only letters (2-50 characters)',
      );
      return;
    }

    if (
      wifeMiddleNameAfterMarriage &&
      !validateName(wifeMiddleNameAfterMarriage)
    ) {
      setErrorWifeMiddleName(
        'Middle name must contain only letters (2-50 characters)',
      );
      return;
    }

    if (wifeLastNameAfterMarriage && !validateName(wifeLastNameAfterMarriage)) {
      setErrorWifeLastName(
        'Ldast name must contain only letters (2-50 characters)',
      );
      return;
    }

    if (house && !validateHouseNumber(house.trim())) {
      setErrorHouse('House number can contain only letters and numbers');
      return;
    }

    const payload = {
      groomFirstName,
      groomMiddleName,
      groomLastName,
      groomFullName: `${groomFirstName} ${
        groomMiddleName ? groomMiddleName + ' ' : ''
      }${groomLastName}`,
      groomDOB: groomDateOfBirth.apiDate,

      brideFirstName,
      brideMiddleName,
      brideLastName,
      brideFullName: `${brideFirstName} ${
        brideMiddleName ? brideMiddleName + ' ' : ''
      }${brideLastName}`,
      brideDOB: brideDateOfBirth.apiDate,

      wifeFirstNameAfterMarriage,
      wifeMiddleNameAfterMarriage,
      wifeLastNameAfterMarriage,
      bridgeExpectedNameAfterMarriage:
        `${wifeFirstNameAfterMarriage} ${wifeMiddleNameAfterMarriage} ${wifeLastNameAfterMarriage}`.trim(),

      houseNumber: house.trim(),
      housingStatus: selectedOption || '',
      houseType: selectedHTypeOption || '',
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

      //console.log("FINAL API PAYLOAD:", payload);
      await handlePayment({ ...finalPayload });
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
      <H2 text={'Marriage Compatibility Details'} />
      <Para
        text={
          'Please fill in the details of both bride and groom for comprehensive marriage compatibility analysis'
        }
      />

      {/* <H2 text={'Partner 1 Details'} style={{marginTop:20}} /> */}
      <CommonBox heading={'Groom Details'}>
        <Number_Input
          label="Groom Full Name"
          placeholder="First Name"
          type="text"
          importent={true}
          error={errorGroomFirstName}
          onChangeNumber={v => setGroomFirstName(v.replace(/[^a-zA-Z]/g, ''))}
          value={groomFirstName}
          ref={groomFirstNameRef}
        />
        <Number_Input
          label=""
          placeholder="Middle Name (Optional)"
          type="text"
          importent={true}
          error={errorGroomMiddleName}
          onChangeNumber={v => setGroomMiddleName(v.replace(/[^a-zA-Z]/g, ''))}
          value={groomMiddleName}
          ref={groomMiddleNameRef}
        />
        <Number_Input
          label=""
          placeholder="Last Name"
          type="text"
          importent={true}
          error={errorGroomLastName}
          onChangeNumber={v => setGroomLastName(v.replace(/[^a-zA-Z]/g, ''))}
          value={groomLastName}
          ref={groomLastNameRef}
        />
        <Para
          style={{
            marginVertical: moderateScale(0),
            fontSize: scale(10),
            fontWeight: '400',
            lineHeight: 15,
          }}
          text={`Enter groom's complete name as per official documents`}
        />

        <Number_Input
          ref={groomDobRef}
          label="Groom Date of Birth"
          placeholder="DD-MM-YYYY"
          type="dob"
          importent={true}
          max={true}
          error={errorGroomDob}
          onChangeNumber={setGroomDateOfBirth}
          value={groomDateOfBirth}
        />
        <Para
          style={{
            marginVertical: moderateScale(0),
            fontSize: scale(10),
            fontWeight: '400',
            lineHeight: 15,
          }}
          text="Groom's birth date is crucial for accurate compatibility analysis"
        />
      </CommonBox>

      <CommonBox heading={'Bride Details'}>
        <Number_Input
          label="Bride Full Name"
          placeholder="First Name"
          type="text"
          importent={true}
          error={errorBrideFirstName}
          onChangeNumber={v => setBrideFirstName(v.replace(/[^a-zA-Z]/g, ''))}
          value={brideFirstName}
          ref={brideFirstNameRef}
        />
        <Number_Input
          label=""
          placeholder="Middle Name (Optional)"
          type="text"
          importent={true}
          error={errorBrideMiddleName}
          onChangeNumber={v => setBrideMiddleName(v.replace(/[^a-zA-Z]/g, ''))}
          value={brideMiddleName}
          ref={brideMiddleNameRef}
        />
        <Number_Input
          label=""
          placeholder="Last Name"
          type="text"
          importent={true}
          error={errorBrideLastName}
          onChangeNumber={v => setBrideLastName(v.replace(/[^a-zA-Z]/g, ''))}
          value={brideLastName}
          ref={brideLastNameRef}
        />
        <Para
          style={{
            marginVertical: moderateScale(0),
            fontSize: scale(10),
            fontWeight: '400',
            lineHeight: 15,
          }}
          text={`Enter bride's complete name as per official documents`}
        />

        <Number_Input
          ref={brideDobRef}
          label="Bride Date of Birth"
          placeholder="DD-MM-YYYY"
          type="dob"
          importent={true}
          max={true}
          error={errorBrideDob}
          onChangeNumber={setBrideDateOfBirth}
          value={brideDateOfBirth}
        />
        <Para
          style={{
            marginVertical: moderateScale(0),
            fontSize: scale(10),
            fontWeight: '400',
            lineHeight: 15,
          }}
          text="Bride's birth date is crucial for accurate compatibility analysis"
        />
      </CommonBox>

      <CommonBox heading={'Additional Details (Optional)'}>
        <Para
          text={
            'Provide these details for a more comprehensive compatibility analysis'
          }
        />
        {/* <Number_Input
        label="Proposed Wife Name After Marriage (Optional)"
        placeholder="First Name"
        type="text"
        error={errorBrideFirstName}
        onChangeNumber={(v) => setBrideFirstName(v.replace(/[^a-zA-Z]/g,''))}
        value={brideFirstName}
        ref={brideFirstNameRef}
      />
      <Number_Input
        label=""
        placeholder="Middle Name (Optional)"
        type="text"
        error={errorBrideMiddleName}
        onChangeNumber={(v) => setBrideMiddleName(v.replace(/[^a-zA-Z]/g,''))}
        value={brideMiddleName}
        ref={brideMiddleNameRef}
      />
      <Number_Input
        label=""
        placeholder="Last Name"
        type="text"
        error={errorBrideLastName}
        onChangeNumber={(v) => setBrideLastName(v.replace(/[^a-zA-Z]/g,''))}
        value={brideLastName}
        ref={brideLastNameRef}
      /> */}
        <Number_Input
          label="Proposed Wife Name After Marriage (Optional)"
          placeholder="First Name"
          type="text"
          error={errorWifeFirstName}
          //onChangeNumber={(v) => setWifeFirstNameAfterMarriage(v.replace(/[^a-zA-Z]/g,''))}
          onChangeNumber={v => {
            const value = v.replace(/[^a-zA-Z]/g, '');
            setWifeFirstNameAfterMarriage(value);

            if (validateName(value) || value === '') {
              setErrorWifeFirstName('');
            }
          }}
          value={wifeFirstNameAfterMarriage}
        />

        <Number_Input
          placeholder="Middle Name (Optional)"
          type="text"
          error={errorWifeMiddleName}
          //onChangeNumber={(v) => setWifeMiddleNameAfterMarriage(v.replace(/[^a-zA-Z]/g,''))}
          onChangeNumber={v => {
            const value = v.replace(/[^a-zA-Z]/g, '');
            setWifeMiddleNameAfterMarriage(value);

            if (validateName(value) || value === '') {
              setErrorWifeMiddleName('');
            }
          }}
          value={wifeMiddleNameAfterMarriage}
        />

        <Number_Input
          placeholder="Last Name"
          type="text"
          error={errorWifeLastName}
          //onChangeNumber={(v) => setWifeLastNameAfterMarriage(v.replace(/[^a-zA-Z]/g,''))}
          onChangeNumber={v => {
            const value = v.replace(/[^a-zA-Z]/g, '');
            setWifeLastNameAfterMarriage(value);

            if (validateName(value) || value === '') {
              setErrorWifeLastName('');
            }
          }}
          value={wifeLastNameAfterMarriage}
        />
        <Para
          style={{
            marginVertical: moderateScale(0),
            fontSize: scale(10),
            fontWeight: '400',
            lineHeight: 15,
          }}
          text={`Enter the bride's proposed name after marriage for name compatibility analysis`}
        />

        {/* <Number_Input
        ref={houseRef}
        label="House Number"
        placeholder="e.g., E22, A-45, 123, B-502,"
        type="text"
        importent={true}
        onChangeNumber={setHouse}
        value={house}
        error={errorHouse}
      /> */}
        <Number_Input
          ref={houseRef}
          label="House Number"
          placeholder="e.g., E22, A45, 123, B502"
          type="text"
          importent={true}
          error={errorHouse}
          value={house}
          onChangeNumber={v => {
            let value = v.replace(/[^a-zA-Z0-9\s]/g, ''); // remove special char

            if (value.startsWith(' ')) {
              value = value.trimStart(); // block start space
            }

            setHouse(value);

            if (validateHouseNumber(value) || value === '') {
              setErrorHouse('');
            }
          }}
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
                    ' Your marriage compatibility report will be generated based on the details below. Please check everything carefully before confirming.'
                  }
                />
                <CommonCard
                  text="Groom Details"
                  backgroundColor={Colors.bgGray50}
                >
                  <View style={styles.column}>
                    <Text style={styles.label}>Full Name</Text>
                    <Text style={styles.value}>
                      {finalPayload?.groomFirstName}{' '}
                      {finalPayload?.groomMiddleName}{' '}
                      {finalPayload?.groomLastName}
                    </Text>
                  </View>

                  <View style={styles.column}>
                    <Text style={styles.label}>Date of Birth</Text>
                    <Text style={styles.value}>
                      {finalPayload?.groomDOB
                        ? formatDate(finalPayload.groomDOB)
                        : 'N/A'}
                    </Text>
                  </View>
                </CommonCard>

                <CommonCard
                  text="Bride Details"
                  backgroundColor={Colors.bgGray50}
                >
                  <View style={styles.column}>
                    <Text style={styles.label}>Full Name</Text>
                    <Text style={styles.value}>
                      {finalPayload?.brideFirstName}{' '}
                      {finalPayload?.brideMiddleName}{' '}
                      {finalPayload?.brideLastName}
                    </Text>
                  </View>

                  <View style={styles.column}>
                    <Text style={styles.label}>Date of Birth</Text>
                    <Text style={styles.value}>
                      {finalPayload?.brideDOB
                        ? formatDate(finalPayload.brideDOB)
                        : 'N/A'}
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
                    {`I confirm that all the information provided above are correct. I understand that the marriage compatibility report will be generated based on this information.`}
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

export default MarriageReportForm;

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
