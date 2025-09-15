import React, { useEffect } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Platform,
  ScrollView,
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
} from '../common/images';
import CircularProgress from 'react-native-circular-progress-indicator';
import { useDispatch, useSelector } from 'react-redux';
import { ScreenButton, Number } from '../common/input';
import { H2 } from '../common/TestTag';
import { selectUser } from '../store/userSlice';
import {
  calculateCompletionPercentage,
  updateProfileCompletionPercentage,
} from '../store/profileSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { API } from '@env';
import { fs } from '../common/fontSize';
import { setNumeroInsights } from '../store/numeroInsightsSlice';
import { setNumeroData } from '../store/numeroDataSlice';

const HomeScreen = ({ navigation }) => {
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

      dispatch(setNumeroInsights(response?.data?.data));
      dispatch(setNumeroData(numeroData?.data?.data));
    } catch (error) {
      console.log(error)
    }
  };

  const userData = useSelector(selectUser);
  const percentage = calculateCompletionPercentage(userData);

  const dob = userData?.userDetails.dob.split('-').reverse().join('-');

  const { profileCompletionPercentage } = useSelector(state => state.profile);

  useEffect(() => {
    dispatch(updateProfileCompletionPercentage(percentage));
  }, [percentage]);

  const authenticate = async () => {
    let token = await AsyncStorage.getItem('token');
    const ckeck = await axios.post(API + 'user/auth', { token });
    if (ckeck.data.success) {
      dispatch(setUser(ckeck.data.user));
    }
  };

  useEffect(() => {
    authenticate();
  }, []);

  useEffect(() => {
    getUserData();
  }, []);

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
          <ScrollView contentContainerStyle={styles.scrollContainer}>
            <Image
              source={bg1}
              resizeMode="cover"
              style={{
                width: '80%',
                height: ms(180),
                marginLeft: 'auto',
                marginTop: -ms(40)
              }}
            />

            <View style={[styles.innerView, { marginTop: verticalScale(-40) }]}>
              {/* <View style={[styles.innerView]}> */}
              <Text style={styles.helloText}>Hello,</Text>
              <Text style={styles.nameText}>{userData?.fullName}</Text>
              {/* <Text style={styles.subText}>
                Your Personal Ultimate Numerology App
              </Text> */}
            </View>

            {!profileCompletionPercentage === 100 && (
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
            )}

            <View style={{ padding: moderateScale(15) }}>
              <View style={styles.numberContainer1}>
                <Text
                  style={{
                    fontSize: fs.sm,
                    fontWeight: '600',
                    color: Colors.primary,
                  }}
                >
                  Your Date of Birth: {dob}
                </Text>
                <View style={styles.numberContainer}>
                  <Number
                    num={userData?.userDetails.psychicNumber}
                    text={`Psychic \n Number`}
                  />
                  <Number
                    num={userData?.userDetails.destinyNumber}
                    text={`Destiny \n Number`}
                  />
                  <Number
                    num={userData?.userDetails.nameNumber}
                    text={`Name \n Number`}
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
                {/* <Text style={styles.insightsTitle}>Numerology Insights</Text> */}
                <View style={styles.insightsGrid}>
                  <ScreenButton
                    onPress={() => navigation.navigate('Knowabout')}
                    source={user}
                    text={`About yourself`}
                  />
                  <ScreenButton
                    onPress={() => navigation.navigate('LuckyNumber')}
                    source={numbers}
                    text={`lucky number`}
                  />
                  <ScreenButton
                    onPress={() => navigation.navigate('LuckyColor')}
                    source={dates}
                    text={`lucky color`}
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
                    source={yearly}
                    text={`Karmic Debt`}
                  />
                  <ScreenButton
                    onPress={() => navigation.navigate('Adhar')}
                    source={yearly}
                    text={`Adhar Card`}
                  />
                  <ScreenButton
                    onPress={() => navigation.navigate('Passport')}
                    source={yearly}
                    text={`Passport Number`}
                  />
                </View>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    // backgroundColor: 'white',
    backgroundColor: 'ghostwhite',
    // backgroundColor: Colors.background,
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
    justifyContent: 'flex-start',
    // justifyContent: 'space-between',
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
});
