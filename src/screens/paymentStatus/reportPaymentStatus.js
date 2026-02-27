// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'

// const ReportPaymentStatus = () => {
//     return (
//         <View>
//             <Text>ReportPaymentStatus</Text>
//         </View>
//     )
// }

// export default ReportPaymentStatus

// const styles = StyleSheet.create({})

import React, { useState,useCallback } from 'react';
import { View, Text, StyleSheet,BackHandler, ActivityIndicator } from 'react-native';
import Wrapper from '../Wrapper';
import { Colors } from '../../common/color';
import { H2, Para } from '../../common/TestTag';
import CommonBox from '../../common/commonBox';
import { moderateScale, ms } from 'react-native-size-matters';
import Icon from '../../common/icons';
import GradientButton from '../../common/gradientBtn';
import { Warning } from '../../common/UsingChaldeanSystemDisclaimer';
import { useFocusEffect } from '@react-navigation/native';
import CommonButton from '../../common/commonBtn';
import { getCurrencySymbol } from '../../functions/Payment';

const ReportPaymentStatus = ({ route, navigation }) => {
  const paymentData = route?.params?.data || {};
  console.log("check-param-data",route?.params?.data);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  console.log("check-plan",paymentData?.plan);
  const id = route?.params || "";
  console.log('check-id',id);

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        goToHome();
        return true;
      };
      BackHandler.addEventListener('hardwareBackPress', onBackPress);
      }, [])
  );

  const capitalize = (text) => {
  if (!text) return '';
  return text.charAt(0).toUpperCase() + text.slice(1);
  };

  const handleAccessDashboard = () => {
  navigation.navigate('Drawer', {
    screen: 'Bottom',
    params: {
      screen: 'Services',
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
            <H2 text={isPaymentCompleted ? "Payment Successful!" : "Payment Failed"} style={{color:isPaymentCompleted ? Colors.textGreen700 : Colors.textRed700 }}/>
            <Para style={{textAlign:'center'}} text={isPaymentCompleted ? "Your payment has been processed successfully. Your report is ready for download." : "We couldn't process your payment. Please try again or contact our support team."}/>
        </CommonBox>
        
        {/* Payment Details */}
         <CommonBox heading={"Payment Details"}>
            {/* Plan Name */}
            <View style={styles.row}>
                <Text style={styles.label}>Amount Paid</Text>
                <Text style={styles.value}>{getCurrencySymbol(paymentData?.currency)}{paymentData?.amountPaid}</Text>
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


            {/* End Date */}
            {/* {paymentData?.razorpay_payment_id && (
                <View style={styles.row}>
                <Text style={styles.label}>Payment ID</Text>
                <Text style={[styles.value,]}>
                    {paymentData.razorpay_payment_id}
                </Text>
                </View>
            )} */}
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
        </CommonBox>

        {/* Action Buttons */}
        <CommonBox>
            {isPaymentCompleted ? (
                <>
                  <GradientButton style={{width:'100%'}} text={"Check Your Report "} onPress={() => navigation.navigate("AllUserReports")}/>
                  <CommonButton style={{marginTop: moderateScale(0),marginBottom: 0,}}  title={"Browse more Reports"} onPress={() => navigation.navigate('Drawer', { screen: 'Tabs', params: { screen: 'NumerologyReports' } })}/>
                </>
            ):(
                <>
                <GradientButton style={{width:'100%'}} text={"🔄 Retry Payment"} onPress={() => navigation.navigate('Drawer', { screen: 'Tabs', params: { screen: 'NumerologyReports' } })}/>
                <GradientButton style={{width:'100%'}} text={"Contact Support"} onPress={()=> navigation.navigate("ContactUs")}/>
                <GradientButton style={{width:'100%'}} text={"Back to Reports"} onPress={() => navigation.navigate('Drawer', { screen: 'Tabs', params: { screen: 'NumerologyReports' } })}/>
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

export default ReportPaymentStatus;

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


