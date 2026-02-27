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
  ImageBackground,
  Dimensions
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
  IOSbg,
  newLogo,
  sunImage,
  aadhar,
  passport,
  drivingLicense,
  luckyColor,
  nameCompatibility,
} from '../common/images';
// import CircularProgress from 'react-native-circular-progress-indicator';
import { useDispatch, useSelector } from 'react-redux';
import { ScreenButton, Number } from '../common/input';
import { H2, Para } from '../common/TestTag';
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
import CommonCard from '../common/commonCard';
//const API =`https://staging.api.jcnumeroapp.org/api/v1/`

const HomeScreen = ({ navigation }) => {
  const [exitModalVisible, setExitModalVisible] = useState(false);
  const dispatch = useDispatch();
  const { height } = Dimensions.get('window');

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
        {/* IOS Home Screen Design */} 
         {Platform.OS === 'ios' && (
          <ImageBackground source={IOSbg} resizeMode="cover" style={styles.headerBackground}>
            {/* Logo */}
            <ScrollView contentContainerStyle={[styles.scrollContainer,{paddingHorizontal:20,alignItems:'center'}]} bounces={false} >
            <Image source={newLogo} style={styles.logo} resizeMode="contain"/>
            <Text style={styles.greeting}>Hi, {userData?.fullName}</Text>
            <Text style={styles.quote}>{`Take a deep breathe; let the right numbers\nshape your day with clarity and positivity`}</Text>
            
            <View style={styles.quoteCard}>  
              <Text style={styles.quoteText}>Success is always for those persons who know they can achieve it.</Text>
              <Text style={styles.author}>— Dr. J C Chaudhry</Text>
            </View>
            <CommonCard containerStyle={{paddingVertical: moderateScale(0),}}>
              <View style={{alignItems:'center'}}>
                <Image source={sunImage} style={styles.sunImage} resizeMode="contain"/>
                <H2 text={"Daily Prediction"} style={{fontSize:scale(14)}}/>
              </View>
              <Para style={{fontSize:scale(10),lineHeight:15, marginVertical: moderateScale(5),}} text={"In today's prediction, we shall consider the date/single number of date for 2nd March prediction"}/>
              <Para style={{fontSize:scale(10),lineHeight:15, marginVertical: moderateScale(5),}} text={"This number 2 is ruled by Moon"}/>
              <Para style={{fontSize:scale(10),lineHeight:15, marginVertical: moderateScale(5),}} text={"People born on the 1, 10, 19, 28, 3, 12, 21, 30, 4, 13, 22, 31, 7, 16, 25, 8, 17, 26, 9, 18, 27 will have a good day today. Visiting a place of worship will bring you peace and clarity"}/>
              <Para style={{fontSize:scale(10),lineHeight:15, marginVertical: moderateScale(5),}} text={"People born on the 2, 11, 20, 29, 5, 14, 23, 6, 15, 24 will have an average day today. Travel plans today may face unexpected obstacles"}/>
            </CommonCard>
            <CommonCard containerStyle={{paddingVertical: moderateScale(5),}}>
              <Para style={{fontSize:scale(10),lineHeight:15, marginVertical: moderateScale(5),}} text={"Numerology, as taught by Dr. JC Chaudhry, is the study of how numbers influence human life. It explains how your date of birth and name carry specific vibrations that shape your personality, opportunities, and life direction. By understanding these numbers, you gain clarity,alignment, and better control over your decisions."}/>
            </CommonCard>
            </ScrollView>
            </ImageBackground>
         )}
        {/* Android Home Screen Design */}
        {Platform.OS === 'android' && (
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
                    text={`Know your lucky number and days`}
                  />
                  <ScreenButton
                    onPress={() => navigation.navigate('LuckyColor')}
                    source={luckyColor}
                    text={`Know your lucky color`}
                  />
                  <ScreenButton
                    onPress={() => navigation.navigate('LoshuGrid')}
                    source={losu1}
                    text={`Lo Shu grid`}
                  />
                  <ScreenButton
                    onPress={() => navigation.navigate('NameComaptibility')}
                    source={nameCompatibility}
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
                    source={aadhar}
                    text={`Aadhaar Card`}
                  />
                  <ScreenButton
                    onPress={() => navigation.navigate('Passport')}
                    source={passport}
                    text={`Passport Number`}
                  />
                  <ScreenButton
                    onPress={() => navigation.navigate('Driving')}
                    source={drivingLicense}
                    text={`Driving License`}
                  />
                </View>
              </View>
            </View>
          </ScrollView>
        )} 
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
    paddingBottom: ms(20),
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
headerBackground: {
  flex: 1,
  width: '100%',
  justifyContent: 'flex-start',
  alignItems: 'center',
  paddingTop: verticalScale(15),
},
logo: {
  width: scale(120),
  height: verticalScale(80),
},
sunImage:{
  width: scale(30),
  height: verticalScale(30),
},
greeting: {
  fontSize: scale(18),
  fontWeight: '700',
  color: 'white',
  marginTop: verticalScale(8),
},

quote: {
  fontSize: scale(12),
  textAlign: 'center',
  color: 'white',
  marginTop: verticalScale(5),
  //paddingHorizontal: scale(20),
  fontWeight:'500'
},

quoteCard: {
  borderWidth: 0.7,
  borderColor: '#ffffff',
  borderStyle: 'dashed',
  borderTopRightRadius: 15,
  borderBottomLeftRadius: 15,
  paddingVertical: 5,
  paddingHorizontal: 20,
  marginTop:165,
  backgroundColor:'transparant',
  justifyContent:'center',
  alignItems:'center',
  width:'80%'
},

quoteText: {
  color:Colors.white,
  fontSize: scale(12),
  textAlign: 'center',
  fontWeight: '700'
},

author: {
  marginTop: 5,
  textAlign: 'center',
  color: '#fff',
  fontSize: scale(8),
  fontWeight: '600'
},
});
