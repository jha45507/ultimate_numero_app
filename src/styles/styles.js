import {
  moderateScale,
  ms,
  scale,
  verticalScale,
} from 'react-native-size-matters';
import { Colors } from '../common/color';
import { Dimensions, StyleSheet } from 'react-native';
import { fs } from '../common/fontSize';
const { height: screenHeight } = Dimensions.get('window');
const { width: screenWidth } = Dimensions.get('window');

// Comprehensive styles for wrap, Number_input, Phone_number, Login, components
export const Styles = StyleSheet.create({
  // Number_Input styles
  container: {
    position: 'relative',
    marginVertical: verticalScale(8),
  },
  label: {
    fontSize: fs.sm,
    color: '#333',
    fontWeight: '600',
    marginBottom: verticalScale(5),
  },
  input: {
    width: screenWidth * 0.63,
    // width: screenWidth * 0.64,
    borderWidth: 1,
    borderColor: '#ddd',
    fontSize: fs.sl,
    color: '#333',
    paddingHorizontal: ms(10),
    borderRadius: moderateScale(8),
    height: ms(45),
    backgroundColor: '#fff',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  input1: {
    // width: screenWidth * 0.64,
    borderWidth: 1,
    borderColor: '#ddd',
    fontSize: fs.sl,
    color: '#333',
    paddingHorizontal: ms(10),
    borderRadius: moderateScale(8),
    height: ms(40),
    backgroundColor: '#fff',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  inputFocused: {
    borderColor: Colors.primary || '#007AFF',
    borderWidth: 2,
  },
  inputError: {
    borderColor: '#ff4444',
    borderWidth: 2,
  },
  multiline: {
    minHeight: verticalScale(100),
    textAlignVertical: 'top',
    paddingTop: verticalScale(12),
  },
  passwordInput: {
    paddingRight: scale(50),
  },
  icon: {
    position: 'absolute',
    right: scale(15),
    top: '50%',
    transform: [{ translateY: -verticalScale(10) }],
  },
  errorText: {
    color: '#ff4444',
    fontSize: fs.sm,
    marginTop: verticalScale(4),
    marginLeft: scale(4),
  },

  // Gender input styles
  genderContainer: {
    marginVertical: verticalScale(10),
  },
  genderOptions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: verticalScale(8),
  },
  genderOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: verticalScale(8),
  },
  radioOuter: {
    height: scale(20),
    width: scale(20),
    borderRadius: scale(10),
    borderWidth: 2,
    borderColor: '#ddd',
    marginRight: scale(8),
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioOuterSelected: {
    borderColor: Colors.primary || '#007AFF',
  },
  radioInner: {
    height: scale(10),
    width: scale(10),
    borderRadius: scale(5),
    backgroundColor: Colors.primary || '#007AFF',
  },
  genderLabel: {
    fontSize: fs.sm,
    color: '#333',
  },

  // Phone_Number styles
  codeBox: {
    width: screenWidth * 0.25,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: moderateScale(8),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: ms(45),
    paddingHorizontal: scale(8),
    backgroundColor: '#fff',
    marginRight: scale(10),
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  codeBoxError: {
    borderColor: '#ff4444',
    borderWidth: 2,
  },
  countryCodeText: {
    color: '#333',
    fontSize: fs.sm,
    fontWeight: '600',
  },

  // Login styles
  otpContainer: {
    marginVertical: verticalScale(20),
  },
  otpPinContainer: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: moderateScale(8),
    backgroundColor: '#fff',
  },
  otpFocusedContainer: {
    borderColor: Colors.primary || '#007AFF',
    borderWidth: 2,
  },
  resendButton: {
    alignSelf: 'flex-end',
    paddingVertical: verticalScale(8),
    paddingHorizontal: scale(12),
  },
  resendText: {
    fontWeight: 'bold',
    fontSize: fs.sm,
  },

  // Wrap styles
  safeArea: {
    flex: 1,
    backgroundColor: 'ghostwhite',
    //backgroundColor: 'white',
    // backgroundColor: Colors.background || '#f8f9fa',
  },
  keyboardView: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingBottom: ms(30),
    minHeight: screenHeight - ms(100),
  },
  innerView: {
    paddingHorizontal: ms(16),
    flex: 1,
    paddingTop: verticalScale(20),
  },
});
