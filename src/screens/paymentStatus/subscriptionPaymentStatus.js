import React, { useState,useCallback } from 'react';
import { View, Text, StyleSheet,BackHandler, ActivityIndicator } from 'react-native';
import Wrapper from '../Wrapper';
import { Colors } from '../../common/color';
import { H2, Para } from '../../common/TestTag';
import CommonBox from '../../common/commonBox';
import { ms } from 'react-native-size-matters';
import Icon from '../../common/icons';
import GradientButton from '../../common/gradientBtn';
import { Warning } from '../../common/UsingChaldeanSystemDisclaimer';
import { useFocusEffect } from '@react-navigation/native';
import { getCurrencySymbol } from '../../functions/Payment';

const SubscriptionStatus = ({ route, navigation }) => {
  const paymentData = route?.params?.data || {};
  console.log("check-param-data",route?.params?.data);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  console.log("check-plan",paymentData?.plan);

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        goToHome();
        return true;
      };
      BackHandler.addEventListener('hardwareBackPress', onBackPress);
      }, [])
  );



  const formatDuration = (durationDays) => {
    if (!durationDays) return 'N/A';
    if (durationDays === 30) return "1 Month";
    if (durationDays === 90) return "3 Months";
    if (durationDays === 365) return "1 Year";
    return `${durationDays} Days`;
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const capitalize = (text) => {
  if (!text) return '';
  return text.charAt(0).toUpperCase() + text.slice(1);
  };

  const handleAccessDashboard = () => {
  navigation.navigate('Drawer', {
    //screen: 'Bottom',
    screen: 'Tabs',
    params: {
      screen: 'HomeScreen',
    },
  });
};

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

// if (loading) {
//   return (
//     <View style={styles.container}>
//       <ActivityIndicator size="large" color={Colors.primary} style={styles.spinner} />

//       <Text style={styles.heading}>Checking Payment Status...</Text>

//       <Text style={styles.subText}>
//         Please wait while we verify your subscription payment
//       </Text>
//     </View>
//   );
// }

// if (error) {
//   return (
//     <View style={styles.container}>
//       <View style={styles.card}>
//         <View style={styles.content}>

//           <View style={styles.iconWrapper}>
//             <Icon
//             type={"Ionicons"}
//             name={"close-circle"}
//             size={50}
//             color={Colors.textRed700}
//             />
//           </View>

//           <Text style={styles.title}>Error</Text>

//           <Text style={styles.message}>{error}</Text>

//           <TouchableOpacity
//             onPress={() => navigation.navigate("PricingPage")}
//             style={styles.button}
//           >
//             <Text style={styles.buttonText}>Back to Pricing</Text>
//           </TouchableOpacity>

//         </View>
//       </View>
//     </View>
//   );
// }

  const isPaymentCompleted = paymentData?.paymentStatus === 'completed';

  return (
    <Wrapper>

        {/* Payment Status Card */}
        <CommonBox titleStyle={{textAlign:'center'}} containerStyle={{alignItems:'center', marginTop: ms(0),}}  >
            <Icon
            type={"Ionicons"}
            name={isPaymentCompleted ? "checkmark-circle" :"close-circle"}
            size={50}
            color={isPaymentCompleted ? Colors.textGreen700 : Colors.textRed700}
            />
            <H2 text={isPaymentCompleted ? "Subscription Activated!" : "Subscription Failed"} style={{color:isPaymentCompleted ? Colors.textGreen700 : Colors.textRed700 }}/>
            <Para style={{textAlign:'center'}} text={isPaymentCompleted ? "Your subscription has been activated successfully. You now have access to all premium features and services." : "We couldn't process your subscription payment. Please try again or contact our support team."}/>
        </CommonBox>
        {paymentData?.plan && (
        <CommonBox heading={"Subscription Details"}>
            {/* Plan Name */}
            <View style={styles.row}>
                <Text style={styles.label}>Plan Name</Text>
                <Text style={styles.value}>{paymentData?.plan.name}</Text>
            </View>

            {/* Duration */}
            <View style={styles.row}>
                <Text style={styles.label}>Duration</Text>
                <Text style={styles.value}>
                {formatDuration(paymentData.plan.durationDays)}
                </Text>
            </View>

            {/* Start Date */}
            {paymentData.startDate && (
                <View style={styles.row}>
                <Text style={styles.label}>Start Date</Text>
                <Text style={styles.value}>
                    {formatDate(paymentData.startDate)}
                </Text>
                </View>
            )}

            {/* End Date */}
            {paymentData.endDate && (
                <View style={styles.row}>
                <Text style={styles.label}>Expires On</Text>
                <Text style={[styles.value, styles.expiry]}>
                    {formatDate(paymentData.endDate)}
                </Text>
                </View>
            )}
        </CommonBox>
        )}

         <CommonBox heading={"Payment Details"}>
            {/* Plan Name */}
            <View style={styles.row}>
                <Text style={styles.label}>Amount Paid</Text>
                <Text style={styles.value}>{getCurrencySymbol(paymentData.currency)}{paymentData?.amountPaid}</Text>
            </View>

            {/* Duration */}
            <View style={styles.row}>
                <Text style={styles.label}>Payment Status</Text>
                <Text style={[styles.value,{color:isPaymentCompleted ? Colors.textGreen700 : Colors.textRed700}]}>
                {capitalize(paymentData?.paymentStatus || 'N/A')}
                </Text>
            </View>

            {/* Start Date */}
           {/* {paymentData?.razorpay_order_id && (
                <View style={styles.row}>
                <Text style={styles.label}>Order ID</Text>
                <Text style={styles.value}>
                    {paymentData.razorpay_order_id}
                </Text>
                </View>
            )} */}
            {(paymentData?.razorpay_order_id ||
                          paymentData?.paypal_order_id ||
                          paymentData?._id) && (
            
                          <View style={styles.row}>
                            <Text style={styles.label}>Order ID</Text>
            
                            <Text style={styles.value}>
                              {paymentData?.razorpay_order_id ||
                              paymentData?.paypal_order_id ||
                              paymentData?._id}
                            </Text>
                          </View>
            
                        )}

                        {paymentData?.amount && (
  <View style={styles.orderBox}>
    <Text style={styles.orderLabel}>Amount</Text>
    <Text style={styles.orderValue}>
      {getCurrencySymbol(paymentData.currency)}
      {paymentData.amount}
    </Text>
  </View>
)}

            {/* End Date */}
             {(paymentData?.razorpay_payment_id ||
                            paymentData?.paypal_payment_id) && (
            
                            <View style={styles.row}>
                              <Text style={styles.label}>Payment ID</Text>
            
                              <Text style={styles.value}>
                                {paymentData?.razorpay_payment_id ||
                                paymentData?.paypal_payment_id}
                              </Text>
                            </View>
            
                          )}
            {/* {paymentData?.razorpay_payment_id && (
                <View style={styles.row}>
                <Text style={styles.label}>Payment ID</Text>
                <Text style={[styles.value,]}>
                    {paymentData.razorpay_payment_id}
                </Text>
                </View>
            )} */}
        </CommonBox>

        {/* Action Buttons */}
        <CommonBox>
            {isPaymentCompleted ? (
                <GradientButton style={{width:'100%'}} text={"Access Premium Features"} onPress={handleAccessDashboard}/>
            ):(
                <>
                <GradientButton style={{width:'100%'}} text={"🔄 Retry Payment"} onPress={() => navigation.navigate("PricingPage")}/>
                <GradientButton style={{width:'100%'}} text={"Contact Support"} onPress={()=> navigation.navigate("ContactUs")}/>
                <GradientButton style={{width:'100%'}} text={"Back to Pricing"} onPress={() => navigation.navigate("PricingPage")}/>
                </>
            )}
                
        </CommonBox>

         {/* Subscription Benefits */}
        {isPaymentCompleted && (
            <Warning
                title='🎉 Welcome to Premium!'
                text={`\nYou now have access to all premium features including unlimited reports, priority support, and exclusive calculators. Enjoy your numerology journey with us!`}
                borderColor={Colors.borderOrange300}
                backgroundColor={Colors.bgOrange50}
                titleColor={Colors.textOrange600}
                textColor={Colors.textOrange500}
                iconColor={Colors.textOrange600}
                iconName='dollar'
                iconType = 'FontAwesome'
                iconSize={16}
                showIcon={false}
            />
        )}
         {/* Help Section */}
            <Warning
                title='Need Help?'
                text={`\nIf you're experiencing any issues with your subscription or payment, please contact our support team. We're here to help you 24/7.`}
                borderColor={Colors.borderBlue300}
                backgroundColor={Colors.bgBlue50}
                titleColor={Colors.textBlue800}
                textColor={Colors.textBlue600}
                iconColor={Colors.textBlue600}
            />
    </Wrapper>
  );
};

export default SubscriptionStatus;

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
    fontSize: 11,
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


