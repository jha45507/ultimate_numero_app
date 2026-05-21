import axios from 'axios';
import { API,BOOKAPI } from '@env';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ms, s,moderateScale, scale } from 'react-native-size-matters';
import { fs } from '../../common/fontSize';
import React, { useState,useCallback,useEffect } from 'react';
import { View, Text, StyleSheet,BackHandler, ActivityIndicator,Alert } from 'react-native';
import Wrapper from '../Wrapper';
import { Colors } from '../../common/color';
import { H2, Para } from '../../common/TestTag';
import CommonBox from '../../common/commonBox';
import Icon from '../../common/icons';
import GradientButton from '../../common/gradientBtn';
import { Warning } from '../../common/UsingChaldeanSystemDisclaimer';
import { useFocusEffect } from '@react-navigation/native';
import CommonButton from '../../common/commonBtn';
import { userToken } from '../../utils/userToken';

const ConsultationPaymentStatus = ({ route,navigation }) => {
    const { id, category } = route?.params || {};
    // const navigation = useNavigation();

    const [paymentData, setPaymentData] = useState(null);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useFocusEffect(
          useCallback(() => {
            const onBackPress = () => {
              goToHome();
              return true;
            };
            BackHandler.addEventListener('hardwareBackPress', onBackPress);
            }, [])
        );
    
      const goToHome = () => {
        navigation.reset({
          index: 0,
          routes: [
            {
              name: 'Drawer',
              state: {
                routes: [
                  {
                    name: 'Bottom',
                    state: {
                      routes: [{ name: 'HomeScreen' }],
                    },
                  },
                ],
              },
            },
          ],
        });
      };

    // const getAuthHeaders = async () => {
    //     try {
    //         const token = await AsyncStorage.getItem('token');
    //         if (!token) {
    //             Alert.alert('Authentication Error', 'Please log in again.');
    //             navigation.navigate('Login');
    //             return null;
    //         }
    //         return {
    //             'Content-Type': 'application/json',
    //             Authorization: `Bearer ${token}`,
    //             Accept: '*/*',
    //         };
    //     } catch (error) {
    //         console.log('Token fetch error:', error);
    //         return null;
    //     }
    // };

    const fetchPaymentAndConfirm = async () => {
        try {
            const token = await AsyncStorage.getItem('token');
            // const storedNumber = await AsyncStorage.getItem('number');
            const storedNumber = user?.phone || '';
            if (!id || !category || !token) return;

            if (storedNumber) {
                const userRes = await axios.get(`${BOOKAPI}websiteuser/${storedNumber}`);
                if (userRes?.data?.success) {
                    setUser(userRes.data);
                }
            }

            let endpoint = '';
            let confirmationPath = '';

            switch (category) {
                case 'ask-your-question':
                    endpoint = `pay/ask-question/orders/${id}`;
                    confirmationPath = '/question';
                    break;
                case 'Report':
                case 'Report Payment':
                    endpoint = `report/${id}`;
                    confirmationPath = '/report';
                    break;
                case 'appointment':
                    endpoint = `userAppointment/appointment/orders/${id}`;
                    confirmationPath = '/appointment';
                    break;
                default:
                    console.log('Invalid category:', category);
                    return;
            }

            const fullUrl = `${BOOKAPI}${endpoint}`;
            const res = await axios.get(fullUrl);
            if (res?.data?.success) {
                const data = res.data.data;
                setPaymentData(data);
                console.log("check-paymentData",data);

                // const headers = await getAuthHeaders();
                const headers = await userToken();
                await axios.post(
                    `${BOOKAPI}app/payment/confirmation${confirmationPath}`,
                    { id: data?.order_id },
                    { headers }
                );
            }
        } catch (error) {
            console.log('Network or API error:', error);
            Alert.alert('Error', 'Something went wrong while confirming payment.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPaymentAndConfirm();
    }, [id, category]);

    const email = paymentData?.userData?.userAccount?.email_id || 'your registered email';

     if (loading) {
      return (
        <Wrapper backgroundColor="white">
          <CommonBox heading="Payment Confirmation" >
            <ActivityIndicator size="large" color={Colors.primary} />
            <Para text={'Processing your payment...'} />
          </CommonBox>
        </Wrapper>
      );
    }
    const isPaymentCompleted = 'true';

    return (
        // <Wrap heading="Payment Confirmation">
        //     <View style={styles.container}>
        //         <Text style={styles.heading}>Dear Sir,</Text>
        //         <Text style={styles.text}>
        //             Your booking is successful and a confirmation email has been sent to 
        //             {/* {email} */}
        //         </Text>
        //         <Text style={styles.subheading}>Your Booking Details are:</Text>
        //         {/* <Text style={styles.text}>Order ID: {paymentData?.order_id || '-'}</Text>
        //         <Text style={styles.text}>
        //             Amount: {paymentData?.amount || '-'} {paymentData?.currency || ''}
        //         </Text> */}
        //         <Text style={styles.text}>Thanks</Text>
        //         <Text style={styles.text}>Team JC Nummero</Text>
        //     </View>
        // </Wrap>
         <Wrapper>

        {/* Payment Status Card */}
        <CommonBox titleStyle={{textAlign:'center'}} containerStyle={{alignItems:'center', marginTop: ms(0),}}  >
            <Icon
            type={"Ionicons"}
            name={isPaymentCompleted ? "checkmark-circle" :"close-circle"}
            size={50}
            color={isPaymentCompleted ? Colors.textGreen700 : Colors.textRed700}
            />
            <H2 text={isPaymentCompleted ? "Payment Successful!" : "Payment Failed"} style={{color:isPaymentCompleted ? Colors.textGreen700 : Colors.textRed700 }}/>
            <Para style={{textAlign:'center',fontSize:scale(11)}} text={isPaymentCompleted ? `Your booking is successful and a confirmation email has been sent to ${email}` : "We couldn't process your payment. Please try again or contact our support team."}/>
        </CommonBox>
        
        {/* Payment Details */}
         <CommonBox heading={"Payment Details"}>
            {/* Plan Name */}
            <View style={styles.row}>
                <Text style={styles.label}>Order ID:</Text>
                <Text style={styles.value}>{paymentData?.order_id || '-'}</Text>
            </View>

            {/* Duration */}
            <View style={styles.row}>
                <Text style={styles.label}>Amount:</Text>
                <Text style={styles.value}>{paymentData?.amount || '-'} {paymentData?.currency || ''}</Text>
            </View>

        </CommonBox>

        {/* Action Buttons */}
        <CommonBox>
            {isPaymentCompleted ? (
                <>
                  <GradientButton style={{width:'100%'}} text={"Browse more Consultation"} onPress={() => navigation.navigate("BookAppointment")}/>
                   <GradientButton style={{width:'100%'}} text={"Go to My Bookings"} onPress={() => navigation.navigate("MyBookingScreen")}/> 
                  <CommonButton style={{marginTop: moderateScale(0),marginBottom: 0,}}  title={"Go to Home"} onPress={() => navigation.navigate('Drawer', { screen: 'Tabs', params: { screen: 'HomeScreen' } })}/>
                </>
            ):(
                <>
                {/* <GradientButton style={{width:'100%'}} text={"🔄 Retry Payment"} onPress={() => navigation.navigate('Drawer', { screen: 'Tabs', params: { screen: 'NumerologyReports' } })}/> */}
                <GradientButton style={{width:'100%'}} text={"Contact Support"} onPress={()=> navigation.navigate("ContactUs")}/>
                <GradientButton style={{width:'100%'}} text={"Back to Consultation"} onPress={() => navigation.navigate("BookAppointment")}/>
                {/* <GradientButton style={{width:'100%'}} text={"Back to Reports"} onPress={() => navigation.navigate('Drawer', { screen: 'Tabs', params: { screen: 'NumerologyReports' } })}/> */}
                </>
            )}
                
        </CommonBox>

         {/* Help Section */}
            <Warning
                title='Need Help?'
                text={`\nIf you're experiencing any issues with your payment or report download, please contact our support team. We're here to help you 24/7.`}
                borderColor={Colors.borderBlue300}
                backgroundColor={Colors.bgBlue50}
                titleColor={Colors.textBlue800}
                textColor={Colors.textBlue600}
                iconColor={Colors.textBlue600}
            />
    </Wrapper>
    );
};

export default ConsultationPaymentStatus;
const styles = StyleSheet.create({
 container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 80,
    backgroundColor: '#fff',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f1f1',
  },
  label: {
    fontSize: 13,
    fontWeight: '500',
    color: '#6b7280', // gray-600
  },
  value: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.text,
  },
  expiry: {
    color: '#f97316', // orange-600
  },
  spinner: {
    marginBottom: 24,
  },
  heading: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
    color: '#111827',
  },
  subText: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 24,
    elevation: 4,
  },
  content: {
    alignItems: 'center',
  },
  iconWrapper: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FEE2E2',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#DC2626',
    marginBottom: 12,
  },
  message: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 24,
  },
  button: {
    backgroundColor: '#6366F1', // primary color
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
});