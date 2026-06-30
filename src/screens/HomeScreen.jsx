import React, { useCallback, useEffect, useState } from 'react';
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
  Dimensions,
  ActivityIndicator,
  Share,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../common/color';
import {
  moderateScale,
  ms,
  scale,
  verticalScale,
} from 'react-native-size-matters';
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
  child,
  house,
  car,
  merriage,
  luckyName,
  business,
  vastuImg,
  financeImg,
  career,
  mobile,
  health,
  BannerImage,
} from '../common/images';
import { useDispatch, useSelector } from 'react-redux';
import { ScreenButton, Number, Circle } from '../common/input';
import { H2, Para } from '../common/TestTag';
import { selectUser, setUser } from '../store/userSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { API,VITE_PUBLIC_ASSET,VITE_AWS_S3_FOLDER_PATH } from '@env';
import { fs } from '../common/fontSize';
import { selectNumeroInsights, setNumeroInsights } from '../store/numeroInsightsSlice';
import { setNumeroData } from '../store/numeroDataSlice';
import dayjs from 'dayjs';
import ConfirmModal from '../common/confirmModal';
import { useFocusEffect } from '@react-navigation/native';
import CommonCard from '../common/commonCard';
import Icon from '../common/icons';
import VastuListCard from './premium/vastu/Common/vastuListCard';
import { useAuthApi } from '../utils/api';
import GradientButton from '../common/gradientBtn';
import CourseCard from './courseSection/common/courseCard';
import { formatDate, getTodayDate } from '../utils/dateCalculationFunction';
import HealthCard from '../common/healthCard';
import RemedyKitCard from './shopSection/remedyKit/remedyKitCard';
import { fetchRemedyKit } from '../store/shop/remedyKitSlice';
import messaging from '@react-native-firebase/messaging';
import notifee, { AndroidImportance } from '@notifee/react-native';

const awsURL = VITE_PUBLIC_ASSET + VITE_AWS_S3_FOLDER_PATH;

