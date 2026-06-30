// import React, { useCallback } from 'react';
// import { View, Text, StyleSheet, BackHandler } from 'react-native';

// import { useFocusEffect } from '@react-navigation/native';

// import Wrapper from '../Wrapper';
// import { Colors } from '../../common/color';
// import { H2, Para } from '../../common/TestTag';
// import Icon from '../../common/icons';
// import GradientButton from '../../common/gradientBtn';
// import { getCurrencySymbol } from '../../functions/Payment';

// const FailedPaymentStatus = ({ route, navigation }) => {
//   const paymentData = route?.params?.data || {};

//   // ✅ Reset to Home (like web "Go to Dashboard")
//   const goToHome = () => {
//     navigation.reset({
//       index: 0,
//       routes: [
//         {
//           name: 'Drawer',
//           state: {
//             routes: [
//               {
//                 name: 'Bottom',
//                 state: {
//                   routes: [{ name: 'HomeScreen' }],
//                 },
//               },
//             ],
//           },
//         },
//       ],
//     });
//   };

//   // ✅ Handle Android Back Button properly
//   useFocusEffect(
//     useCallback(() => {
//       const onBackPress = () => {
//         goToHome();
//         return true;
//       };

//       const subscription = BackHandler.addEventListener(
//         'hardwareBackPress',
//         onBackPress,
//       );

//       return () => subscription.remove(); // ✅ cleanup
//     }, []),
//   );

//   const orderId =
//     paymentData?.razorpay_order_id ||
//     paymentData?.paypal_order_id ||
//     paymentData?._id ||
//     paymentData?.id;

//   const amount = paymentData?.amount || paymentData?.amount_due || 0;

//   return (
//     <Wrapper backgroundColor="white">
//       <View style={styles.container}>
//         {/* ❌ Failed Icon */}
//         <View style={styles.iconWrapper}>
//           <Icon
//             type="Ionicons"
//             name="close"
//             size={40}
//             color={Colors.textRed700}
//           />
//         </View>

//         {/* Title */}
//         <H2 text="Payment Failed" style={styles.title} />

//         {/* Message */}
//         <Para
//           text="We were unable to process your payment. Please try again or contact support if the issue persists."
//           style={styles.message}
//         />

//         {/* 🆔 Order ID */}
//         {/* {orderId && (
//           <View style={styles.orderBox}>
//             <Text style={styles.orderLabel}>Order ID</Text>
//             <Text style={styles.orderValue}>{orderId}</Text>
//           </View>
//         )} */}

//         {/* 🆔 Order ID */}
//         {orderId && (
//           <View style={styles.orderBox}>
//             <Text style={styles.orderLabel}>Order ID</Text>
//             <Text style={styles.orderValue}>{orderId}</Text>

//             {/* 💰 Amount */}
//             {amount > 0 && (
//               <>
//                 <Text style={[styles.orderLabel, { marginTop: 12 }]}>
//                   Amount
//                 </Text>

//                 <Text style={styles.amountValue}>
//                   {/* ₹{(amount / 100).toFixed(2)} */}
//                    {getCurrencySymbol(paymentData?.currency || 'INR')} {(amount / 100).toFixed(2)}
//                 </Text>
//               </>
//             )}
//           </View>
//         )}

//         {/* Buttons */}
//         <View style={styles.buttonContainer}>
//           <GradientButton
//             text="Go to Home"
//             onPress={goToHome}
//             style={{ width: '100%', marginBottom: 10 }}
//           />

//           <GradientButton
//             text="Contact Support"
//             onPress={() => navigation.navigate('ContactUs')}
//             style={{ width: '100%' }}
//           />
//         </View>
//       </View>
//     </Wrapper>
//   );
// };

// export default FailedPaymentStatus;

// const styles = StyleSheet.create({
//   container: {
//     alignItems: 'center',
//     paddingVertical: 50,
//     paddingHorizontal: 20,
//   },

//   iconWrapper: {
//     width: 80,
//     height: 80,
//     borderRadius: 40,
//     backgroundColor: '#FEE2E2',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 20,
//   },

//   title: {
//     color: Colors.textRed700,
//     marginBottom: 10,
//     textAlign: 'center',
//   },

//   message: {
//     textAlign: 'center',
//     color: '#6B7280',
//     marginBottom: 20,
//   },

//   orderBox: {
//     backgroundColor: '#f9fafb',
//     borderWidth: 1,
//     borderColor: '#e5e7eb',
//     borderRadius: 10,
//     padding: 15,
//     marginBottom: 25,
//     alignItems: 'center',
//     width: '100%',
//   },

//   orderLabel: {
//     fontSize: 12,
//     color: '#6b7280',
//     marginBottom: 5,
//   },

//   orderValue: {
//     fontSize: 14,
//     fontWeight: 'bold',
//     color: '#111827',
//   },

//   buttonContainer: {
//     width: '100%',
//   },
// });



import React, { useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  BackHandler,
} from 'react-native';

import { useFocusEffect } from '@react-navigation/native';

