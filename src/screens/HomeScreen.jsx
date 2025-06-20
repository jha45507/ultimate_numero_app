import React, { useEffect } from 'react';
import { Image, KeyboardAvoidingView, StyleSheet, Text, TouchableOpacity, View, Platform, ScrollView } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../common/color';
import { moderateScale, scale, verticalScale } from 'react-native-size-matters';
import { bg1, user } from '../common/images';
import CircularProgress from 'react-native-circular-progress-indicator';
import api, { authApi } from '../utils/api';
import { useDispatch, useSelector } from 'react-redux';
import { selectNumeroData, setNumeroData } from '../store/numeroDataSlice';
import { selectNumeroInsights, setNumeroInsights } from '../store/numeroInsightsSlice';
import LinearGradient from 'react-native-linear-gradient';

const HomeScreen = ({ navigation }) => {
    const dispatch = useDispatch();

    const getUserData = async () => {
        const [response, numeroData] = await Promise.all([
            authApi(`/numero-insights/query`),
            api('/numero-data')
        ]);
        dispatch(setNumeroInsights(response?.data?.data));
        dispatch(setNumeroData(numeroData?.data?.data));
    };

    const userData = useSelector(selectNumeroInsights);
    const infoData = useSelector(selectNumeroData);

    useEffect(() => {
        getUserData();
    }, []);

    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right', 'bottom']}>
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    keyboardVerticalOffset={verticalScale(-20)}
                    style={{ flex: 1 }}
                >
                    <ScrollView contentContainerStyle={styles.scrollContainer}>
                        <Image
                            source={bg1}
                            resizeMode="contain"
                            style={{ width: '100%', height: verticalScale(175), marginTop: verticalScale(-50) }}
                        />

                        <View style={[styles.innerView, { marginTop: verticalScale(-25) }]}>
                            <Text style={styles.helloText}>Hello,</Text>
                            <Text style={styles.nameText}>Rahul Jha</Text>
                            <Text style={styles.subText}>Your Personal Ultimate Numerology App</Text>
                        </View>

                        <TouchableOpacity
                            onPress={() => navigation.navigate('ProfileScreen')}
                            style={{ padding: moderateScale(15) }}
                        >
                            <View style={styles.profileContainer}>
                                <Text style={styles.profileText}>Your Profile is completed</Text>
                                <CircularProgress
                                    value={100}
                                    activeStrokeColor={Colors.primary}
                                    activeStrokeSecondaryColor={Colors.secondary}
                                    activeStrokeWidth={moderateScale(10)}
                                    inActiveStrokeWidth={moderateScale(10)}
                                    inActiveStrokeOpacity={0.2}
                                    radius={moderateScale(30)}
                                />
                            </View>
                        </TouchableOpacity>

                        <View style={{ padding: moderateScale(15) }}>
                            <View style={styles.numberContainer}>
                                <Number num="1" text={`Psychic \n Number`} />
                                <Number num="2" text={`Destiny \n Number`} />
                                <Number num="3" text={`Name \n Number`} />
                            </View>
                        </View>

                        <View style={{ padding: moderateScale(15), borderRadius: moderateScale(15) }}>
                            <View style={styles.insightsContainer}>
                                <Text style={styles.insightsTitle}>Numerology Insights</Text>
                                <View style={styles.insightsGrid}>
                                    <ScreenButton source={user} text={`About yourself`} />
                                    <ScreenButton source={user} text={`lucky number`} />
                                    <ScreenButton source={user} text={`lucky color`} />
                                    <ScreenButton source={user} text={`Lo Shu grid`} />
                                    <ScreenButton source={user} text={`Name Compatibility`} />
                                    <ScreenButton source={user} text={`Today's prediction`} />
                                    <ScreenButton source={user} text={`This month prediction`} />
                                    <ScreenButton source={user} text={`This year prediction`} />
                                </View>
                            </View>
                        </View>
                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </SafeAreaProvider>
    );
};

const ScreenButton = ({ source, text }) => {
    return (
        <View style={{ alignItems: 'center', width: '25%', marginVertical: verticalScale(10), }}>
            <Image source={source} style={{ width: scale(43), height: verticalScale(41) }} />
            <Text style={{ textAlign: 'center', fontSize: scale(11), marginTop: verticalScale(5), color: Colors.primary, fontWeight: 500 }}>{text}</Text>
        </View>
    );
};

const Number = ({ num, text }) => {
    return (
        <LinearGradient
            colors={[Colors.primary, Colors.secondary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{ padding: moderateScale(3), borderRadius: moderateScale(5), marginBottom: moderateScale(10), width: '30%' }}
        >
            <View style={{ backgroundColor: 'white', padding: moderateScale(5), borderRadius: moderateScale(5) }}>
                <Text style={styles.numberText}>{num}</Text>
                <Text style={styles.numberLabel}>{text}</Text>
            </View>
        </LinearGradient>
    );
};

export default HomeScreen;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    scrollContainer: {
        flexGrow: 1,
        paddingBottom: verticalScale(30),
    },
    innerView: {
        paddingHorizontal: 20,
    },
    helloText: {
        fontSize: scale(24),
        fontWeight: '900',
        color: Colors.heading,
    },
    nameText: {
        fontSize: scale(24),
        fontWeight: '900',
        color: Colors.primary,
    },
    subText: {
        fontSize: scale(16),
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
    numberContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: 'white',
        padding: moderateScale(15),
        elevation: 2,
        borderRadius: moderateScale(5),
        flexWrap: 'wrap',
    },
    insightsContainer: {
        padding: moderateScale(15),
        elevation: 2,
        backgroundColor: 'white',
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