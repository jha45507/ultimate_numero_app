import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ToastAndroid,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import axios from 'axios';
import Modal from 'react-native-modal';
import { moderateScale, ms } from 'react-native-size-matters';
import { API } from '@env';
import Wrapper from '../../Wrapper';
import { Button, LuckyLatters, PremiumText } from '../../../common/input';
import { Number_Input } from '../../../common/Number_Input';
import { fs } from '../../../common/fontSize';
import { Colors } from '../../../common/color';
import CommonBox from '../../../common/commonBox';
import CommonCard from '../../../common/commonCard';
import { set } from 'date-fns';


const LuckyNameInput = ({ navigation }) => {
  const [dob, setDob] = useState('');
  const [names, setNames] = useState(['']);
  //const [isSubmitting, setIsSubmitting] = useState(false);
  const [luckyLetters, setLuckyLetters] = useState([]);
  const [unluckyLetters, setUnluckyLetters] = useState([]);
  const [isVisible, setIsVisible] = useState(false);
  const [error, setError] = useState(false);
  const [dobError, setDobError] = useState('');
  const [nameErrors, setNameErrors] = useState(['']);
  const dobRef = useRef(null);
  const nameRefs = useRef([]);
  const [loading, setLoading] = useState(false);

  const handleNameChange = (index, value) => {
    const regex = /^[a-zA-Z\s]*$/;
    if (!regex.test(value)) return;

    const updated = [...names];
    updated[index] = value;
    setNames(updated);

    // ---- INDIVIDUAL ERROR HANDLING (LIKE MOBILE INPUT) ----
    const err = [...nameErrors];
    if (index === 0) {
      err[0] = value.trim() === '' ? 'Name is required' : '';
    }
    // 🟡 Other names: validate ONLY if user typed something
    else {
      err[index] = value.trim() === '' ? 'Full Name is required' : '';
    }

    setNameErrors(err);
  };

  const addNameField = () => {
    if (names.length < 10) {
      setNames([...names, '']);
      setNameErrors([...nameErrors, '']);
    }
  };

  const removeNameField = index => {
    if (names.length > 1) {
      const updatedNames = [...names];
      const updatedErrors = [...nameErrors];

      updatedNames.splice(index, 1);
      updatedErrors.splice(index, 1);

      setNames(updatedNames);
      setNameErrors(updatedErrors);
    }
  };

  // ✅ Fetch Lucky & Unlucky Letters
  const fetchLuckyLetters = async () => {
    if (!dob?.apiDate) {
      setError(true);
      Alert.alert("Please select a valid date of birth.",);
      // ToastAndroid.show(
      //   'Please select a valid date of birth.',
      //   ToastAndroid.SHORT,
      // );
      return;
    }

    try {
      const { data } = await axios.post(`${API}name/lucky-letters`, {
        dateOfBirth: dob.apiDate,
      });

      if (data?.success) {
        setLuckyLetters(data.data.luckyLetters || []);
        setUnluckyLetters(data.data.unluckyLetters || []);
        setIsVisible(true);
      }
    } catch (error) {
      console.log('Error fetching lucky letters:', error);
      Alert.alert("Error fetching lucky letters.",);
      // ToastAndroid.show('Error fetching lucky letters.', ToastAndroid.SHORT);
    }
  };

  // ✅ Submit Handler
  const handleSubmit = async () => {
    if (loading) return;
    console.log('---- VALIDATION START ----');

    setDobError('');
    setNameErrors([...nameErrors]);

    // ✅ DOB VALIDATION
    if (!dob || !dob.apiDate) {
      setDobError('Date of Birth is required');
      return;
    }

    // ✅ FILTER FILLED NAMES
    //const filledNames = names.filter(n => n.trim() !== '');
    const filledNames = names.map(n => n.replace(/\s+/g, ' ').trim()).filter(n => n !== '');

    // ✅ AT LEAST ONE NAME REQUIRED
    if (filledNames.length === 0) {
      const err = [...nameErrors];
      err[0] = 'Name is required';
      setNameErrors(err);
      return;
    }

    // ✅ CHECK EACH NAME
    let hasError = false;
    const err = [...nameErrors];

    names.forEach((name, index) => {
      if (index === 0 && name.trim() === '') {
        err[index] = 'Name is required';
        hasError = true;
      }
      if (index !== 0 && name.trim() === '') {
        err[index] = 'Full Name is required';
        hasError = true;
      }
    });

    setNameErrors(err);
    if (hasError) return;

    console.log('All validations passed');

    const payload = {
      dateOfBirth: dob.apiDate,
      names: filledNames,
    };
    console.log('📦 API PAYLOAD:', JSON.stringify(payload, null, 2));

    // setIsSubmitting(true);
    try {
      setLoading(true);
      const { data } = await axios.post(`${API}name/lucky-name`, payload);

      if (data?.success) {
        resetFields();
        dobRef.current?.blur();
        nameRefs.current.forEach(ref => ref?.blur());
        navigation.navigate('LuckyNameResult', {
          data: data?.data,
          dob: payload.dateOfBirth,
        });
      }
    } catch (error) {
      console.log('Error submitting form:', error);
    } finally {
      setLoading(false);
      // setIsSubmitting(false);
    }
  };

  const resetFields = () => {
    setDob('');
    setDobError('');
    setNames(['']);
    setNameErrors(['']);
    setLuckyLetters([]);
    setUnluckyLetters([]);
    setIsVisible(false);
  };

  return (
    <Wrapper>
      <PremiumText
        text={`Find out how well a name aligns with the given date of birth. Enter the birth details and the name you want to check, and we will analyse its connection with the Psychic Number and Destiny Number. This helps you choose a name that brings balance, support, and positive results.`}
      />

      {/* Date of Birth Input */}
      <View style={{ position: 'relative', marginTop: ms(10) }}>
        <Number_Input
          ref={dobRef}
          label="Date of Birth"
          placeholder="DD-MM-YYYY"
          max={true}
          type="dob"
          onChangeNumber={setDob}
          value={dob}
          //error={error}
          error={dobError}
          importent
        />

        {dob && !error && (
          <TouchableOpacity onPress={fetchLuckyLetters}>
            <Text
              style={{
                textAlign: 'center',
                justifyContent: 'center',
                color: Colors.textGreen800,
                fontWeight: '700',
                fontSize: fs.sm,
                backgroundColor: Colors.bgGreen100,
                borderRadius: ms(5),
                padding: ms(8),
                width: '60%',
              }}
            >
              Check Your Lucky Alphabets
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Modal for Lucky / Unlucky Letters */}
      <Modal
        isVisible={isVisible}
        onSwipeComplete={() => setIsVisible(false)}
        swipeDirection={['down']}
        onBackdropPress={() => setIsVisible(false)}
        backdropTransitionOutTiming={0}
        style={styles.modal}
        propagateSwipe
      >
        <View style={styles.content}>
          <View style={styles.handle} />
          <ScrollView
            contentContainerStyle={{ padding: 20 }}
            showsVerticalScrollIndicator={false}
          >
            {luckyLetters.length > 0 && (
              <CommonBox
                backgroundColor={Colors.bgGreen50}
                borderColor={Colors.borderGreen200}
                heading={'✨ Lucky Starting Letters'}
                titleColor={Colors.textGreen700}
              >
                <Text style={styles.luckyDesc}>
                  These letters are considered lucky based on the given date of birth. Names starting with these letters may bring positive energy and success.
                </Text>
                <View style={styles.letterWrap}>
                  {luckyLetters.map((l, i) => (
                    <Text key={i} style={styles.luckyLetter}>
                      {l.toUpperCase()}
                    </Text>
                  ))}
                </View>
                <CommonCard backgroundColor={Colors.bgGreen100} containerStyle={{paddingVertical: ms(10),}}>
                <Text style={styles.tipText}>
                  These letters are considered lucky based on the given date of birth. Names starting with these letters may bring positive energy and success.
                  {/* 💡 Tip: Names starting with these letters will enhance your
                  baby's natural strengths and bring positive energy. */}
                </Text>
                </CommonCard>
              </CommonBox>
            )}

            {unluckyLetters.length > 0 && (
              <CommonBox
                backgroundColor={Colors.bgRed50}
                borderColor={Colors.borderRed200}
                heading={'⚠️ Unlucky Starting Letters'}
                titleColor={Colors.textRed700}
              >
                <Text style={styles.unluckyDesc}>
                  According to numerology, names starting with these letters might not be the most favorable. Consider names with lucky starting letters for better harmony.
                </Text>
                <View style={styles.letterWrap}>
                  {unluckyLetters.map((l, i) => (
                    <Text key={i} style={styles.unluckyLetter}>
                      {l.toUpperCase()}
                    </Text>
                  ))}
                </View>
                 <CommonCard backgroundColor={Colors.bgRed100} containerStyle={{paddingVertical: ms(10),}}>
                <Text style={[styles.tipText, { color: Colors.textRed700 }]}>
                  According to numerology, names starting with these letters might not be the most favorable. Consider names with lucky starting letters for better harmony.
                  {/* 💡 Tip: Names starting with these letters may create energy
                  conflicts with your baby's natural numerological vibrations. */}
                </Text>
                </CommonCard>
              </CommonBox>
            )}
          </ScrollView>
        </View>
      </Modal>

      {/* Name Inputs */}
      {names.map((name, index) => (
        <View key={index} style={styles.nameRow}>
          <Number_Input
            label={`Potential Name ${index + 1}`}
            placeholder="Enter full name"
            type="text"
            onChangeNumber={value => handleNameChange(index, value)}
            value={name}
            //error={false}
            error={nameErrors[index]}
            importent
            style={{ flex: 1 }}
            ref={el => (nameRefs.current[index] = el)}
          />

          <View style={{ position: 'absolute', right: ms(5), top: ms(25) }}>
            {names.length > 1 && (
              <TouchableOpacity onPress={() => removeNameField(index)}>
                <Text
                  style={{ color: 'red', fontSize: fs.s, fontWeight: 'bold' }}
                >
                  Delete
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      ))}

      {names.length < 10 && (
        <TouchableOpacity onPress={addNameField} style={styles.addBtn}>
          <Text style={styles.addBtnText}>+ Add Another Name</Text>
        </TouchableOpacity>
      )}

      <Button
        onPress={handleSubmit}
        text="Find Lucky Name"
        loading={loading}
        disabled={loading}
        //disable={isSubmitting}
      />
    </Wrapper>
  );
};

export default LuckyNameInput;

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
  luckyDesc: {
    color: '#065F46',
    fontSize: fs.s,
    marginTop: 4,
  },
  letterWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 10,
  },
  luckyLetter: {
    backgroundColor: '#D1FAE5',
    color: Colors.textGreen700,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 6,
    marginBottom: 6,
    fontWeight: '600',
  },
  tipText: {
    fontSize: fs.xs,
    color: '#065F46',
    fontStyle: 'italic',
    //marginTop: 8,
  },
  unluckyDesc: {
    color: Colors.textRed700,
    fontSize: fs.s,
    marginTop: 4,
  },
  unluckyLetter: {
    backgroundColor: '#FECACA',
    color: '#7F1D1D',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 6,
    marginBottom: 6,
    fontWeight: '600',
  },
  modal: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  content: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '85%',
    paddingBottom: 20,
  },
  handle: {
    width: 50,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#ccc',
    alignSelf: 'center',
    marginVertical: 10,
  },
});