const HomeScreen = ({ navigation }) => {
  const [exitModalVisible, setExitModalVisible] = useState(false);
  const dispatch = useDispatch();
  const { height } = Dimensions.get('window');

  const getFcmToken = async () => {
    const token = await AsyncStorage.getItem('token');
    console.log('JWT Token from AsyncStorage:', token);
      try {
        if (Platform.OS === 'ios') {
          await messaging().registerDeviceForRemoteMessages();
          const apnsToken = await messaging().getAPNSToken();
          console.log('APNS Token:', apnsToken);

          if (!apnsToken) {
            console.warn('APNS token nahi mila — real device use karo');
            return;
          }
        }
        const fcmToken = await messaging().getToken();
        console.log('FCM Token:', fcmToken);
        
        // Send to backend
        const response = await fetch(API +
          'user/fcm-token',
          {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ fcmToken: fcmToken }),
          }
        );
        
        const data = await response.json();
        if (data.success) {
          // console.log('Token updated successfully');
          console.log('Server Response:', data);
        }
      } catch (error) {
        console.error('Error updating FCM token:', error);
      }
  };

  useEffect(() => {
    getFcmToken();
    // Foreground message handler
    // const unsubscribe = messaging().onMessage(async remoteMessage => {
    //   Alert.alert('A new FCM message arrived!', JSON.stringify(remoteMessage));
    // });
    const unsubscribe = messaging().onMessage(async remoteMessage => {
    console.log('Foreground Message:', remoteMessage);

    const channelId = await notifee.createChannel({
      id: 'default',
      name: 'Default Channel',
      importance: AndroidImportance.HIGH,
    });

    await notifee.displayNotification({
      title:
        remoteMessage.notification?.title || 'New Notification',
      body:
        remoteMessage.notification?.body || '',
      android: {
        channelId,
        // largeIcon: newLogo,
        //smallIcon: 'ic_notification',
        pressAction: {
          id: 'default',
        },
      },
      ios: {
        foregroundPresentationOptions: {
          badge: true,
          sound: true,
          banner: true,
          list: true,
        },
      },
    });
  });

    return unsubscribe;
  }, []);

  const insights = useSelector(selectNumeroInsights);
    const today = getTodayDate();

    // Extract today's predictions from Redux store
    const todayPredictions = insights?.todayPredictions || {
        number: 0,
        positivePoints: [],
        negativePoints: []
    };
    // const antiWithPsychic = todayPredictions.antiWithPsychic || false;
    const isLuckyDay = todayPredictions.isLuckyDay || false;

    // Get personal day number, limit positive and negative points to 5
    const personalDayNumber = todayPredictions.number || 0;

    //Points to show
    let predictionPoints;
    let shortDesc;
    if (!isLuckyDay) {
        predictionPoints = todayPredictions?.negativePoints?.slice(0, 5) || [];
        shortDesc = (<Para text={`Your Personal Day Number for ${today} is ${personalDayNumber}, which doesn’t match well with your Psychic Number. It may not be your lucky day—there could be delays or minor setbacks, so take things slow and stay mindful.`}/>);

    } else {
        predictionPoints = todayPredictions?.positivePoints?.slice(0, 5) || [];
        shortDesc = (<Para text={`Your Personal Day Number for ${today} is ${personalDayNumber}, which aligns well with your Psychic Number. It’s a lucky day for you—things are likely to go smoothly, and your efforts may bring good results.`} />);
    }  

    const APP_LINK = Platform.OS === 'android' ? 'https://play.google.com/apps/internaltest/4701627266501713831' : 'https://apps.apple.com/in/app/jc-nummerro-app/id1529437444';
    const handleShareApp = async () => {
      try {
        await Share.share({
          message: `Download JC Numero App and discover your Psychic Number, Destiny Number, Daily Predictions, Lo Shu Grid, Numerology Reports and more.\n${APP_LINK}`,
        });
      } catch (error) {
        console.log(error);
      }
    };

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

      // if (response?.data.success) {
      //   dispatch(setNumeroInsights(response?.data?.data));
      // }
       if (response?.data?.success) {
        const numeroInsights = response?.data?.data || {};
        dispatch(setNumeroInsights(numeroInsights));
        console.log('INSIGHT DATA =>', numeroInsights);
        const missingNumbers = numeroInsights?.loShuGridData?.missingNumbers || [];
        console.log('MISSING NUMBERS =>', missingNumbers);
        if (missingNumbers && missingNumbers.length > 0) {
          dispatch(fetchRemedyKit({ missingNumber: missingNumbers }));
        } 
        // // 🔥 Prevent Crash
        // if (
        //   Array.isArray(missingNumbers) &&
        //   missingNumbers.length > 0
        // ) {
        //   dispatch(
        //     fetchRemedyKit({
        //       missingNumber: missingNumbers,
        //     })
        //   );
        // } else {
        //   console.log('NO MISSING NUMBERS FOUND');
        // }
      }

      if (numeroData?.data.success) {
        dispatch(setNumeroData(numeroData?.data?.data));
      }
      // const numeroInsights = response.data?.data;
      // const missingNumbers = numeroInsights?.loShuGridData?.missingNumbers;
      // if (missingNumbers && missingNumbers.length > 0) {
      //     dispatch(fetchRemedyKit({ missingNumber: missingNumbers }));
      // } 
                    
    } catch (error) {
      console.log(error.response);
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
      console.log('token-chekkkkkk', token);
      console.log('APII', API);
      const { data } = await axios.post(API + 'user/auth', { token });
      console.log('dataaaaa', data);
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
        backAction,
      );

      return () => subscription.remove(); // remove when screen unfocus
    }, []),
  );

  const handleExitYes = () => {
    setExitModalVisible(false);
    BackHandler.exitApp();
  };

  const handleExitNo = () => {
    setExitModalVisible(false);
  };

  //Premium Services
  const activeSubscription = userData?.activeSubscription;
  console.log('check-userData', userData);
  console.log('chekkkk', activeSubscription);

  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const isSubscribed = activeSubscription;
  const [showAll, setShowAll] = useState(true);
  // const [pendingRoute, setPendingRoute] = useState(null);

  const SERVICES = [
    {
      id: 'child',
      text: 'Child Numerology',
      source: child,
      route: 'ChildNumerology',
    },
    {
      id: 'luckyName',
      text: 'Lucky name',
      source: luckyName,
      route: 'LuckyNameInput',
    },
    {
      id: 'nameCorrection',
      text: 'Name Correction',
      source: nameCompatibility,
      route: 'NameCorrectionInput',
    },
    {
      id: 'career',
      text: 'Career Guidance',
      source: career,
      route: 'CareerGuidanceInput',
    },
    {
      id: 'mobile',
      text: 'Mobile Numerology',
      source: mobile,
      route: 'MobileNumerology',
    },
    {
      id: 'house',
      text: 'House Numerology',
      source: house,
      route: 'HouseNumerology',
    },
    {
      id: 'vehicle',
      text: 'Vehicle Numerology',
      source: car,
      route: 'VehicleNumerology',
    },
    {
      id: 'marriage',
      text: 'Marriage Numerology',
      source: merriage,
      route: 'MarriageNumerology',
    },
    {
      id: 'business',
      text: 'Business Numerology',
      source: business,
      route: 'BusinessNemerology',
    },
    {
      id: 'financial',
      text: 'Financial Numerology',
      source: financeImg,
      route: 'FinancialNumerology',
    },
    {
      id: 'health',
      text: 'Health Numerology',
      source: health,
      route: 'HealthNumerologyInput',
    },
    {
      id: 'vastu',
      text: 'Vastu',
      source: vastuImg,
      route: 'Vastu',
    },
  ];

  const closeModal = () => {
    setShowSubscriptionModal(false);
    //setPendingRoute(null);
  };
  // const openModal = () => {
  //     setShowSubscriptionModal(true);
  //     //setPendingRoute(null);
  // };

  const handleServiceClick = service => {
    if (!isSubscribed) {
      setShowSubscriptionModal(true);
      return;
    }
    navigation.navigate(service.route);
  };
  const handleSubscribeNow = () => {
    setShowSubscriptionModal(false);
    navigation.navigate('PricingPage');
  };

  // Display only 6 services initially or all services when showAll is true
  const displayedServices = showAll ? SERVICES : SERVICES.slice(0, 9);

  //Report Section
  const [reports, setReports] = useState([]);
  const { data, error, isLoading } = useAuthApi('/reports/active');

  useEffect(() => {
    if (data && data.success && !error) {
      setReports(data?.data || []);
    }
  }, [data, error]);
  const isIndian = String(userData?.countryCode) === '91';
  const currency = isIndian ? 'INR' : 'USD';
  const currencySymbol = isIndian ? '₹' : '$';
  
  const handleReportClick = (report) => {
  navigation.navigate('ReportDetails', {
    slug: report.slug,
    reportId: report.id
    });
  };

