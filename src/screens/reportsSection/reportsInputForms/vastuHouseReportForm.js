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

const VastuHouseReportForm = ({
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
  const [locationType, setLocationType] = useState('house'); // 'house' or 'office'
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
  // const handleSpaceChange = (category, value) => {
  //   setSpaces(prev => ({
  //     ...prev,
  //     [category]: value,
  //   }));
  //   //setError('');
  // };
  const handleSpaceChange = (category, value) => {
    setSpaces(prev => {
      const updated = { ...prev };

      if (!value) {
        // ❌ remove space if "Select Direction"
        delete updated[category];
      } else {
        // ✅ store selected direction
        updated[category] = value;
      }

      return updated;
    });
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

    // ✅ NEW VALIDATION FOR SPACES
    // const totalSpaces = currentCategories.length;
    // const selectedSpaces = Object.values(spaces).filter(v => v).length;

    // if (selectedSpaces !== totalSpaces) {
    //   Alert.alert(
    //     'Incomplete Selection',
    //     `Please select direction for all ${totalSpaces} spaces before submitting.`,
    //   );
    //   return;
    // }

    // ✅ VALIDATION: at least one direction must be selected
        const selectedSpaces = Object.values(spaces).filter(v => v).length;

        if (selectedSpaces === 0) {
        Alert.alert(
            'Direction Required',
            'Please select at least one direction before submitting.'
        );
        return;
        }

    const payload = {
      firstName,
      middleName,
      lastName,
      dob: dateOfBirth.apiDate, // ✅ STRING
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

      const spacesArray = Object.entries(spaces)
        .filter(([_, value]) => value)
        .map(([space, value]) => ({
          category: space,
          option: value,
          tag:
            currentCategories.find(cat => cat.category === space)?.entries?.[0]
              ?.tag || 'direction',
          section: locationType === 'house' ? 'house' : 'office',
        }));

      //console.log('✅ FINAL PAYLOAD', finalRequestPayload);
      //setShowVerificationModal(false);
      // await handlePayment({ ...finalPayload, fullName });
      const paymentPayload = {
        reportId: report?._id,
        locationType: locationType,
        spacesArray: spacesArray,
        fullName: fullName,
        dob: finalPayload.dob,
      };

      await handlePayment(paymentPayload);
      setIsSubmitting(false);
      setShowVerificationModal(false);
      resetFields();
    } catch (e) {
      console.log(e);
    } finally {
      setIsSubmitting(false);
    }
  };

  function camelCaseToTitle(str) {
    if (!str) return '';
    return str
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, match => match.toUpperCase())
      .trim();
  }

  const [dropdownOpen, setDropdownOpen] = useState({});

  const getDropdownItems = category => {
    const options = getOptionsForSpace(category);

    return [
      { label: 'Select Direction', value: '' }, // ✅ default option
      ...options.map(option => ({
        label: option,
        value: option,
      })),
    ];
  };

const isFormComplete =
  firstName &&
  lastName &&
  dateOfBirth?.apiDate &&
  Object.values(spaces).filter(v => v).length > 0;
  return (
    <View style={{ flex: 1, paddingHorizontal: 10 }}>
      <CommonBox containerStyle={{ alignItems: 'center' }}>
        <H2 text={`🏠`} />
        <H2 text={`House`} style={{ marginTop: 5 }} />
        <Para text={`${homeCategories.length} spaces available`} />
      </CommonBox>

      <Number_Input
        label="Full Name"
        placeholder="First Name"
        type="text"
        importent={true}
        error={errorFirstName}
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
      {currentCategories.map((categoryData, index) => {
        //const options = getOptionsForSpace(categoryData.category);
        const options = getDropdownItems(categoryData.category);
        const tag = getTagForSpace(categoryData.category);
        const title =
          categoryData?.entries?.[0]?.title || categoryData.category;
        return (
          <View
            key={categoryData.category}
            style={{
              zIndex: dropdownOpen[categoryData.category] ? 5000 : 1000 - index,
              elevation: dropdownOpen[categoryData.category] ? 2000 : 0,
              marginBottom: 10,
            }}
            // style={{ zIndex: 1000 - index, marginBottom: 10 }}
          >
            <CommonBox key={categoryData.category} heading={title}>
              <Para
                style={{ marginVertical: moderateScale(0), lineHeight: 16 }}
                text={`Select ${camelCaseToTitle(tag)}`}
              />
              <View style={[styles.dropdownWrapper]}>
                <DropDownPicker
                  open={dropdownOpen[categoryData.category] || false}
                  value={spaces[categoryData.category] ?? ''}
                  items={options}
                  setOpen={isOpen => {
                    setDropdownOpen(prev => {
                      const newState = {};
                      Object.keys(prev).forEach(key => {
                        newState[key] = false;
                      });
                      newState[categoryData.category] = isOpen;
                      return newState;
                    });
                  }}
                  setValue={callback => {
                    const value = callback(spaces[categoryData.category] ?? '');
                    handleSpaceChange(categoryData.category, value);
                  }}
                  placeholder={`Select ${camelCaseToTitle(tag)}`}
                  style={styles.dropdown}
                  dropDownContainerStyle={styles.dropDownContainer}
                  textStyle={styles.text}
                  listMode="SCROLLVIEW"
                  nestedScrollEnabled={true}
                  scrollViewProps={{ nestedScrollEnabled: true }}
                  dropDownDirection="Bottom"
                  // zIndex={2000}
                  // zIndexInverse={2000}
                  autoScroll={false}
                  keyboardShouldPersistTaps="handled"
                />
              </View>
            </CommonBox>
          </View>
        );
      })}

      {/* {Object.keys(spaces).length > 0 && ( */}
      {Object.values(spaces).filter(v => v).length > 0 && (
        // <CommonBox heading={`Selected Spaces (${Object.keys(spaces).length})`}>
        <CommonBox
          heading={`Selected Spaces (${
            Object.values(spaces).filter(v => v).length
          })`}
        >
          {Object.entries(spaces).map(([space, value]) => {
            if (!value) return null;

            const title =
              currentCategories.find(cat => cat.category === space)?.entries[0]
                ?.title || space;

            return (
              // <View key={space} style={{ marginBottom: 6 }}>
              //   <Text style={{ fontSize: 12 }}>
              //     {title}: {value}
              //   </Text>
              // </View>
              <View
                key={space}
                style={{
                  marginBottom: 8,
                  flexDirection: 'row',
                  flexWrap: 'wrap',
                }}
              >
                <Text
                  style={{
                    fontSize: 14,
                    color: '#000', // black
                    fontWeight: '500',
                  }}
                >
                  {title}:
                </Text>

                <Text
                  style={{
                    fontSize: 14,
                    color: Colors.textPurple900, // purple
                    fontWeight: '600',
                    marginLeft: 4,
                  }}
                >
                  {value}
                </Text>
              </View>
            );
          })}
        </CommonBox>
      )}

      <Button
        text="Submit"
        onPress={submit}
        //disabled={!isFormComplete}
      />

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
                  text={`Configured Spaces (${
                    Object.values(spaces).filter(v => v).length
                  })`}
                  backgroundColor={Colors.bgGray50}
                >
                  {Object.entries(spaces)
                    .filter(([_, value]) => value)
                    .map(([space, value]) => {
                      const title =
                        currentCategories.find(cat => cat.category === space)
                          ?.entries?.[0]?.title || space;

                      const tag =
                        currentCategories.find(cat => cat.category === space)
                          ?.entries?.[0]?.tag || 'direction';

                      return (
                        <View key={space} style={styles.row}>
                          <Text style={styles.label}>{title}</Text>

                          <Text style={[styles.value, { marginTop: 0 }]}>
                            {camelCaseToTitle(tag)}:{' '}
                            <Text style={{ color: Colors.textPurple900 }}>
                              {value}
                            </Text>
                          </Text>
                        </View>
                      );
                    })}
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
                    I confirm that all the information provided above is correct
                    and accurate. I understand that the Vastu report will be
                    generated based on these details.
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
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default VastuHouseReportForm;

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
    maxHeight: 600,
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
