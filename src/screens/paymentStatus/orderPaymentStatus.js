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
import { formatProductImageURL } from '../../utils/formatImageURL';

const OrderPaymentStatus = ({ route, navigation }) => {
  const paymentData = route?.params?.data || {};
  console.log("check-param-data",route?.params?.data);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  console.log("check-plan",paymentData?.plan);
  const id = route?.params || "";
  console.log('check-id',id);
  const currencySymbol = getCurrencySymbol(paymentData?.currency);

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
        {/* <CommonBox titleStyle={{textAlign:'center'}} containerStyle={{alignItems:'center', marginTop: ms(0),}}  >
            <Icon
            type={"Ionicons"}
            name={isPaymentCompleted ? "checkmark-circle" :"close-circle"}
            size={50}
            color={isPaymentCompleted ? Colors.textGreen700 : Colors.textRed700}
            />
            <H2 text={isPaymentCompleted ? "Payment Successful!" : "Payment Failed"} style={{color:isPaymentCompleted ? Colors.textGreen700 : Colors.textRed700 }}/>
            <Para style={{textAlign:'center'}} text={isPaymentCompleted ? "Your payment has been processed successfully. Your report is ready for download." : "We couldn't process your payment. Please try again or contact our support team."}/>
        </CommonBox> */}
        {/* Payment Status Card */}
        <CommonBox
        titleStyle={{ textAlign: 'center' }}
        containerStyle={{ alignItems: 'center', marginTop: ms(0) }}
        >
        <Icon
            type={"Ionicons"}
            name={isPaymentCompleted ? "checkmark-circle" : "close-circle"}
            size={50}
            color={isPaymentCompleted ? Colors.textGreen700 : Colors.textRed700}
        />

        {/* Title */}
        <H2
            text={isPaymentCompleted ? "Order Placed Successfully!" : "Order Failed"}
            style={{
            color: isPaymentCompleted ? Colors.textGreen700 : Colors.textRed700,
            textAlign: 'center'
            }}
        />

        {/* ✅ NEW: Order Number */}
        {paymentData?.orderNumber && (
            <Text style={styles.orderNumber}>
            {paymentData?.orderNumber}
            </Text>
        )}

        {/* Message */}
        <Para
            style={{ textAlign: 'center' }}
            text={
            isPaymentCompleted
                ? "Your payment was successful. We'll prepare your order shortly."
                : "We couldn't process your payment. Please try again or contact support."
            }
        />
        </CommonBox>

        {/* Order Items */}
        {paymentData?.items?.length > 0 && (
        <CommonBox heading={"Order Items"}>
            {paymentData.items.map((item, index) => (
            <View key={index} style={styles.itemRow}>

                {/* Image */}
                {item?.image?.[0] ? (
                <Image
                    source={{ uri: formatProductImageURL(item.image[0]) }}
                    
                    style={styles.itemImage}
                />
                ) : (
                // <View style={styles.placeholderImg}>
                //     <Text style={{ fontSize: 10 }}>No Img</Text>
                // </View>
                 <View style={styles.placeholderImg}>
                    <Icon
                    type="Ionicons"
                    name="image-outline"
                    size={20}
                    color="#9ca3af"
                    />
                </View>
                )}

                {/* Info */}
                <View style={{ flex: 1, marginLeft: 10 }}>
                <Text numberOfLines={2} style={styles.itemName}>
                    {item?.name}
                </Text>

                <Text style={styles.itemMeta}>
                    Qty: {item?.quantity}
                    {item?.selectedSize ? ` • ${item.selectedSize}` : ''}
                </Text>
                </View>

                {/* Price */}
                <Text style={styles.itemPrice}>
                {getCurrencySymbol(paymentData?.currency)}
                {Number(
                    (item?.discountPrice || item?.price || 0) * item?.quantity
                ).toLocaleString('en-IN')}
                </Text>
            </View>
            ))}
        </CommonBox>
        )}

        {/* Price Details */}
        {paymentData?.priceDetails && (
        <CommonBox heading={"Price Details"}>

            <View style={styles.row}>
            <Text style={styles.label}>Subtotal</Text>
            <Text style={styles.value}>
                {getCurrencySymbol(paymentData?.currency)}
                {Number(paymentData?.priceDetails?.subtotal || 0).toLocaleString('en-IN')}
            </Text>
            </View>

            {paymentData?.priceDetails?.discountAmount > 0 && (
            <View style={styles.row}>
                <Text style={styles.label}>Discount</Text>
                <Text style={[styles.value, { color: Colors.textGreen700 }]}>
                -{getCurrencySymbol(paymentData?.currency)}
                {Number(paymentData?.priceDetails?.discountAmount).toLocaleString('en-IN')}
                </Text>
            </View>
            )}

            <View style={styles.row}>
            <Text style={styles.label}>Shipping</Text>
            <Text style={styles.value}>
                {paymentData?.priceDetails?.shippingCharge === 0
                ? 'Free'
                : `${getCurrencySymbol(paymentData?.currency)}${Number(paymentData?.priceDetails?.shippingCharge).toLocaleString('en-IN')}`}
            </Text>
            </View>

            <View style={styles.row}>
            <Text style={[styles.label, { fontWeight: '700' }]}>Total Paid</Text>
            <Text style={[styles.value, { fontWeight: '700' }]}>
                {getCurrencySymbol(paymentData?.currency)}
                {Number(paymentData?.priceDetails?.finalAmount || 0).toLocaleString('en-IN')}
            </Text>
            </View>

        </CommonBox>
        )}

        {/* Delivery Address */}
        {paymentData?.addressSnapshot && (
        <CommonBox heading={"Delivery Address"}>
            <Text style={styles.addressName}>
            {paymentData?.addressSnapshot?.fullName}
            </Text>

            <Text style={styles.addressText}>
            {paymentData?.addressSnapshot?.phone}
            </Text>

            <Text style={styles.addressText}>
            {paymentData?.addressSnapshot?.fullAddress},{" "}
            {paymentData?.addressSnapshot?.city},{" "}
            {paymentData?.addressSnapshot?.state} -{" "}
            {paymentData?.addressSnapshot?.pincode}
            </Text>
        </CommonBox>
        )}
        
        {/* Payment Details */}
         <CommonBox heading={"Payment Details"}>
           
            {/* <View style={styles.row}>
                <Text style={styles.label}>Amount Paid</Text>
                <Text style={styles.value}>{getCurrencySymbol(paymentData?.currency)}{paymentData?.amountPaid}</Text>
            </View> */}

            <View style={styles.row}>
                <Text style={styles.label}>Payment Status</Text>
                <Text style={[styles.value,{color:isPaymentCompleted ? Colors.textGreen700 : Colors.textRed700}]}>
                {capitalize(paymentData?.paymentStatus || 'N/A')}
                </Text>
            </View>

             {/* ✅ NEW: Order Status */}
            {paymentData?.orderStatus && (
                <View style={styles.row}>
                    <Text style={styles.label}>Order Status</Text>
                    <Text style={styles.value}>
                        {capitalize(paymentData?.orderStatus)}
                    </Text>
                </View>
            )}
            {/* ✅ NEW: Payment Method */}
            {paymentData?.paymentMethod && (
                <View style={styles.row}>
                    <Text style={styles.label}>Payment Method</Text>
                    <Text style={styles.value}>
                        {capitalize(paymentData?.paymentMethod)}
                    </Text>
                </View>
            )}
            {/* ✅ NEW: Order Number */}
            {/* {paymentData?.orderNumber && (
                <View style={styles.row}>
                    <Text style={styles.label}>Order Number</Text>
                    <Text style={styles.value}>
                        {paymentData?.orderNumber}
                    </Text>
                </View>
            )} */}

            {/* Start Date */}
         
            {(paymentData?.razorpay_order_id || paymentData?.paypal_order_id || paymentData?._id) && (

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
                  <GradientButton style={{width:'100%'}} text={"View My Orders"} onPress={() => navigation.navigate('MyOrders')}/>
                  <CommonButton style={{marginTop: moderateScale(0),marginBottom: 0,}}  title={"Continue Shopping"} onPress={() => navigation.navigate('Drawer', {screen: 'Tabs',params: { screen: 'ShopScreen' },})} />
                </>
            ):(
                <>
                <GradientButton style={{width:'100%'}} text={"🔄 Retry Payment"} onPress={() => navigation.navigate('Drawer', {screen: 'Tabs',params: { screen: 'ShopScreen' },})} />
                <GradientButton style={{width:'100%'}} text={"Contact Support"} onPress={()=> navigation.navigate("ContactUs")}/>
                <GradientButton style={{width:'100%'}} text={"Continue Shopping"} onPress={() => navigation.navigate('Drawer', {screen: 'Tabs',params: { screen: 'ShopScreen' },})} />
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

export default OrderPaymentStatus;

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


  itemRow: {
  flexDirection: 'row',
  alignItems: 'center',
  paddingVertical: 10,
  borderBottomWidth: 1,
  borderBottomColor: '#f1f1f1',
},

itemImage: {
  width: 50,
  height: 50,
  borderRadius: 8,
  backgroundColor: '#eee',
},

placeholderImg: {
  width: 50,
  height: 50,
  borderRadius: 8,
  backgroundColor: '#eee',
  justifyContent: 'center',
  alignItems: 'center',
},

itemName: {
  fontSize: 13,
  fontWeight: '600',
  color: Colors.text,
  width:'90%'
},

itemMeta: {
  fontSize: 11,
  color: '#6b7280',
  marginTop: 2,
},

itemPrice: {
  fontSize: 12,
  fontWeight: '700',
  color: Colors.text,
},

addressName: {
  fontSize: 13,
  fontWeight: '600',
  color: Colors.text,
},

addressText: {
  fontSize: 12,
  color: '#6b7280',
  marginTop: 2,
},
orderNumber: {
  fontSize: 14,
  color: '#6b7280',
  fontWeight:'600'
  //marginVertical: 4,
  //fontFamily: 'monospace',
}
});


