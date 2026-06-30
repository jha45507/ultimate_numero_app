import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
   KeyboardAvoidingView,
  Platform,
} from 'react-native';
import Icon from '../../common/icons';
import { Colors } from '../../common/color';
import { ms } from 'react-native-size-matters';
import GradientButton from '../../common/gradientBtn';
import { Number_Input } from '../../common/Number_Input';
import axios from 'axios';
import { API, } from '@env';
import { useSelector } from 'react-redux';
import { selectUser } from '../../store/userSlice';
import { Button } from '../../common/input';
import { Para } from '../../common/TestTag';

const ContactUs = () => {
    // const [name, setName] = useState('')
    // const [email, setEmail] = useState('')
    const [subject, setSubject] = useState('')
    const [message, setMessage] = useState('')
    
    // const [errorName, setErrorName] = useState()
    // const [errorEmail, setErrorEmail] = useState()
    const [errorSubject, setErrorSubject] = useState()
    const [errorMessage, setErrorMessage] = useState()
    // const nameRef = useRef(null);
    // const emailRef = useRef(null);
    const subjectRef = useRef(null);
    const messageRef = useRef(null);
    const [loading, setLoading] = useState(false);

    const user = useSelector(selectUser);
    //console.log("check-user",user);

  const [submitStatus, setSubmitStatus] = useState(null);

  const resetForm = () => {
  // Clear values
  // setName('');
  // setEmail('');
  setSubject('');
  setMessage('');

  // Clear errors
  // setErrorName('');
  // setErrorEmail('');
  setErrorSubject('');
  setErrorMessage('');

  // Clear success
  //setSubmitStatus(null);

  // Blur inputs
  // nameRef.current?.blur();
  // emailRef.current?.blur();
  subjectRef.current?.blur();
  messageRef.current?.blur();
};

const validateName = (value, min = 2, max = 50) => {
  const regex = new RegExp(`^[a-zA-Z\\s]{${min},${max}}$`);
  return regex.test(value.trim());
};


const handleSubmit = async () => {
  if (loading) return;
  console.log('---- VALIDATION START ----');

  // Clear errors
  // setErrorName('');
  // setErrorEmail('');
  setErrorSubject('');
  setErrorMessage('');
  setSubmitStatus(null);

  // ===== VALIDATION =====
  // if (!name || !name.trim()) {
  //   setErrorName('Name is required');
  //   return;
  // }
  // ===== NAME VALIDATION =====
  // if (!name || !name.trim()) {
  //   setErrorName('Name is required');
  //   return;
  // }

  // if (!validateName(name)) {
  //   setErrorName('Name must contain only letters and spaces (2-50 characters)');
  //   return;
  // }


  // if (!email || !email.trim()) {
  //   setErrorEmail('Email is required');
  //   return;
  // }

  // const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  // if (!emailRegex.test(email.trim())) {
  //   setErrorEmail('Enter valid email address');
  //   return;
  // }

  if (!subject || !subject.trim()) {
    setErrorSubject('Subject is required');
    return;
  }

  // if (message.trim().length < 10) {
  //   Alert.alert('Please enter messsage','If you enter a message, it must be at least 10 characters long');
  //   return; // ⛔ Stop API call
  // }

  // ===== MESSAGE VALIDATION =====
    if (!message || !message.trim()) {
      setErrorMessage('Message is required');
       //Alert.alert('Validation Error', 'Message is required');
      return;
    }

    if (message.trim().length < 10) {
      setErrorMessage('Message must be at least 10 characters long');
  //       Alert.alert(
  //   'Validation Error',
  //   'Message must be at least 10 characters long'
  // );
      return;
    }


  // ===== PREPARE PAYLOAD =====
  const payload = {
    // name: name.trim(),
    name: user?.fullName || '',
    // email: email.trim(),
    subject: subject.trim(),
    message: message?.trim() || '',
    countryCode: user?.countryCode || '',
    phone: user?.phone || '',
  };

  console.log('Validation passed. Payload:', payload);

  try {
    setLoading(true);
    const res = await axios.post(API + 'contact-us', payload);
    console.log('API Response:', res.data);

    if (res?.data?.success) {
      // ✅ SHOW SUCCESS ONLY AFTER API SUCCESS
      Alert.alert('Success',res?.data?.message || 'Your message has been sent successfully!');
      // setSubmitStatus('success');

      // Reset form AFTER success
      resetForm();

      // setTimeout(() => {
      //   setSubmitStatus(null);
      // }, 3000);
    } else {
      Alert.alert('Error', 'Something went wrong. Please try again.');
    }

  } catch (err) {
    console.log('API ERROR:', err);
    Alert.alert('Error', 'Server error. Please try again later.');
  } finally {
    setLoading(false); 
  }
};

  return (
   <KeyboardAvoidingView
    style={{ flex: 1 }}
    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
   >
   <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        bounces={false}
        >

      <View style={styles.card}>
        {/* Left Section */}
        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>Contact Information</Text>

          <InfoRow label="Address" value="JK House, 32, Block 14A, WEA, Karol Bagh, New Delhi, India - 110005" icontype="Feather" iconName="map-pin" />
          <InfoRow label="Phone" value="+91-8130555256, +91-9910673939" icontype="Feather" iconName="phone" />
          <InfoRow label="Email" value="contact@jcnumeroapp.org" icontype="Feather" iconName="mail" />
          <InfoRow label="Business Hours" value="Mon - Fri: 9AM - 5PM" icontype="MaterialCommunityIcons" iconName="clock-time-four-outline" />

          <Text style={styles.followTitle}>Follow Us</Text>
          <View style={styles.socialRow}>
            <TouchableOpacity><Icon type="Ionicons" name="logo-facebook" style={styles.socialIcon} /></TouchableOpacity>
            <TouchableOpacity><Icon type="Ionicons" name="logo-instagram" style={styles.socialIcon} /></TouchableOpacity>
            <TouchableOpacity><Icon type="Ionicons" name="logo-twitter" style={styles.socialIcon} /></TouchableOpacity>
          </View>
        </View>

        {/* Right Section */}
        <View style={styles.formSection}>
          <Text style={styles.formTitle}>Send us a message</Text>
          <Para  text={"Fill in the form below and we'll get back to you shortly"}/>

          {submitStatus === 'success' && (
            <View style={styles.successBox}>
              <Text style={styles.successText}>
                Thank you for your message! We'll get back to you shortly.
              </Text>
            </View>
          )}

          <Number_Input
                  label="Your Name"
                  // placeholder="Enter your name"
                  value={user?.fullName || ''}
                  editable={false}
                  // type="text"
                  // importent={true}
                  // error={errorName}
                  // onChangeNumber={setName}
                  // //value={name}
                  // ref={nameRef}
                />
                <Number_Input
                  label="Phone"
                  value={`+${user?.countryCode || ''} ${user?.phone || ''}`}
                  editable={false}
                />

                {/* <Number_Input
                  label="Email Address"
                  placeholder="Enter your name"
                  type="email"
                  importent={true}
                  error={errorEmail}
                  onChangeNumber={setEmail}
                  value={email}
                  ref={emailRef}
                /> */}

                <Number_Input
                  label="Subject"
                  placeholder="What is this about?"
                  type="text"
                  importent={true}
                  error={errorSubject}
                  onChangeNumber={setSubject}
                  value={subject}
                  ref={subjectRef}
                />

                <Number_Input
                  label="Message"
                  placeholder="Write your message here..."
                  type="multiline"
                  importent={true}
                  error={errorMessage}
                  onChangeNumber={(text) => {
                    setMessage(text);
                    if (errorMessage) setErrorMessage('');
                  }}
                  //onChangeNumber={setMessage}
                  value={message}
                  ref={messageRef}
                />
                <View style={{marginTop:90}}></View>
                <Button containerStyle={{marginBottom:ms(90)}} text={"Send Message"} onPress={handleSubmit} loading={loading} disabled={loading}  />

          {/* <GradientButton style={{marginBottom:ms(90)}} text={"Send Message"} width={'100%'} onPress={handleSubmit}/> */}
        
        </View>
      </View>
    </ScrollView>
    </KeyboardAvoidingView>
  );
};

