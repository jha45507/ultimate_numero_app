import { Image, KeyboardAvoidingView, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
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
    karmic,
    luckyColor,
    nameCompatibility,
    aadhar,
    passport,
    drivingLicense,
    luckyName,
    business,
    finance,
    vastuImg,
    financeImg,
} from '../common/images';
import { H2 } from '../common/TestTag';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native-gesture-handler';
import { fs } from '../common/fontSize';
import { Colors } from '../common/color';
import { useDispatch, useSelector } from 'react-redux';
import { selectUser } from '../store/userSlice';
import Icon from '../common/icons';
import dayjs from 'dayjs';

const Services = ({ navigation }) => {
    const userData = useSelector(selectUser);
    const activeSubscription = userData?.activeSubscription;
    console.log("check-userData",userData);
    console.log('chekkkk',activeSubscription);
    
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

    const handleServiceClick = (service) => {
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
                     
                        <View style={{padding: moderateScale(15),borderRadius: moderateScale(15),}}>
                            {Platform.OS === 'ios' && (
                                <>
                                   {/* <View style={{marginBottom:20}}>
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
                                    </View> */}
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
                                              <ScreenButton
                                                onPress={() => navigation.navigate('Karmic')}
                                                source={karmic}
                                                text={`Karmic Debt`}
                                              />
                                            </View>
                                          </View>
                                          </>
                                          )}
                                        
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

                                {/* <View style={styles.insightsGrid}>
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
                                </View> */}
                                </>
                            </View>
                        </View>
                    </ScrollView>
                </KeyboardAvoidingView>

                 {/* PREMIUM MODAL */}
                <Modal visible={showSubscriptionModal} transparent animationType="fade" onRequestClose={closeModal}>
                    <View style={styles.modalOverlay}>
                        <View style={styles.modalContainer}>
                            <TouchableOpacity style={styles.closeBtn} onPress={closeModal}>
                                 <Icon color="#666" name="close-circle" size={ms(24)} type="Ionicons"/>
                            </TouchableOpacity>

                            <View style={styles.lockCircle}>
                                <Icon color={Colors.primary} name="lock-closed" size={ms(24)} type="Ionicons"/>
                            </View>

                            <Text style={styles.modalTitle}>Premium Feature</Text>

                            <Text style={styles.modalDesc}>
                                This service is available for premium subscribers only. Subscribe now to unlock all numerology services and get personalized insights.
                            </Text>

                            <View style={styles.benefitsBox}>
                                <Text style={styles.benefitsTitle}>Premium Benefits:</Text>
                                <Text style={styles.benefitItem}>✓ Access to all numerology services</Text>
                                <Text style={styles.benefitItem}>✓ Unlimited calculations</Text>
                                <Text style={styles.benefitItem}>✓ Personalized insights</Text>
                                <Text style={styles.benefitItem}>✓ Priority support</Text>
                            </View>

                            <View style={styles.modalButtons}>
                                <TouchableOpacity style={styles.laterBtn} onPress={closeModal} activeOpacity={0.8}>
                                    <Text style={styles.laterText}>Maybe Later</Text>
                                </TouchableOpacity>

                                <TouchableOpacity style={styles.subscribeBtn} onPress={handleSubscribeNow} activeOpacity={0.8}>
                                    <Text style={styles.subscribeText}>Subscribe Now</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </Modal>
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
        marginBottom:20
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
        color:Colors.text,
        marginBottom: 15,
        fontWeight:'500'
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
        fontWeight:'500'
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
    color:Colors.white,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    },

})