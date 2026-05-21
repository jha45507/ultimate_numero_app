import RazorpayCheckout from 'react-native-razorpay';
import axios from 'axios';
import { Alert, Linking } from 'react-native';
import { API,AZKAR_VITE_RAZORPAY_KEY_ID,  } from '@env';
import { userToken } from '../utils/userToken';
//import { useNavigation } from '@react-navigation/native';


export const createOrderAndMakePayment = async (
  paymentData,
  userData,
  user,
  //callbackUrl,
  type,
  navigation
) => {
  let order = null;
  try {
    // 1️⃣ Auth headers
    const headers = await userToken();

    // 2️⃣ Create order
    const response = await  axios.post(
      API + 'payment/create-order',
      { paymentData, userData, },
      {headers}
    );
    console.log("check-res",response)
    // const order = response.data?.data;
    order = response.data?.data;
    console.log("chec-order",order);

    const paymentGateway = response?.data?.paymentGateway;
    console.log('check-gateway',paymentGateway)

     // ── PayPal ──────────────────────────────────────────────────────────────
        if (paymentGateway === "paypal") {
            if (!order?.approvalUrl) {
                console.error("PayPal approvalUrl missing in response");
                return;
            }
            console.log("PayPal approvalUrl:", order.approvalUrl);
            navigation.navigate("ServicesPaypal", {
                url: order.approvalUrl,
                type: type,
            });
            // try {
            //      Linking.openURL(order.approvalUrl);
            // } catch (error) {
            //     console.error("Error opening PayPal:", error);
            // }
            return;
        }

    if (!order?.id) {
      throw new Error('Order creation failed');
    }

    // 3️⃣ Razorpay options
    const options = {
      key: AZKAR_VITE_RAZORPAY_KEY_ID, // must not be undefined
      amount: order.amount,
      currency: order.currency,
      name: 'JC Chaudhary Numerology App',
      description: 'Subscription Payment',
      order_id: order.id,

      prefill: {
        name: user?.name || '',
        contact: user?.phone || '',
        email: user?.email || '',
      },
      theme: { color: '#53a20e' },
      //cancel_url:`${API}payment-status/fallback/${order.id}`
    };

    console.log("Opening Razorpay...",options);

    // 4️⃣ Open Razorpay UI
    const paymentResult = await RazorpayCheckout.open(options);

    console.log("Payment success:", paymentResult);

    const callbackUrl = `${API}payment/razorpay/verifyPayment`;
    console.log("callback-url:", callbackUrl);
    const callbackUrlWithParams = `${callbackUrl}?orderId=${order.id}&platform=mobile`;
    console.log("callback-url-with-params:", callbackUrlWithParams);

    if (callbackUrl) {
      const response = await axios.post(callbackUrlWithParams,
        {
          razorpay_payment_id: paymentResult.razorpay_payment_id,
          razorpay_order_id: paymentResult.razorpay_order_id,
          razorpay_signature: paymentResult.razorpay_signature,
          orderId: order.id,
        },
        {headers}
      );
      //console.log("check-payment-response-data",response);
      console.log("check--response-data",response?.data);
       if (response?.data?.success) {
        //Video Subscription
        if(type === "videoPay"){
          navigation.navigate('VideoEnrollPaymentStatus', {
          data: response.data.data,
        });
        }
        //Report Subscription
        if(type === "report"){
          navigation.navigate('ReportPaymentStatus', {
          data: response.data.data,
        });
        }
        //Premium Services Subscription
        if(type === "subscription"){
          navigation.navigate('SubscriptionStatus', {
          data: response.data.data,
          // status: 'success',
          // orderId: order.id,
          // amount: order.amount,
          // paymentId: paymentResult.razorpay_payment_id,
        });
        }
        //Order section
        if(type === "orderPayment"){
          navigation.navigate('OrderPaymentStatus', {
          data: response.data.data,
          // status: 'success',
          // orderId: order.id,
          // amount: order.amount,
          // paymentId: paymentResult.razorpay_payment_id,
        });
        }
        //remedyKit section
        if(type === "remedyKit"){
          navigation.navigate('RemedyKitPaymentStatus', {
          data: response.data.data,
          // status: 'success',
          // orderId: order.id,
          // amount: order.amount,
          // paymentId: paymentResult.razorpay_payment_id,
        });
        }
        //   navigation.navigate('SubscriptionStatus', {
        //   data: response.data.data,
        //   // status: 'success',
        //   // orderId: order.id,
        //   // amount: order.amount,
        //   // paymentId: paymentResult.razorpay_payment_id,
        // });
      }
    }

   

    Alert.alert('Success', 'Payment successful 🎉');

  } catch (error) {
    console.log("Razorpay / Axios error:", error);
    const failedOrderId = order?.id || null;
    console.log("Failed Order ID:", failedOrderId); // ✅ console check
   // console.log("Full Order Object:", JSON.stringify(order, null, 2));

    navigation.navigate('FailedPaymentStatus', {
       data: order,
      //data: { razorpay_order_id: failedOrderId },
    });

    // if (error?.description) {
    //   Alert.alert('Payment Failedd', error.description);
    // } else {
    //   Alert.alert('Payment Failed', error.message || 'Something went wrong');
    // }
  }
};

export const getCurrencySymbol = (currency) => {
    if (currency === "INR") return "₹";
    else if (currency === "USD") return "$";
    return "N/A";
}