const InfoRow = ({ icontype,iconName, label, value }) => (
  <View style={styles.infoRow}>
    {/* <Text style={styles.infoIcon}>{icon}</Text> */}
    <Icon type={icontype} name={iconName} style={styles.socialIcon} />
    <View>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    //padding: 16,
    //paddingBottom: 40,
    backgroundColor: '#f5f5f5',
  },
  card: {
    backgroundColor: '#fff',
    //borderRadius: 12,
    overflow: 'hidden',
    elevation: 3,
  },

  infoSection: {
    backgroundColor: '#5b2fbf',
    padding: 16,
  },

  infoTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 14,
  },

  infoRow: {
    flexDirection: 'row',
    marginBottom: 14,
  },

  infoIcon: {
    fontSize: 18,
    marginRight: 10,
  },

  infoLabel: {
    color: '#fff',
    fontWeight: '600',
  },

  infoValue: {
    color: '#e6e6ff',
    marginTop: 2,
  },

  followTitle: {
    color: '#fff',
    fontSize: 16,
    //marginTop: 10,
    marginBottom: 10,
    fontWeight: '600',
  },

  socialRow: {
    flexDirection: 'row',
  },

  socialIcon: {
    fontSize: ms(20),
    marginRight: 12,
    color:Colors.white
  },

  formSection: {
    //padding: 16,
    paddingHorizontal:ms(16),
    paddingVertical:ms(8)
  },

  formTitle: {
    fontSize: ms(16),
    fontWeight: '700',
    //marginBottom: 16,
  },

  label: {
    fontSize: 14,
    color: '#555',
    marginBottom: 6,
  },
  successBox: {
    backgroundColor: '#e6f9ec',
    borderColor: '#4caf50',
    borderWidth: 1,
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
  },

  successText: {
    color: '#2e7d32',
  },
});

export default ContactUs;