import Wrapper from '../Wrapper';
import { Colors } from '../../common/color';
import { H2, Para } from '../../common/TestTag';
import Icon from '../../common/icons';
import GradientButton from '../../common/gradientBtn';
import CommonBox from '../../common/commonBox';
import { Warning } from '../../common/UsingChaldeanSystemDisclaimer';
import { getCurrencySymbol } from '../../functions/Payment';

const FailedPaymentStatus = ({ route, navigation }) => {
  const paymentData = route?.params?.data || {};

  // ✅ Go Home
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

  // ✅ Android Back Handler
  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        goToHome();
        return true;
      };

      const subscription = BackHandler.addEventListener(
        'hardwareBackPress',
        onBackPress,
      );
      return () => {
        subscription?.remove?.();
      };
     // return () => subscription.remove();
    }, []),
  );

  // const capitalize = text => {
  //   if (!text) return '';
  //   return text.charAt(0).toUpperCase() + text.slice(1);
  // };

  const orderId =
    paymentData?.razorpay_order_id ||
    paymentData?.paypal_order_id ||
    paymentData?._id ||
    paymentData?.id;

  // const paymentId =
  //   paymentData?.razorpay_payment_id ||
  //   paymentData?.paypal_payment_id;

  const amount = Number(  
    paymentData?.amount ||
    paymentData?.amount_due ||
    paymentData?.amount_paid ||
    0
   );
  return (
    <Wrapper backgroundColor="white">
      <View style={styles.container}>
        {/* ❌ Failed Icon */}
        <View style={styles.iconWrapper}>
          <Icon
            type="Ionicons"
            name="close"
            size={40}
            color={Colors.textRed700}
          />
        </View>

        {/* Title */}
        <H2
          text="Payment Failed"
          style={styles.title}
        />

        {/* Message */}
        <Para
          text="We were unable to process your payment. Please try again or contact support if the issue persists."
          style={styles.message}
        />

        {/* Payment Details */}
        <CommonBox
          heading={"Payment Details"}
          containerStyle={styles.paymentBox}
        >

          {/* Amount */}
          {amount > 0 && (
            <View style={styles.row}>
              <Text style={styles.label}>Amount</Text>

              <Text style={styles.value}>
                {/* {getCurrencySymbol(paymentData?.currency || 'INR')} */}
                {getCurrencySymbol?.(paymentData?.currency || 'INR') || '₹'}
                {(amount / 100).toFixed(2)}
              </Text>
            </View>
          )}

          {/* Payment Status */}
          <View style={styles.row}>
            <Text style={styles.label}>Payment Status</Text>

            <Text
              style={[
                styles.value,
                { color: Colors.textRed700 },
              ]}
            >
              Failed
            </Text>
          </View>

          {/* Payment Method */}
          {/* {paymentData?.paymentMethod && (
            <View style={styles.row}>
              <Text style={styles.label}>Payment Method</Text>

              <Text style={styles.value}>
                {capitalize(paymentData?.paymentMethod)}
              </Text>
            </View>
          )} */}

          {/* Order ID */}
          {orderId && (
            <View style={styles.row}>
              <Text style={styles.label}>Order ID</Text>

              <Text style={styles.value}>
                {orderId}
              </Text>
            </View>
          )}

          {/* Payment ID */}
          {/* {paymentId && (
            <View style={styles.row}>
              <Text style={styles.label}>Payment ID</Text>

              <Text style={styles.value}>
                {paymentId}
              </Text>
            </View>
          )} */}

        </CommonBox>

        {/* Buttons */}
        <View style={styles.buttonContainer}>
          <GradientButton
            text="Go to Home"
            onPress={goToHome}
            style={{ width: '100%', marginBottom: 12 }}
          />

          <GradientButton
            text="Contact Support"
            onPress={() => navigation.navigate('ContactUs')}
            style={{ width: '100%' }}
          />
        </View>

        {/* Help Box */}
        <Warning
          title="Need Help?"
          text={`\nIf you're experiencing issues with your payment, please contact our support team. We're here to help you 24/7.`}
          borderColor={Colors.borderBlue300}
          backgroundColor={Colors.bgBlue50}
          titleColor={Colors.textBlue800}
          textColor={Colors.textBlue600}
          iconColor={Colors.textBlue600}
        />
      </View>
    </Wrapper>
  );
};

export default FailedPaymentStatus;

const styles = StyleSheet.create({
  container: {
    paddingVertical: 0,
    paddingHorizontal: 20,
  },

  iconWrapper: {
    width: 60,
    height: 60,
    borderRadius: 40,
    backgroundColor: '#FEE2E2',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 10,
  },

  title: {
    color: Colors.textRed700,
    marginBottom: 10,
    textAlign: 'center',
  },

  message: {
    textAlign: 'center',
    color: '#6B7280',
    marginBottom: 20,
  },

  paymentBox: {
    marginBottom: 20,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f1f1',
  },

  label: {
    fontSize: 13,
    fontWeight: '500',
    color: '#6b7280',
    width: '40%',
  },

  value: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.text,
    width: '60%',
    textAlign: 'right',
  },

  buttonContainer: {
    width: '100%',
    marginBottom: 20,
  },
});