//course section
// Courses Section
const [courses, setCourses] = useState([]);
const [courseLoading, setCourseLoading] = useState(false);
const fetchCourses = async () => {
  try {
    setCourseLoading(true);

    const token = await AsyncStorage.getItem('token');

    const response = await axios.get(`${API}courses`, {
      headers: {
        authorization: `Bearer ${token}`,
      },
    });

    if (response?.data?.success) {
      setCourses(response?.data?.data || []);
    } else {
      setCourses([]);
    }

  } catch (error) {
    console.log("Course API Error", error?.response);
    setCourses([]);
  } finally {
    setCourseLoading(false);
  }
};
useEffect(() => {
  fetchCourses();
}, []);
const handleCourseClick = (course) => {
  navigation.navigate('CourseDetails', {
    slug: course?.slug,
    data: course,
  });
};
const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;

    if (hours > 0) {
      return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
    }
    return `${mins}m`;
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea} edges={['left', 'right']}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={verticalScale(-20)}
          style={{ flex: 1 }}
        >

          {Platform.OS === 'ios' && (
            // <ImageBackground
            //   source={IOSbg}
            //   resizeMode="cover"
            //   style={styles.headerBackground}
            // >
            
            //   <ScrollView
            //     contentContainerStyle={[
            //       styles.scrollContainer,
            //       { paddingHorizontal: 20, alignItems: 'center' },
            //     ]}
            //     bounces={false}
            //   >
             <ScrollView
                contentContainerStyle={{ flexGrow: 1, }}
                showsVerticalScrollIndicator={false}
                bounces={false}
              >
                {/* TOP IMAGE (35%) */}
                <ImageBackground
                  source={IOSbg}
                  resizeMode="cover"
                  style={{
                    width: '100%',
                    //height: height * 0.42, // ✅ 40% dynamic height
                    justifyContent: 'flex-start',
                    alignItems: 'center',
                    paddingTop: verticalScale(15),
                    paddingBottom: verticalScale(20),
                  }}
                >
                <Image
                  source={newLogo}
                  style={styles.logo}
                  resizeMode="contain"
                />
                <Text style={styles.greeting}>Hi, {userData?.fullName}</Text>
                <Text
                  style={styles.quote}
                >{`Take a deep breathe; let the right numbers\nshape your day with clarity and positivity`}</Text>

                <View style={styles.quoteCard}>
                  <Text style={styles.quoteText}>
                    Success is always for those persons who know they can
                    achieve it.
                  </Text>
                  <Text style={styles.author}>— Dr. J C Chaudhry</Text>
                </View>
                </ImageBackground>
                <View
                    style={{
                      backgroundColor: '#6981ec',
                      borderTopLeftRadius: 16,
                      borderTopRightRadius: 16,
                      marginTop: -20, // overlap effect like Android
                      marginBottom:0,
                      paddingHorizontal:10,
                    
                    }}
                  >

                  <View style={{ paddingVertical: moderateScale(15) ,marginBottom:-10}}>
                    <View style={styles.numberContainer1}>
                      <Text
                        style={{
                          fontSize: fs.sm,
                          fontWeight: '600',
                          color: Colors.primary,
                        }}
                      >
                        Your Date of Birth:{' '}
                        {dayjs(userData?.userDetails.dob).format('DD-MM-YYYY')}
                      </Text>
                      <View style={styles.numberContainer}>
                        <Number
                          num={userData?.userDetails.psychicNumber || 0}
                          text={`Psychic\nNumber`}
                        />
                        <Number
                          num={userData?.userDetails.destinyNumber || 0}
                          text={`Destiny\nNumber`}
                        />
                        <Number
                          num={userData?.userDetails.nameNumber || 0}
                          text={`Name\nNumber`}
                        />
                      </View>
                    </View>
                  </View>
                  <CommonCard
                    containerStyle={{ paddingVertical: moderateScale(5),marginTop: moderateScale(0), }}
                  >
                    <View style={{ alignItems: 'center' }}>
                      <Image
                        source={sunImage}
                        style={styles.sunImage}
                        resizeMode="contain"
                      />
                      <H2
                        text={'Daily Prediction'}
                        style={{ fontSize: scale(14) }}
                      />
                    </View>
                    <Circle num={personalDayNumber} style={styles.circleBox} title={"Personal Day Number"}/>
                    <Para style={{marginVertical: moderateScale(5),}} text={shortDesc}/>
                    {/* <Para
                      style={{
                        fontSize: scale(10),
                        lineHeight: 15,
                        marginVertical: moderateScale(5),
                      }}
                      text={
                        "In today's prediction, we shall consider the date/single number of date for 2nd March prediction"
                      }
                    />
                    <Para
                      style={{
                        fontSize: scale(10),
                        lineHeight: 15,
                        marginVertical: moderateScale(5),
                      }}
                      text={'This number 2 is ruled by Moon'}
                    />
                    <Para
                      style={{
                        fontSize: scale(10),
                        lineHeight: 15,
                        marginVertical: moderateScale(5),
                      }}
                      text={
                        'People born on the 1, 10, 19, 28, 3, 12, 21, 30, 4, 13, 22, 31, 7, 16, 25, 8, 17, 26, 9, 18, 27 will have a good day today. Visiting a place of worship will bring you peace and clarity'
                      }
                    />
                    <Para
                      style={{
                        fontSize: scale(10),
                        lineHeight: 15,
                        marginVertical: moderateScale(5),
                      }}
                      text={
                        'People born on the 2, 11, 20, 29, 5, 14, 23, 6, 15, 24 will have an average day today. Travel plans today may face unexpected obstacles'
                      }
                    /> */}
                  </CommonCard>
                  <CommonCard containerStyle={{ paddingVertical: moderateScale(5),marginTop: moderateScale(10), }}>
                    {predictionPoints?.length > 0 ? (   
                      <>
                          {predictionPoints?.map((point, index) => (
                              <View key={index} style={{flexDirection: 'row',alignItems: 'center',paddingHorizontal: 10,}}>
                                  <Icon type="FontAwesome" name="check-circle" size={20} color={Colors.textGreen600} style={{ marginRight: 10 }}/>
                                  <Para text={point} style={{width:"95%"}} />
                              </View>
                          ))}
                      </>
                  ):(
                    <HealthCard
                          backgroundColor={Colors.bgGray50}
                          iconType="Ionicons"
                          iconName="information-circle-outline"
                          iconColor={Colors.textYellow500}
                          titleColor={Colors.text}
                          titleFontWeight='500'
                          titleFontSize={ms(12)}
                          title={`Positive predictions will appear here once your profile is complete.`}
                      />  
                  )}
                    
                    {/* <Para
                      style={{
                        fontSize: scale(10),
                        lineHeight: 15,
                        marginVertical: moderateScale(5),
                      }}
                      text={
                        'Numerology, as taught by Dr. JC Chaudhry, is the study of how numbers influence human life. It explains how your date of birth and name carry specific vibrations that shape your personality, opportunities, and life direction. By understanding these numbers, you gain clarity,alignment, and better control over your decisions.'
                      }
                    /> */}
                  </CommonCard>
                  <CommonCard containerStyle={{mpaddingVertical: moderateScale(10),marginTop: moderateScale(10),marginBottom:20 }}>
                    <Para style={{marginVertical: moderateScale(5),}}
                      text={'Numerology, as taught by Dr. JC Chaudhry, is the study of how numbers influence human life. It explains how your date of birth and name carry specific vibrations that shape your personality, opportunities, and life direction. By understanding these numbers, you gain clarity,alignment, and better control over your decisions.'}
                    />
                  </CommonCard>
                  {/* Remedy Kit Section */}
                  <View style={styles.insightsContainer}>
                    <H2 text="Your Remedy Kit" />

                    <View style={{ paddingVertical: moderateScale(10) }}>
                      <RemedyKitCard />
                    </View>
                  </View>
                   <GradientButton
                      width={"100%"}
                      text="Share App With Friends"
                      onPress={handleShareApp}
                      icon={{
                        type: 'Ionicons',
                        name: 'share-social-outline',
                      }}
                    style={{ marginTop: 10 }}
                  />
                  </View>
              </ScrollView>
          )}


          {/* Android Home Screen Design */}
          {Platform.OS === 'android' && (
            <ScrollView
              contentContainerStyle={styles.scrollContainer}
              bounces={false}
            >
              <Image
                source={bg1}
                resizeMode="cover"
                style={{
                  width: '85%',
                  height: ms(180),
                  marginLeft: 'auto',
                  marginTop: -ms(40),
                }}
              />

              <View style={[styles.innerView, { marginTop: verticalScale(-40) }]}>
                <Text style={styles.helloText}>Hello,</Text>
                <Text style={styles.nameText}>{userData?.fullName}</Text>
              </View>

              <View style={{ padding: moderateScale(15) }}>
                <View style={styles.numberContainer1}>
                  <Text
                    style={{
                      fontSize: fs.sm,
                      fontWeight: '600',
                      color: Colors.primary,
                    }}
                  >
                    Your Date of Birth:{' '}
                    {dayjs(userData?.userDetails.dob).format('DD-MM-YYYY')}
                  </Text>
                  <View style={styles.numberContainer}>
                    <Number
                      num={userData?.userDetails.psychicNumber || 0}
                      text={`Psychic\nNumber`}
                    />
                    <Number
                      num={userData?.userDetails.destinyNumber || 0}
                      text={`Destiny\nNumber`}
                    />
                    <Number
                      num={userData?.userDetails.nameNumber || 0}
                      text={`Name\nNumber`}
                    />
                  </View>
                </View>
              </View>
              <View style={{ backgroundColor: 'ghostwhite', paddingHorizontal:15}}>
                <CommonCard
                  containerStyle={{ paddingVertical: moderateScale(5),marginTop: moderateScale(0), }}
                >
                  <View style={{ alignItems: 'center' }}>
                    <Image
                      source={sunImage}
                      style={styles.sunImage}
                      resizeMode="contain"
                    />
                    <H2
                      text={'Daily Prediction'}
                      style={{ fontSize: scale(14) }}
                    />
                  </View>
                  <Circle num={personalDayNumber} style={styles.circleBox} title={"Personal Day Number"}/>
                  <Para style={{marginVertical: moderateScale(5),}} text={shortDesc}/>
                 
                </CommonCard>
                <CommonCard  containerStyle={{ paddingVertical: moderateScale(5),marginTop: moderateScale(10), }}>
                  {predictionPoints?.length > 0 ? (   
                    <>
                        {predictionPoints?.map((point, index) => (
                            <View key={index} style={{flexDirection: 'row',alignItems: 'center',paddingHorizontal: 10,}}>
                                <Icon type="FontAwesome" name="check-circle" size={20} color={Colors.textGreen600} style={{ marginRight: 10 }}/>
                                <Para text={point} style={{width:"95%"}} />
                            </View>
                        ))}
                    </>
                  ):(
                   <HealthCard
                        backgroundColor={Colors.bgGray50}
                        iconType="Ionicons"
                        iconName="information-circle-outline"
                        iconColor={Colors.textYellow500}
                        titleColor={Colors.text}
                        titleFontWeight='500'
                        titleFontSize={ms(12)}
                        title={`Positive predictions will appear here once your profile is complete.`}
                    />  
                  )}
                </CommonCard>
                <CommonCard containerStyle={{paddingVertical: moderateScale(10),marginTop: moderateScale(10), }}>
                  <Para style={{marginVertical: moderateScale(5),}}
                    text={'Numerology, as taught by Dr. JC Chaudhry, is the study of how numbers influence human life. It explains how your date of birth and name carry specific vibrations that shape your personality, opportunities, and life direction. By understanding these numbers, you gain clarity,alignment, and better control over your decisions.'}
                  />
                </CommonCard>
                {/* <CommonCard
                  containerStyle={{ paddingVertical: moderateScale(0),marginTop: moderateScale(0), }}
                >
                  <View style={{ alignItems: 'center' }}>
                    <Image
                      source={sunImage}
                      style={styles.sunImage}
                      resizeMode="contain"
                    />
                    <H2
                      text={'Daily Prediction'}
                      style={{ fontSize: scale(14) }}
                    />
                  </View>
                  <Para
                    style={{
                      fontSize: scale(10),
                      lineHeight: 15,
                      marginVertical: moderateScale(5),
                    }}
                    text={
                      "In today's prediction, we shall consider the date/single number of date for 2nd March prediction"
                    }
                  />
                  <Para
                    style={{
                      fontSize: scale(10),
                      lineHeight: 15,
                      marginVertical: moderateScale(5),
                    }}
                    text={'This number 2 is ruled by Moon'}
                  />
                  <Para
                    style={{
                      fontSize: scale(10),
                      lineHeight: 15,
                      marginVertical: moderateScale(5),
                    }}
                    text={
                      'People born on the 1, 10, 19, 28, 3, 12, 21, 30, 4, 13, 22, 31, 7, 16, 25, 8, 17, 26, 9, 18, 27 will have a good day today. Visiting a place of worship will bring you peace and clarity'
                    }
                  />
                  <Para
                    style={{
                      fontSize: scale(10),
                      lineHeight: 15,
                      marginVertical: moderateScale(5),
                    }}
                    text={
                      'People born on the 2, 11, 20, 29, 5, 14, 23, 6, 15, 24 will have an average day today. Travel plans today may face unexpected obstacles'
                    }
                  />
                </CommonCard>
                <CommonCard
                  containerStyle={{ paddingVertical: moderateScale(5),marginTop: moderateScale(10), }}
                >
                  <Para
                    style={{
                      fontSize: scale(10),
                      lineHeight: 15,
                      marginVertical: moderateScale(5),
                    }}
                    text={
                      'Numerology, as taught by Dr. JC Chaudhry, is the study of how numbers influence human life. It explains how your date of birth and name carry specific vibrations that shape your personality, opportunities, and life direction. By understanding these numbers, you gain clarity,alignment, and better control over your decisions.'
                    }
                  />
                </CommonCard> */}
              </View>

              <View style={{padding: moderateScale(15),borderRadius: moderateScale(0),}}>
                 {/* Appointmnet Section */}
                 <View style={{ flexDirection: 'row', marginTop: ms(0),justifyContent:'space-between' }}>
                    <GradientButton text="Book Appointment" onPress={() => navigation.navigate('BookAppointment')}  icon={{ type: 'FontAwesome', name: 'handshake-o', }}   style={{ marginRight: ms(5),width:'49%' }} />
                    <GradientButton text="Ask Your Question" onPress={() => navigation.navigate('AskYourQuestion')} icon={{ type: 'FontAwesome6', name: 'person-circle-question', }} style={{width:'49%'}}/>                       
                </View>   
                {/* Free Services Section */}
                <View style={styles.insightsContainer}>
                  {/* <H2 text="Numerology Insights" /> */}
                     <View style={styles.headerRow}>
                      <H2 text="Numerology Insights" />
                        <View style={[styles.proBadge,{backgroundColor:Colors.bgGreen50}]}>
                          <Text style={[styles.proText,{color:Colors.textGreen700}]}>Free</Text>
                        </View>
                    </View>
                  <View style={styles.insightsGrid}>
                    <ScreenButton
                      onPress={() => navigation.navigate('Knowabout')}
                      source={user}
                      text={`Know about yourself`}
                    />
                     <ScreenButton
                      onPress={() => navigation.navigate('NameComaptibility')}
                      source={nameCompatibility}
                      text={`Name Compatibility`}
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
                      text={`Aadhaar\nNumber`}
                    />
                    <ScreenButton
                      onPress={() => navigation.navigate('Passport')}
                      source={passport}
                      text={`Passport\nNumber`}
                    />
                    <ScreenButton
                      onPress={() => navigation.navigate('Driving')}
                      source={drivingLicense}
                      text={`Driving\nLicense`}
                    />
                  </View>
                </View>

                {/* Premium Services Section */}
                <View style={styles.insightsContainer}>
                  <>
                    {/* <TouchableOpacity onPress={openModal}> */}
                    {/* <H2 text="Premium Services" /> */}
                    <View style={styles.headerRow}>
                      <H2 text="Premium Services" />
                      {!isSubscribed && (
                        <View style={styles.proBadge}>
                          <Text style={styles.proText}>PRO</Text>
                        </View>
                      )}
                    </View>
                    {/* </TouchableOpacity> */}
                    <View style={styles.insightsGrid}>
                      {displayedServices.map(service => (
                        <ScreenButton
                          key={service.id}
                          onPress={() => handleServiceClick(service)}
                          //onPress={() => navigation.navigate(item.route)}
                          source={service.source}
                          text={service.text}
                        />
                      ))}
                    </View>
                  </>
                </View>

                {/* Numerology reports Section */}

                 <View style={styles.insightsContainer}>
        
                  <H2 text="Numerology Reports" />
                  {isLoading ? (
                      <ActivityIndicator size="small" color={Colors.primary} />
                    ) : (
                      // reports?.slice(0,3).map((report) => (
                      // reports?.map((report) => (
                        // <VastuListCard
                        //   key={report.id}
                        //   title={report.title}
                        //   subtitle={`${currencySymbol}${report.price?.[currency] || "FREE"}`}
                        //   leftText={report.title?.charAt(0)}
                        //   onPress={() => handleReportClick(report)}
                        //   subtitleStyle={{color:Colors.labelColor,fontWeight:'700'}}
                        // />
                        // ))
                        <View style={[styles.insightsGrid,{justifyContent:'flex-start'}]}>
                          {reports?.map((report) => (
                            <ScreenButton
                              key={report.id}
                              //onPress={() => handleServiceClick(report)}
                              onPress={() => handleReportClick(report)}
                              source={business}
                              text={report.title}
                            />
                          ))}
                        </View>
                      
                    )}
                 </View>
                 {/* Numerology reports Section (Optional with view all) */}
                 {/* <View style={styles.insightsContainer}>
                    <H2 text="Numerology Reports" />

                    {isLoading ? (
                      <ActivityIndicator size="small" color={Colors.primary} />
                    ) : (
                      <>
                        {reports?.slice(0, 3).map((report) => (
                          <VastuListCard
                            key={report.id}
                            title={report.title}
                            subtitle={`${currencySymbol}${report.price?.[currency] || "FREE"}`}
                            leftText={report.title?.charAt(0)}
                            onPress={() => handleReportClick(report)}
                            subtitleStyle={{ color: Colors.labelColor, fontWeight: "700" }}
                          />
                        ))}

               
                        {reports.length > 3 && (
                          <TouchableOpacity
                            style={{ alignItems: "center", marginTop: ms(10) }}
                            onPress={() => navigation.navigate("NumerologyReports")}
                          >
                            <Text
                              style={{
                                color: Colors.primary,
                                fontWeight: "600",
                                fontSize: ms(12),
                              }}
                            >
                              View All Reports →
                            </Text>
                          </TouchableOpacity>
                        )}
                      </>
                    )}
                 </View> */}
                 
                {/* Appointmnet Section */}
                 {/* <View style={{ flexDirection: 'row', marginTop: ms(5),justifyContent:'space-between' }}>
                    <GradientButton text="Book Appointment" onPress={() => navigation.navigate('BookAppointment')}  icon={{ type: 'FontAwesome', name: 'handshake-o', }}   style={{ marginRight: ms(10) }} />
                    <GradientButton text="Ask Your Question" onPress={() => navigation.navigate('AskYourQuestion')} icon={{ type: 'FontAwesome6', name: 'person-circle-question', }}/>                       
                </View>  */}

                {/* Course Section */}
                 {/* <View style={styles.insightsContainer}>
                  <H2 text="Numerology Courses" />
                </View> */}

                {/* Course Section */}
                <View style={styles.insightsContainer}>
                  <H2 text="Learn Numerology" />

                  {courseLoading ? (
                    <ActivityIndicator size="small" color={Colors.primary} />
                  ) : (
                    <>
                      {courses?.length === 0 ? (
                        <Para
                          text="No courses available"
                          style={{ textAlign: 'center', marginTop: ms(10) }}
                        />
                      ) : (
                        // courses?.slice(0,3).map((course) => (
                          // <VastuListCard
                          //   key={course._id}
                          //   title={course.title}
                          //   subtitle={`${currencySymbol}${course.price?.[currency] || "FREE"}`}
                          //   leftText={course.title?.charAt(0)}
                          //   onPress={() => handleCourseClick(course)}
                          //   subtitleStyle={{
                          //     color: Colors.labelColor,
                          //     fontWeight: '700',
                          //   }}
                          // />
                          courses?.map((course) => (
                            <CourseCard
                                key={course?.slug || index}
                                image={course?.thumbnailS3Key ? { uri: `${awsURL}/courses/loshugrid/${course.thumbnailS3Key}` } : {BannerImage}}
                                duration={formatDuration(course.courseDuration)}
                                title={course?.title || 'Untitled Course'}
                                subtitle={course?.description || ''}
                                author={course?.author || 'Admin'}
                                updatedAt={course?.updatedAt ? `Updated ${formatDate(course.updatedAt)}` : ''}
                                access={course?.validity ? `${course.validity} days access` : 'Lifetime access'}
                                rating={course?.rating || 0}
                                price={course.isEnrolled ? "Enrolled" : (`${currencySymbol}${course.price?.[currency]}` || 'FREE')}
                                oldPrice={course.isEnrolled ? "" : (course?.originalPrice ? `${currencySymbol}${course.originalPrice?.[currency]}` : null)}
                              onPress={() => handleCourseClick(course)}
                              cardStyle={{elevation:2}}
                              />
                        ))
                      )}
                    </>
                  )}
                </View>
                
                {/* Remedy Kit Section */}
                <View style={styles.insightsContainer}>
                  <H2 text="Your Remedy Kit" />

                  <View style={{ paddingVertical: moderateScale(10) }}>
                    <RemedyKitCard />
                  </View>
                </View>
                <GradientButton
                  width={"100%"}
                    text="Share App With Friends"
                    onPress={handleShareApp}
                    icon={{
                      type: 'Ionicons',
                      name: 'share-social-outline',
                    }}
                    style={{ marginTop: 10 }}
                  />
                 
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
        {/* PREMIUM MODAL */}
        <Modal
          visible={showSubscriptionModal}
          transparent
          animationType="fade"
          onRequestClose={closeModal}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContainer}>
              <TouchableOpacity style={styles.closeBtn} onPress={closeModal}>
                <Icon
                  color="#666"
                  name="close-circle"
                  size={ms(24)}
                  type="Ionicons"
                />
              </TouchableOpacity>

              <View style={styles.lockCircle}>
                <Icon
                  color={Colors.primary}
                  name="lock-closed"
                  size={ms(24)}
                  type="Ionicons"
                />
              </View>

              <Text style={styles.modalTitle}>Premium Feature</Text>

              <Text style={styles.modalDesc}>
                This service is available for premium subscribers only.
                Subscribe now to unlock all numerology services and get
                personalized insights.
              </Text>

              <View style={styles.benefitsBox}>
                <Text style={styles.benefitsTitle}>Premium Benefits:</Text>
                <Text style={styles.benefitItem}>
                  ✓ Access to all numerology services
                </Text>
                <Text style={styles.benefitItem}>✓ Unlimited calculations</Text>
                <Text style={styles.benefitItem}>✓ Personalized insights</Text>
                <Text style={styles.benefitItem}>✓ Priority support</Text>
              </View>

              <View style={styles.modalButtons}>
                <TouchableOpacity style={styles.laterBtn} onPress={closeModal}>
                  <Text style={styles.laterText}>Maybe Later</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.subscribeBtn}
                  onPress={handleSubscribeNow}
                >
                  <Text style={styles.subscribeText}>Subscribe Now</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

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
    marginTop:15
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
    marginBottom: 20,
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
    height:'44%'
  },
  logo: {
    width: scale(120),
    height: verticalScale(70),
  },
  sunImage: {
    width: scale(30),
    height: verticalScale(30),
  },
  greeting: {
    fontSize: scale(18),
    fontWeight: '700',
    color: 'white',
    marginTop: verticalScale(68),
    textAlign:'center'
  },

  quote: {
    fontSize: scale(12),
    textAlign: 'center',
    color: 'white',
    marginTop: verticalScale(5),
    //paddingHorizontal: scale(20),
    fontWeight: '500',
  },

  quoteCard: {
    borderWidth: 0.7,
    borderColor: '#ffffff',
    borderStyle: 'dashed',
    borderTopRightRadius: 15,
    borderBottomLeftRadius: 15,
    paddingVertical: 5,
    paddingHorizontal: 20,
    marginTop: 15,
    backgroundColor: 'transparant',
    justifyContent: 'center',
    alignItems: 'center',
    width: '80%',
  },

  quoteText: {
    color: Colors.white,
    fontSize: scale(12),
    textAlign: 'center',
    fontWeight: '700',
  },

  author: {
    marginTop: 5,
    textAlign: 'center',
    color: '#fff',
    fontSize: scale(8),
    fontWeight: '600',
  },

  //Premium
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContainer: {
    width: '100%',
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
  },
  closeBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    zIndex: 10,
  },
  lockCircle: {
    height: 70,
    width: 70,
    borderRadius: 35,
    backgroundColor: '#EDE9FE',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 10,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
  },
  modalDesc: {
    textAlign: 'center',
    color: Colors.text,
    marginBottom: 15,
    fontWeight: '500',
  },
  benefitsBox: {
    backgroundColor: '#F5F5F5',
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
  },
  benefitsTitle: {
    fontWeight: '700',
    marginBottom: 5,
  },
  benefitItem: {
    fontSize: 14,
    color: Colors.text,
    marginVertical: 1,
    fontWeight: '500',
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  laterBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  laterText: {
    color: '#444',
    fontWeight: '600',
  },
  subscribeBtn: {
    flex: 1,
    backgroundColor: Colors.primary,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  subscribeText: {
    color: 'white',
    fontWeight: '700',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  proBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 50,
    backgroundColor: Colors.textPurple900,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
    elevation: 4,
  },

  proText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
  },
});
