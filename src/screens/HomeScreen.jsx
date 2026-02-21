import React, { useCallback, useEffect,useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Platform,
  ScrollView,
  Modal,
  BackHandler,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../common/color';
import { moderateScale, ms, scale, verticalScale } from 'react-native-size-matters';
import {
  bg1,
  user,
  numbers,
  dates,
  losu1,
  prediction,
  month,
  yearly,
  karmic,
} from '../common/images';
// import CircularProgress from 'react-native-circular-progress-indicator';
import { useDispatch, useSelector } from 'react-redux';
import { ScreenButton, Number } from '../common/input';
import { H2 } from '../common/TestTag';
import { selectUser, setUser } from '../store/userSlice';
// import {
//   calculateCompletionPercentage,
//   updateProfileCompletionPercentage,
// } from '../store/profileSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { API } from '@env';
import { fs } from '../common/fontSize';
import { setNumeroInsights } from '../store/numeroInsightsSlice';
import { setNumeroData } from '../store/numeroDataSlice';
import dayjs from 'dayjs';
import ConfirmModal from '../common/confirmModal';
import { useFocusEffect } from '@react-navigation/native';

const HomeScreen = ({ navigation }) => {
  const [exitModalVisible, setExitModalVisible] = useState(false);
  const dispatch = useDispatch();

  const getUserData = async () => {
    try {
      const token = await AsyncStorage.getItem('token');

      const [response, numeroData] = await Promise.all([
        await axios.get(`${API}numero-insights/query`, {
          headers: {
            authorization: `Bearer ${token}`,
          },
        }),
        await axios.get(`${API}numero-data`),
      ]);

      if (response?.data.success) {
        dispatch(setNumeroInsights(response?.data?.data));
      }

      if (numeroData?.data.success) {
        dispatch(setNumeroData(numeroData?.data?.data));
      }
    } catch (error) {
      console.log(error.response)
    }
  };

  const userData = useSelector(selectUser);
  // console.log(userData)
  // const percentage = calculateCompletionPercentage(userData);

  // const dob = userData?.userDetails.dob
  // console.log(dob)
  // const dob = userData?.userDetails.dob.split('-').reverse().join('-');

  // const { profileCompletionPercentage } = useSelector(state => state.profile);

  // useEffect(() => {
  //   dispatch(updateProfileCompletionPercentage(percentage));
  // }, [percentage]);

  const authenticate = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      console.log('token-chekkkkkk',token);
      console.log('APII',API);
      const {data} = await axios.post(API + 'user/auth', { token });
      console.log('dataaaaa',data);
      if (data?.success) {
        dispatch(setUser(data?.user));
      }
    } catch (error) {
      console.log('Authentication failed:', error.response);
    }
  };

  useEffect(() => {
    authenticate();
  }, []);

  useEffect(() => {
    getUserData();
  }, []);

  // useEffect(() => {
  // const backAction = () => {
  //   setExitModalVisible(true);
  //   return true; // prevent default behavior
  // };

  // const backHandler = BackHandler.addEventListener(
  //   'hardwareBackPress',
  //   backAction
  // );

  // return () => backHandler.remove();
  // }, []);

  useFocusEffect(
    useCallback(() => {
      const backAction = () => {
        setExitModalVisible(true);
        return true; // prevent default back behavior
      };

      const subscription = BackHandler.addEventListener(
        'hardwareBackPress',
        backAction
      );

      return () => subscription.remove(); // remove when screen unfocus
    }, [])
  );


  const handleExitYes = () => {
    setExitModalVisible(false);
    BackHandler.exitApp();
  };

  const handleExitNo = () => {
    setExitModalVisible(false);
  };



  return (
    <SafeAreaProvider>
      <SafeAreaView
        style={styles.safeArea}
        edges={['left', 'right']}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={verticalScale(-20)}
          style={{ flex: 1 }}
        >
          <ScrollView contentContainerStyle={styles.scrollContainer} bounces={false}>
            <Image
              source={bg1}
              resizeMode="cover"
              style={{
                width: '85%',
                height: ms(180),
                marginLeft: 'auto',
                marginTop: -ms(40)
              }}
            />

            <View style={[styles.innerView, { marginTop: verticalScale(-40) }]}>
              <Text style={styles.helloText}>Hello,</Text>
              <Text style={styles.nameText}>{userData?.fullName}</Text>
            </View>

            {/* {!profileCompletionPercentage === 100 && (
              <TouchableOpacity
                onPress={() => navigation.navigate('ProfileScreen')}
                style={{ padding: moderateScale(15) }}
              >
                <View style={styles.profileContainer}>
                  <Text style={styles.profileText}>
                    Your Profile is completed
                  </Text>
                  <CircularProgress
                    value={profileCompletionPercentage}
                    activeStrokeColor={Colors.primary}
                    activeStrokeSecondaryColor={Colors.secondary}
                    activeStrokeWidth={moderateScale(10)}
                    inActiveStrokeWidth={moderateScale(10)}
                    inActiveStrokeOpacity={0.2}
                    radius={moderateScale(30)}
                  />
                </View>
              </TouchableOpacity>
            )} */}

            <View style={{ padding: moderateScale(15) }}>
              <View style={styles.numberContainer1}>
                <Text
                  style={{
                    fontSize: fs.sm,
                    fontWeight: '600',
                    color: Colors.primary,
                  }}
                >
                  Your Date of Birth: {dayjs(userData?.userDetails.dob).format("DD-MM-YYYY")}
                </Text>
                <View style={styles.numberContainer}>
                  <Number
                    num={userData?.userDetails.psychicNumber}
                    text={`Psychic\nNumber`}
                  />
                  <Number
                    num={userData?.userDetails.destinyNumber}
                    text={`Destiny\nNumber`}
                  />
                  <Number
                    num={userData?.userDetails.nameNumber}
                    text={`Name\nNumber`}
                  />
                </View>
              </View>
            </View>

            <View
              style={{
                padding: moderateScale(15),
                borderRadius: moderateScale(15),
              }}
            >
              <View style={styles.insightsContainer}>
                <H2 text="Numerology Insights" />
                <View style={styles.insightsGrid}>
                  <ScreenButton
                    onPress={() => navigation.navigate('Knowabout')}
                    source={user}
                    text={`Know about yourself`}
                  />
                  <ScreenButton
                    onPress={() => navigation.navigate('LuckyNumber')}
                    source={numbers}
                    text={`Know your lucky number and date`}
                  />
                  <ScreenButton
                    onPress={() => navigation.navigate('LuckyColor')}
                    source={dates}
                    text={`Know your lucky color`}
                  />
                  <ScreenButton
                    onPress={() => navigation.navigate('LoshuGrid')}
                    source={losu1}
                    text={`Lo Shu grid`}
                  />
                  <ScreenButton
                    onPress={() => navigation.navigate('NameComaptibility')}
                    source={user}
                    text={`Name Compatibility`}
                  />
                  <ScreenButton
                    onPress={() => navigation.navigate('TodayPrediction')}
                    source={prediction}
                    text={`Today's prediction`}
                  />
                  <ScreenButton
                    onPress={() => navigation.navigate('MonthlyPrediction')}
                    source={month}
                    text={`This month prediction`}
                  />
                  <ScreenButton
                    onPress={() => navigation.navigate('YearlyPrediction')}
                    source={yearly}
                    text={`This year prediction`}
                  />
                  <ScreenButton
                    onPress={() => navigation.navigate('Karmic')}
                    source={karmic}
                    text={`Karmic Debt`}
                  />
                  <ScreenButton
                    onPress={() => navigation.navigate('Adhar')}
                    source={numbers}
                    text={`Aadhaar Card`}
                  />
                  <ScreenButton
                    onPress={() => navigation.navigate('Passport')}
                    source={numbers}
                    text={`Passport Number`}
                  />
                  <ScreenButton
                    onPress={() => navigation.navigate('Driving')}
                    source={numbers}
                    text={`Driving License`}
                  />
                </View>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
        <ConfirmModal
            visible={exitModalVisible}
            title="Exit App"
            subtitle="Are you sure you want to exit?"
            onNo={() => setExitModalVisible(false)}
            onYes={() => {
                setExitModalVisible(false);
                handleExitYes();
            }}
        />
        {/* <Modal
          transparent
          animationType="fade"
          visible={exitModalVisible}
          onRequestClose={handleExitNo}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalBox}>
              <Text style={styles.modalTitle}>Exit App</Text>
              <Text style={styles.modalText}>
                Are you sure you want to exit?
              </Text>

              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={[styles.modalBtn, { backgroundColor: '#ccc' }]}
                  onPress={handleExitNo}
                >
                  <Text>No</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.modalBtn, { backgroundColor: Colors.primary }]}
                  onPress={handleExitYes}
                >
                  <Text style={{ color: 'white' }}>Yes</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal> */}

      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: 'ghostwhite',
  },
  scrollContainer: {
    flexGrow: 1,
    paddingBottom: ms(10),
  },
  innerView: {
    paddingHorizontal: 20,
  },
  helloText: {
    fontSize: fs.xxl,
    fontWeight: '900',
    color: Colors.heading,
  },
  nameText: {
    fontSize: fs.xl,
    fontWeight: '900',
    color: Colors.primary,
  },
  subText: {
    fontSize: fs.m,
    fontWeight: '500',
    color: Colors.secondary,
    marginTop: verticalScale(5),
  },
  profileContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingVertical: moderateScale(10),
    borderRadius: moderateScale(5),
  },
  profileText: {
    fontSize: scale(16),
    fontWeight: '500',
    color: Colors.secondary,
  },
  numberContainer1: {
    backgroundColor: 'white',
    padding: moderateScale(15),
    elevation: 5,
    borderRadius: moderateScale(5),
  },
  numberContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  insightsContainer: {
    padding: moderateScale(15),
    elevation: 5,
    backgroundColor: 'white',
    // backgroundColor: 'ghostwhite',
    borderRadius: moderateScale(10),
  },
  insightsTitle: {
    fontSize: scale(16),
    fontWeight: '500',
    color: Colors.heading,
  },
  insightsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    // justifyContent: 'flex-start',
    justifyContent: 'space-between',
    marginTop: verticalScale(10),
  },
  numberText: {
    textAlign: 'center',
    fontSize: scale(14),
    fontWeight: '900',
    color: Colors.primary,
  },
  numberLabel: {
    fontSize: scale(11),
    fontWeight: '500',
    color: Colors.primary,
    textAlign: 'center',
  },

  modalOverlay: {
  flex: 1,
  backgroundColor: 'rgba(0,0,0,0.5)',
  justifyContent: 'center',
  alignItems: 'center',
},
modalBox: {
  width: '80%',
  backgroundColor: 'white',
  borderRadius: 10,
  padding: 20,
  alignItems: 'center',
},
modalTitle: {
  fontSize: 18,
  fontWeight: '700',
  marginBottom: 10,
},
modalText: {
  fontSize: 14,
  color: '#555',
  marginBottom: 20,
  textAlign: 'center',
},
modalButtons: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  width: '100%',
},
modalBtn: {
  flex: 1,
  padding: 10,
  borderRadius: 6,
  alignItems: 'center',
  marginHorizontal: 5,
},

});
