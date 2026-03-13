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
import { selectNumeroInsights } from '../../../store/numeroInsightsSlice';
import { useSelector } from 'react-redux';

const VastuOfficeReportForm = ({
  navigation,
  report,
  onBack,
  handlePayment,
}) => {
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [finalPayload, setFinalPayload] = useState(null);

  const insights = useSelector(selectNumeroInsights);
  const homeCategories = Array.isArray(insights?.vastu?.house)
    ? insights.vastu.house
    : [];
  const officeCategories = Array.isArray(insights?.vastu?.office)
    ? insights.vastu.office
    : [];
  const [locationType, setLocationType] = useState('office'); // 'house' or 'office'
  const [spaces, setSpaces] = useState({});

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [errorFirstName, setErrorFirstName] = useState('');
  const [errorMiddleName, setErrorMiddleName] = useState('');
  const [errorLastName, setErrorLastName] = useState('');
  const [errorDob, setErrorDob] = useState('');

  const [firstName, setFirstName] = useState('');
  const [middleName, setMiddleName] = useState('');
  const [lastName, setLastName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');

  const firstNameRef = useRef(null);
  const middleNameRef = useRef(null);
  const lastNameRef = useRef(null);
  const dobRef = useRef(null);

  const resetFields = () => {
    setFirstName('');
    setMiddleName('');
    setLastName('');
    setDateOfBirth('');

    firstNameRef.current?.blur();
    middleNameRef.current?.blur();
    lastNameRef.current?.blur();
    dobRef.current?.blur();
  };

  const validateName = (value, min = 2, max = 50) => {
    const regex = new RegExp(`^[a-zA-Z\\s]{${min},${max}}$`);
    return regex.test(value.trim());
  };

  const currentCategories =
    locationType === 'house'
      ? homeCategories
      : locationType === 'office'
      ? officeCategories
      : [];

  const handleLocationChange = type => {
    setLocationType(type);
    setSpaces({});
    setError('');
  };
  const handleSpaceChange = (category, value) => {
    setSpaces(prev => ({
      ...prev,
      [category]: value,
    }));
    setError('');
  };

  const getOptionsForSpace = category => {
    const categoryData = currentCategories.find(
      cat => cat.category === category,
    );
    if (!categoryData || !categoryData.entries) return [];

    // Extract unique options from entries
    const uniqueOptions = [
      ...new Set(categoryData.entries.map(entry => entry.option)),
    ];
    return uniqueOptions;
  };

  const getTagForSpace = category => {
    const categoryData = currentCategories.find(
      cat => cat.category === category,
    );
    return categoryData?.entries[0]?.tag || 'direction';
  };

  const submit = async () => {
    // clear all errors
    setErrorFirstName('');
    setErrorMiddleName('');
    setErrorLastName('');
    setErrorDob('');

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

    const payload = {
      firstName,
      middleName,
      lastName,
      dob: dateOfBirth.apiDate, // ✅ STRING
      predictionStartYear: currentYear,
      predictionEndYear: predictionEndYear,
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
      {/* <CommonCard text={`15-Year Prediction Report`} textStyle={{marginBottom: ms(0),}}>
        <Para text={`Get comprehensive numerological predictions for the next 15 years based on your birth details.`}/>
        <CommonBox heading={`📅 Prediction Period: ${currentYear} - ${predictionEndYear}`} titleColor={Colors.labelColor} titleStyle={{fontWeight:'600',fontSize:scale(12)}} containerStyle={{marginTop: ms(0),}}>
            <Para style={{marginVertical:moderateScale(0),fontSize:scale(10),lineHeight:16}} text={`Your personalized prediction will cover all aspects of life including career, relationships, health, and finances for each year.`}/>

        </CommonBox>
    </CommonCard> */}
      <CommonBox containerStyle={{ alignItems: 'center' }}>
        <H2 text={`🏢`} />
        <H2 text={`Office`} style={{ marginTop: 5 }} />
        <Para text={`${officeCategories.length} spaces available`} />
      </CommonBox>

      {/* <H2 text={'Personal Details'} style={{marginTop:20}} /> */}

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

      <H2 text={'Configure Spaces'} style={{ marginTop: 20 }} />
      <Para
        style={{
          marginVertical: moderateScale(0),
          fontSize: scale(10),
          lineHeight: 16,
        }}
        text={`Select the direction for each space you want to analyze`}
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
                  text="Personal Details"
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
                    <Text style={styles.label}>Date of Birth</Text>
                    <Text style={styles.value}>
                      {finalPayload?.dob ? formatDate(finalPayload.dob) : 'N/A'}
                    </Text>
                  </View>
                </CommonCard>

                <CommonCard
                  text="Prediction Period"
                  backgroundColor={Colors.bgGray50}
                >
                  <View style={styles.row}>
                    <Text style={styles.label}>Start Year:</Text>
                    <Text style={[styles.value, { marginTop: 0 }]}>
                      {/* {currentYear} */}
                    </Text>
                  </View>

                  <View style={styles.row}>
                    <Text style={styles.label}>End Year:</Text>
                    <Text style={[styles.value, { marginTop: 0 }]}>
                      {/* {predictionEndYear} */}
                    </Text>
                  </View>

                  <View style={styles.row}>
                    <Text style={styles.label}>Total Duration:</Text>
                    <Text style={[styles.value, { marginTop: 0 }]}>
                      {`15 Years`}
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

export default VastuOfficeReportForm;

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
