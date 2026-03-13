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
import GradientButton from '../../../common/gradientBtn';

const ChildReportForm = ({ navigation, report, onBack, handlePayment }) => {
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [finalPayload, setFinalPayload] = useState(null);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [preferredNames, setPreferredNames] = useState([
    { firstName: '', middleName: '', lastName: '' },
  ]);

  // const addPreferredName = () => {
  //   if (preferredNames.length >= 5) return;

  //   setPreferredNames([
  //     ...preferredNames,
  //     { firstName: '', middleName: '', lastName: '' }
  //     ]);
  //   };

  // const removePreferredName = (index) => {
  //   const updated = preferredNames.filter((_, i) => i !== index);
  //   setPreferredNames(updated);
  // };

  const addPreferredName = () => {
    if (preferredNames.length >= 5) return;
    setPreferredNames([
      ...preferredNames,
      { firstName: '', middleName: '', lastName: '' },
    ]);
    setPreferredErrors([
      ...preferredErrors,
      { firstName: '', middleName: '', lastName: '' },
    ]);
  };
  const removePreferredName = index => {
    const updatedNames = preferredNames.filter((_, i) => i !== index);
    const updatedErrors = preferredErrors.filter((_, i) => i !== index);
    setPreferredNames(updatedNames);
    setPreferredErrors(updatedErrors);
  };

  const updatePreferredName = (index, field, value) => {
    const updated = [...preferredNames];
    updated[index][field] = value;
    setPreferredNames(updated);

    const updatedErrors = [...preferredErrors];
    updatedErrors[index][field] = '';
    setPreferredErrors(updatedErrors);
  };

  const [errorChildFirstName, setErrorChildFirstName] = useState('');
  const [errorChildMiddleName, setErrorChildMiddleName] = useState('');
  const [errorChildLastName, setErrorChildLastName] = useState('');
  const [errorChildDob, setErrorChildDob] = useState('');

  const [childFirstName, setChildFirstName] = useState('');
  const [childMiddleName, setChildMiddleName] = useState('');
  const [childLastName, setChildLastName] = useState('');
  const [ChildDateOfBirth, setChildDateOfBirth] = useState('');

  const childFirstNameRef = useRef(null);
  const childMiddleNameRef = useRef(null);
  const childLastNameRef = useRef(null);
  const childDobRef = useRef(null);

  const preferredRefs = useRef([]);

  const resetFields = () => {
    setChildFirstName('');
    setChildMiddleName('');
    setChildLastName('');
    setChildDateOfBirth('');

    // ✅ Clear Preferred Names
    setPreferredNames([{ firstName: '', middleName: '', lastName: '' }]);

    setPreferredErrors([{ firstName: '', middleName: '', lastName: '' }]);

    childFirstNameRef.current?.blur();
    childMiddleNameRef.current?.blur();
    childLastNameRef.current?.blur();
    childDobRef.current?.blur();

    // ✅ Blur preferred name fields
    Object.values(preferredRefs.current).forEach(ref => {
      ref?.blur?.();
    });
  };

  const validateName = (value, min = 2, max = 50) => {
    const regex = new RegExp(`^[a-zA-Z\\s]{${min},${max}}$`);
    return regex.test(value.trim());
  };

  const [preferredErrors, setPreferredErrors] = useState([
    { firstName: '', middleName: '', lastName: '' },
  ]);

  const submit = async () => {
    // clear all errors
    setErrorChildFirstName('');
    setErrorChildMiddleName('');
    setErrorChildLastName('');
    setErrorChildDob('');

    if (!childFirstName.trim()) {
      setErrorChildFirstName('First name is required');
      return;
    }

    if (!validateName(childFirstName)) {
      setErrorChildFirstName(
        'First name must contain only letters (2-50 characters)',
      );
      return;
    }

    if (childMiddleName && !validateName(childMiddleName)) {
      setErrorChildMiddleName(
        'Middle name must contain only letters (2-50 characters)',
      );
      return;
    }

    if (!childLastName.trim()) {
      setErrorChildLastName('Last name is required');
      return;
    }

    if (!validateName(childLastName)) {
      setErrorChildLastName(
        'Last name must contain only letters (2-50 characters)',
      );
      return;
    }

    //if (!ChildDateOfBirth) return setErrorChildDob('Date of birth is required');
    if (!ChildDateOfBirth || !ChildDateOfBirth.apiDate) {
      setErrorChildDob('Date of Birth is required');
      console.log('Validation Failed: DOB missing');
      return;
    }

    // ✅ Preferred Names Validation (only if user enters something)
    // for (let i = 0; i < preferredNames.length; i++) {
    //   const { firstName, middleName, lastName } = preferredNames[i];

    //   // check if user typed anything in this preferred name block
    //   const hasValue =
    //     firstName.trim() || middleName.trim() || lastName.trim();

    //   if (!hasValue) continue; // skip validation if all empty

    //   // validate first name
    //   if (!firstName.trim()) {
    //     Alert.alert(`Preferred Name ${i + 1}`, 'First name is required');
    //     return;
    //   }

    //   if (!validateName(firstName)) {
    //     Alert.alert(
    //       `Preferred Name ${i + 1}`,
    //       'First name must contain only letters (2-50 characters)'
    //     );
    //     return;
    //   }

    //   // validate middle name (optional)
    //   if (middleName && !validateName(middleName)) {
    //     Alert.alert(
    //       `Preferred Name ${i + 1}`,
    //       'Middle name must contain only letters (2-50 characters)'
    //     );
    //     return;
    //   }

    //   // validate last name
    //   if (!lastName.trim()) {
    //     Alert.alert(`Preferred Name ${i + 1}`, 'Last name is required');
    //     return;
    //   }

    //   if (!validateName(lastName)) {
    //     Alert.alert(
    //       `Preferred Name ${i + 1}`,
    //       'Last name must contain only letters (2-50 characters)'
    //     );
    //     return;
    //   }
    // }

    //   const newErrors = [...preferredErrors];

    // for (let i = 0; i < preferredNames.length; i++) {

    //   const { firstName, middleName, lastName } = preferredNames[i];

    //   const hasValue = firstName || middleName || lastName;

    //   if (!hasValue) {
    //     newErrors[i] = { firstName: '', middleName: '', lastName: '' };
    //     continue;
    //   }

    //   if (!firstName.trim()) {
    //     newErrors[i].firstName = 'First name is required';
    //     setPreferredErrors(newErrors);
    //     return;
    //   }

    //   if (!validateName(firstName)) {
    //     newErrors[i].firstName = 'First name must contain only letters (2-50 characters)';
    //     setPreferredErrors(newErrors);
    //     return;
    //   }

    //   if (middleName && !validateName(middleName)) {
    //     newErrors[i].middleName = 'Middle name must contain only letters (2-50 characters)';
    //     setPreferredErrors(newErrors);
    //     return;
    //   }

    //   if (!lastName.trim()) {
    //     newErrors[i].lastName = 'Last name is required';
    //     setPreferredErrors(newErrors);
    //     return;
    //   }

    //   if (!validateName(lastName)) {
    //     newErrors[i].lastName = 'Last name must contain only letters (2-50 characters)';
    //     setPreferredErrors(newErrors);
    //     return;
    //   }

    //   newErrors[i] = { firstName: '', middleName: '', lastName: '' };

    // }

    const newErrors = preferredNames.map(() => ({
      firstName: '',
      middleName: '',
      lastName: '',
    }));

    for (let i = 0; i < preferredNames.length; i++) {
      const { firstName, middleName, lastName } = preferredNames[i];

      const hasValue = firstName || middleName || lastName;
      if (!hasValue) continue;

      if (!firstName.trim()) {
        newErrors[i].firstName = 'First name is required';
        setPreferredErrors(newErrors);
        return;
      }

      if (!validateName(firstName)) {
        newErrors[i].firstName =
          'First name must contain only letters (2-50 characters)';
        setPreferredErrors(newErrors);
        return;
      }

      if (middleName && !validateName(middleName)) {
        newErrors[i].middleName =
          'Middle name must contain only letters (2-50 characters)';
        setPreferredErrors(newErrors);
        return;
      }

      if (!lastName.trim()) {
        newErrors[i].lastName = 'Last name is required';
        setPreferredErrors(newErrors);
        return;
      }

      if (!validateName(lastName)) {
        newErrors[i].lastName =
          'Last name must contain only letters (2-50 characters)';
        setPreferredErrors(newErrors);
        return;
      }
    }

    setPreferredErrors(newErrors);

    const filteredPreferredNames = preferredNames.filter(
      n => n.firstName || n.middleName || n.lastName,
    );

    // -------- Convert Preferred Names to FULL NAME --------

    const childPreferredNames = preferredNames
      .filter(n => n.firstName || n.middleName || n.lastName)
      .map(n =>
        `${n.firstName} ${n.middleName || ''} ${n.lastName}`
          .replace(/\s+/g, ' ')
          .trim(),
      );

    const childFullName = `${childFirstName} ${
      childMiddleName || ''
    } ${childLastName}`
      .replace(/\s+/g, ' ')
      .trim();

    const payload = {
      childFirstName,
      childMiddleName,
      childLastName,
      childFullName,
      childDOB: ChildDateOfBirth.apiDate, // ✅ STRING
      childPreferredNames,
      // preferredNames: filteredPreferredNames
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
      //const fullName = `${finalPayload.childFirstName.trim()}${finalPayload.childMiddleName ? ' ' + finalPayload.childMiddleName.trim() : ''} ${finalPayload.childLastName.trim()}`;

      //console.log('✅ FINAL PAYLOAD', finalRequestPayload);
      //setShowVerificationModal(false);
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
      <H2 text={'Child Numerology Report Details'} />
      <Para
        text={`Please fill in your child's details for comprehensive numerology analysis`}
      />

      <Number_Input
        label="Child Full Name"
        placeholder="First Name"
        type="text"
        importent={true}
        error={errorChildFirstName}
        onChangeNumber={v => setChildFirstName(v.replace(/[^a-zA-Z]/g, ''))}
        //onChangeNumber={(v) => setChildFirstName(v.replace(/\s/g, ''))}
        value={childFirstName}
        ref={childFirstNameRef}
      />
      <Number_Input
        label=""
        placeholder="Middle Name (Optional)"
        type="text"
        importent={true}
        error={errorChildMiddleName}
        //onChangeNumber={setChildMiddleName}
        onChangeNumber={v => setChildMiddleName(v.replace(/[^a-zA-Z]/g, ''))}
        value={childMiddleName}
        ref={childMiddleNameRef}
      />
      <Number_Input
        label=""
        placeholder="Last Name"
        type="text"
        importent={true}
        error={errorChildLastName}
        //onChangeNumber={setChildLastName}
        onChangeNumber={v => setChildLastName(v.replace(/[^a-zA-Z]/g, ''))}
        value={childLastName}
        ref={childLastNameRef}
      />
      <Para
        style={{
          marginVertical: moderateScale(0),
          fontSize: scale(10),
          fontWeight: '400',
          lineHeight: 15,
        }}
        text="Enter child's current complete name"
      />

      <Number_Input
        ref={childDobRef}
        label="Child Date of Birth"
        placeholder="DD-MM-YYYY"
        type="dob"
        importent={true}
        max={true}
        error={errorChildDob}
        onChangeNumber={setChildDateOfBirth}
        value={ChildDateOfBirth}
      />
      <Para
        style={{
          marginVertical: moderateScale(0),
          fontSize: scale(10),
          fontWeight: '400',
          lineHeight: 15,
        }}
        text="Child's birth date is crucial for accurate numerological analysis"
      />

      <CommonBox heading={'Preferred Names (Optional)'}>
        <Para
          style={{ marginVertical: moderateScale(0) }}
          text={`Planning to change your child's name? Add up to 5 preferred names for compatibility analysis`}
        />
        {preferredNames.length < 5 && (
          <View style={{ alignSelf: 'flex-end' }}>
            <GradientButton
              text="+ Add Name"
              onPress={addPreferredName}
              style={{ marginTop: 10 }}
            />
          </View>
        )}
        <View>
          {preferredNames.map((item, index) => (
            <CommonCard
              key={index}
              containerStyle={{ backgroundColor: '#F9FAFB' }}
            >
              <View style={styles.preferredHeader}>
                <Text style={styles.preferredTitle}>
                  Preferred Name {index + 1}
                </Text>
                {preferredNames.length > 1 && (
                  <TouchableOpacity onPress={() => removePreferredName(index)}>
                    <Icon
                      type={'Ionicons'}
                      name="close-circle"
                      size={20}
                      color={Colors.textRed700}
                    />
                  </TouchableOpacity>
                )}
              </View>
              <Number_Input
                ref={el => (preferredRefs.current[index + '-first'] = el)}
                placeholder="First Name"
                type="text"
                value={item.firstName}
                error={preferredErrors[index]?.firstName}
                onChangeNumber={v =>
                  updatePreferredName(
                    index,
                    'firstName',
                    v.replace(/[^a-zA-Z]/g, ''),
                  )
                }
              />

              <Number_Input
                ref={el => (preferredRefs.current[index + '-middle'] = el)}
                placeholder="Middle Name (Optional)"
                type="text"
                value={item.middleName}
                error={preferredErrors[index]?.middleName}
                onChangeNumber={v =>
                  updatePreferredName(
                    index,
                    'middleName',
                    v.replace(/[^a-zA-Z]/g, ''),
                  )
                }
              />

              <Number_Input
                ref={el => (preferredRefs.current[index + '-last'] = el)}
                placeholder="Last Name"
                type="text"
                value={item.lastName}
                error={preferredErrors[index]?.lastName}
                onChangeNumber={v =>
                  updatePreferredName(
                    index,
                    'lastName',
                    v.replace(/[^a-zA-Z]/g, ''),
                  )
                }
              />

              {/* <Number_Input
                placeholder="First Name"
                type="text"
                value={item.firstName}
                onChangeNumber={(v) =>
                updatePreferredName(index,'firstName',v.replace(/\s/g,''))
                }
              />

              <Number_Input
                placeholder="Middle Name (Optional)"
                type="text"
                value={item.middleName}
                onChangeNumber={(v) =>
                updatePreferredName(index,'middleName',v.replace(/\s/g,''))
                }
              />

              <Number_Input
                placeholder="Last Name"
                type="text"
                value={item.lastName}
                onChangeNumber={(v) =>
                updatePreferredName(index,'lastName',v.replace(/\s/g,''))
                }
              /> */}
            </CommonCard>
          ))}
          <Text style={styles.remainingText}>
            You can add {5 - preferredNames.length} more names
          </Text>
          {/* {preferredNames.length < 5 && (
          <TouchableOpacity style={styles.addBtn} onPress={addPreferredName}>

          <LinearGradient
          colors={[Colors.primary, Colors.secondary]}
          style={styles.addGradient}
          >
          <Text style={{color:'#fff'}}>+ Add Name</Text>
          </LinearGradient>

          </TouchableOpacity>
          )} */}
        </View>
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
                    " Your child's numerology report will be generated based on the details below. Please check everything carefully before confirming."
                  }
                />
                <CommonCard
                  text="Child Details"
                  backgroundColor={Colors.bgGray50}
                >
                  <View style={styles.column}>
                    <Text style={styles.label}>Full Name</Text>
                    <Text style={styles.value}>
                      {finalPayload?.childFirstName}{' '}
                      {finalPayload?.childMiddleName}{' '}
                      {finalPayload?.childLastName}
                    </Text>
                  </View>
                  <View style={styles.column}>
                    <Text style={styles.label}>Date of Birth</Text>
                    <Text style={styles.value}>
                      {finalPayload?.childDOB
                        ? formatDate(finalPayload.childDOB)
                        : 'N/A'}
                    </Text>
                  </View>
                </CommonCard>

                {finalPayload?.childPreferredNames?.length > 0 && (
                  <CommonCard
                    text="Preferred Name for Analysis"
                    backgroundColor={Colors.bgGray50}
                  >
                    {finalPayload.childPreferredNames.map((name, index) => (
                      <View key={index} style={styles.column}>
                        <Text style={styles.label}>
                          Preferred Name {index + 1}
                        </Text>
                        <Text style={styles.value}>
                          {/* {name.firstName} {name.middleName} {name.lastName} */}
                          {/* {`${name.firstName} ${name.middleName || ''} ${name.lastName}`} */}
                          {name}
                        </Text>
                      </View>
                    ))}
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

export default ChildReportForm;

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

  preferredCard: {
    backgroundColor: '#F9FAFB',
    borderRadius: 10,
    padding: 10,
    marginTop: 12,
  },

  preferredHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },

  preferredTitle: {
    fontSize: scale(12),
    fontWeight: '600',
    color: Colors.text,
  },

  addBtn: {
    marginTop: 12,
    alignSelf: 'flex-end',
  },

  addGradient: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },

  remainingText: {
    fontSize: scale(10),
    color: '#6B7280',
    marginTop: 6,
    textAlign: 'center',
  },
});
