import { Image, KeyboardAvoidingView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { moderateScale, ms, verticalScale } from 'react-native-size-matters'
import { Number, ScreenButton } from '../common/input'
import {
    bg1,
    user,
    numbers,
    dates,
    losu1,
    prediction,
    month,
    yearly,
    health,
    relationship,
    career,
    mobile,
    child,
    house,
    car,
    merriage,
    start,
} from '../common/images';
import { H2 } from '../common/TestTag';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native-gesture-handler';
import { fs } from '../common/fontSize';
import { Colors } from '../common/color';
import { useDispatch, useSelector } from 'react-redux';
import { selectUser } from '../store/userSlice';
import dayjs from 'dayjs';

const Services = ({ navigation }) => {
    const userData = useSelector(selectUser);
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
                        {/* <View style={{ padding: moderateScale(15) }}>
                            <View style={styles.numberContainer1}>
                                <Text
                                    style={{
                                        fontSize: fs.sm,
                                        fontWeight: 600,
                                        color: Colors.primary,
                                    }}
                                >
                                    Your Date of Birth: {dayjs(userData?.userDetails.dob).format("DD-MM-YYYY")}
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
                        </View> */}

                        <View
                            style={{
                                padding: moderateScale(15),
                                borderRadius: moderateScale(15),
                            }}
                        >
                            <View style={styles.insightsContainer}>
                                <H2 text="Premium Services" />
                                <View style={styles.insightsGrid}>
                                    <ScreenButton
                                        onPress={() => navigation.navigate('ChildNumerology')}
                                        source={child}
                                        text={`Child Numerology`}
                                    />
                                    <ScreenButton
                                        onPress={() => navigation.navigate('LuckyNameInput')}
                                        source={relationship}
                                        text={`Lucky name`}
                                    />
                                    {/* <ScreenButton
                                        onPress={() => navigation.navigate('NameCorrection')}
                                        source={dates}
                                        text={`Name Correction`}
                                    />
                                    <ScreenButton
                                        onPress={() => navigation.navigate('CareerGyidance')}
                                        source={losu1}
                                        text={`Career Guidance`}
                                    /> */}
                                     <ScreenButton
                                        onPress={() => navigation.navigate('NameCorrectionInput')}
                                        source={dates}
                                        text={`Name Correction`}
                                    />
                                    <ScreenButton
                                        onPress={() => navigation.navigate('CareerGuidanceInput')}
                                        source={career}
                                        text={`Career Guidance`}
                                    />
                                    <ScreenButton
                                        onPress={() => navigation.navigate('MobileNumerology')}
                                        source={mobile}
                                        text={`Mobile Numerology`}
                                    />
                                    <ScreenButton
                                        onPress={() => navigation.navigate('HouseNumerology')}
                                        source={house}
                                        text={`House Numerology`}
                                    />
                                    <ScreenButton
                                        onPress={() => navigation.navigate('VehicleNumerology')}
                                        source={car}
                                        text={`Vehicle Numerology`}
                                    />
                                    <ScreenButton
                                        onPress={() => navigation.navigate('MarriageNumerology')}
                                        source={merriage}
                                        text={`Marriage Numerology`}
                                    />
                                    <ScreenButton
                                        onPress={() => navigation.navigate('BusinessNemerology')}
                                        source={start}
                                        text={`Business Numerology`}
                                    />
                                    <ScreenButton
                                        onPress={() => navigation.navigate('FinancialNumerology')}
                                        source={yearly}
                                        text={`Financial Numerology`}
                                    />
                                    <ScreenButton
                                        onPress={() => navigation.navigate('HealthNumerologyInput')}
                                        source={health}
                                        text={`Health Numerology`}
                                    />
                                    <ScreenButton
                                        onPress={() => navigation.navigate('Vastu')}
                                        source={prediction}
                                        text={`Vastu`}
                                    />
                                </View>
                            </View>
                        </View>
                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </SafeAreaProvider>
    )
}

export default Services

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: 'ghostwhite',
    },
    scrollContainer: {
        flexGrow: 1,
        paddingBottom: ms(10),
    },
    insightsContainer: {
        padding: moderateScale(15),
        elevation: 5,
        backgroundColor: 'white',
        // backgroundColor: 'ghostwhite',
        borderRadius: moderateScale(10),
    },
    insightsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        // justifyContent: 'flex-start',
        justifyContent: 'space-between',
        marginTop: verticalScale(10),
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
})