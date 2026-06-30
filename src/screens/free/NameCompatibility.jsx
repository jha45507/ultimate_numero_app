import { StyleSheet, Text, View,Modal,TouchableOpacity} from 'react-native'
import React, { useState } from 'react'
import Wrapper from '../Wrapper'
import { selectUser } from '../../store/userSlice';
import { useSelector } from 'react-redux';
import { selectNumeroInsights } from '../../store/numeroInsightsSlice';
import Icon from '../../common/icons';
import { moderateScale, ms, scale } from 'react-native-size-matters';
import { Colors } from '../../common/color';
import { Button, Circle, Number } from '../../common/input';
import { H2, Para, ParaHighlight } from '../../common/TestTag';
import UsingChaldeanSystemDisclaimer, { Warning } from '../../common/UsingChaldeanSystemDisclaimer';
import { fs } from '../../common/fontSize';
import { formatDate } from '../../utils/dateCalculationFunction';
import CommonCard from '../../common/commonCard';
import CommonBox from '../../common/commonBox';
import InfoIconCard from '../../common/infoIconCard';

const NameCompatibility = ({navigation}) => {
    const insights = useSelector(selectNumeroInsights);
    const user = useSelector(selectUser);

    const activeSubscription = user?.activeSubscription;
    // console.log("check-userData",user);
    console.log('chekkkk',activeSubscription);

    const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);    
    const isSubscribed = activeSubscription;
    const closeModal = () => {
        setShowSubscriptionModal(false);
    };
    const handleSubscribeNow = () => {
        closeModal();
        navigation.navigate('PricingPage');
    };

    const handleNameCorrection = () => {
        if (isSubscribed) {
            navigation.navigate('NameCorrectionInput');
        } else {
            setShowSubscriptionModal(true);
        }
    };

    // Extract user details
    const psychicNumber = insights?.psychicNumber || 0;
    const destinyNumber = insights?.destinyNumber || 0;
    const nameNumberChaldean = user?.userDetails?.nameNumber || 0;
    const nameInterpretation = insights?.nameInterpretation || {};
    const soulUrge = insights?.soulUrge || {};
    const personality = insights?.personality || {};
    const nameNumberPythagorean = user?.userDetails?.pythagoreanNumber || 0; // Hardcoded example, replace with actual data when available

    // Example data for demonstration - replace with actual data in production
    const fullName = user?.fullName || "John Doe"; // Placeholder
    const dateOfBirth = user?.userDetails?.dob || "1st Jan 1900";

    // Vital numbers object for NumberInCircle component
    const vitalNumbers = {
        psychicNumber: psychicNumber,
        destinyNumber: destinyNumber,
        nameNumberChaldean: nameNumberChaldean,
        nameNumberPythagorean: nameNumberPythagorean,
    };

    return (
        <Wrapper>
             <CommonCard containerStyle={{marginTop: moderateScale(0),}}>
                 <View style={[styles.circleRow,{ marginTop: moderateScale(0),}]}>
                    <InfoIconCard iconType="FontAwesome5" iconName="user-alt" title="Full Name" subtitle={fullName}/>
                    <InfoIconCard iconType="Ionicons" iconName="calendar" title="Date of Birth" subtitle={formatDate(dateOfBirth)}/>
                </View>
                {/* CIRCLE BOXES */}
                <View style={styles.circleRow}>
                    <Circle num={vitalNumbers.nameNumberChaldean} title="Name Number (Chaldean)" />
                    <Circle num={vitalNumbers.psychicNumber} title="Psychic Number" />
                    <Circle num={vitalNumbers.destinyNumber} title="Destiny Number" />
                </View>
            </CommonCard>

            {/* Introduction Section */}
            <CommonBox heading="What is Name Number?" >
                <Para style={{marginVertical: moderateScale(0),}} text={`A Name Number is calculated by converting the letters of your full name into numbers using a numerology system . It reveals your outward personality, influence, career path, and how others perceive your energy.`}/>
                <ParaHighlight highlight1={`In Chaldean Numerology`} textAfter={` (used in this app), names are evaluated based on ancient vibrational values.`}/>
                <ParaHighlight  style={{marginVertical: moderateScale(0),}} highlight1={`In Pythagorean Numerology`} textAfter={`, names are analyzed using modern Western values. While we show both, all recommendations in this app are based on the Chaldean system.`}/>
            </CommonBox>

            {/* Name Interpretation */}
            <CommonBox heading="Name Interpretation" >
                {nameInterpretation?.content?.split("$").map((text, index) => (
                  <ParaHighlight key={index}  style={{marginVertical: moderateScale(5),}} highlight1={index === 0 && fullName.split(' ')[0] + ", "} textAfter={text}/>
                ))}
            </CommonBox>

            {/* Additional Key Numbers */}
             <CommonBox heading="Additional Key Numbers in Your Name" >
                <ParaHighlight highlight1={`1.Soul Urge Number (Heart's Desire Number): ${soulUrge?.soulUrgeNumber}\n`} textAfter={soulUrge?.interpretation || "No description available."}/>
                <ParaHighlight highlight1={`2.Personality Number: ${personality?.personalityNumber}\n`} textAfter={personality?.interpretation || "No description available."}/>
            </CommonBox>
            <Warning title={`Important Notice:\n`} text={
                <ParaHighlight
                style={{color:"'#795548'"}}
                textBefore="Our application uses the "
                highlight1="Chaldean numerology system"
                textAfter=" for all name-based calculations. Results and interpretations are based on this system, which may differ from other numerology methods."
                />
                }
            />
            <CommonBox backgroundColor='#faf5ff' borderColor="#c084fc">
                <Para style={{textAlign:"center",fontSize: scale(13),marginVertical: moderateScale(0),}} text={`Is your name numerologically incompatible?`}/>
                <Para style={{textAlign:"center",marginVertical: moderateScale(10),}}  text={`Our experts can suggest corrections to align your name with your psychic & destiny numbers for better harmony.`}/>
                <Button containerStyle={{marginTop: ms(10),}} text="Make Your Name Compatible"  onPress={handleNameCorrection}/>
            </CommonBox>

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
                        <Text style={styles.modalDesc}>This service is available for premium subscribers only. Subscribe now to unlock all numerology services and get personalized insights.</Text>
                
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
        </Wrapper>
    )
}

export default NameCompatibility
const styles = StyleSheet.create({
  circleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: moderateScale(20),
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
});