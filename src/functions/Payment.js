import RazorpayCheckout from 'react-native-razorpay';
import axios from 'axios';
import { Alert } from 'react-native';
import { API, VITE_RAZORPAY_KEY_ID, BOOKAPI } from '@env';
import { userToken } from '../utils/userToken';
import AsyncStorage from '@react-native-async-storage/async-storage';
//import { useNavigation } from '@react-navigation/native';


export const createOrderAndMakePayment = async (
  paymentData,
  userData,
  user,
  callbackUrl,
  type,
  navigation
) => {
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
    const order = response.data?.data;

    if (!order?.id) {
      throw new Error('Order creation failed');
    }

    // 3️⃣ Razorpay options
    const options = {
      key: VITE_RAZORPAY_KEY_ID, // must not be undefined
      amount: order.amount,
      currency: 'INR',
      name: 'JC Chaudhary Numerology App',
      description: 'Subscription Payment',
      order_id: order.id,

      prefill: {
        name: user?.name || '',
        contact: user?.phone || '',
        email: user?.email || '',
      },
      theme: { color: '#4f46e5' },
    };

    console.log("Opening Razorpay...",options);

    // 4️⃣ Open Razorpay UI
    const paymentResult = await RazorpayCheckout.open(options);

    console.log("Payment success:", paymentResult);

    const callbackUrlWithParams = `${callbackUrl}?orderId=${order.id}&platform=mobile`;
     console.log("callback-url:", callbackUrlWithParams);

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
      console.log("check-payment-response-data",response);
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

    // if (error?.description) {
    //   Alert.alert('Payment Failedd', error.description);
    // } else {
    //   Alert.alert('Payment Failed', error.message || 'Something went wrong');
    // }
  }
};

export const paySubmit = async (selectedDate, selectedSlot, timing, category, updateCountry, price, navigation, setLoading) => {
    try {
        const storedNumber = await AsyncStorage.getItem('number');
        // const token = await AsyncStorage.getItem('token'); // ✅ await
        // const headers = {
        //     'Content-Type': 'application/json',
        //     Authorization: `Bearer ${token}`,
        //     Accept: '*/*',
        // };
        //const headers = await userToken();

        let req = await axios.post(
            BOOKAPI + 'userAppointment/',
            {
                number: storedNumber,
                country: updateCountry,
                slot: selectedSlot,
                userDate: selectedDate,
                slotTime: timing,
                totalPrice: price,
                category,
                "destination": "MobileApp",
                appointment_type_id: "android"
            },
            // { headers }
        )

        console.log("check-res",req)

        if (req?.data.success) {
            if (req?.data.info.currency === "USD") {
                const paypalUrl = req.data.data.links[1].href;
                navigation.navigate('Paypal', { url: paypalUrl });
                setLoading(false)
            }
            else {
                try {
                    let options = {
                        description: 'Consultation',
                        image: 'https://i.imgur.com/3g7nmJC.jpg',
                        currency: 'INR',
                        key: VITE_RAZORPAY_KEY_ID,
                        amount: req.data.data.amount,
                        name: 'Chaudhry Nummero Privet Limited',
                        order_id: req.data.data.id,//Replace this with an order_id created using Orders API.
                        prefill: {
                            email: req.data.info.userData.userAccount.email_id,
                            contact: req.data.info.userData.userAccount.country_code + req.data.info.userData.userAccount.mobile_number,
                            name: req.data.info.userData.user.full_name
                        },
                        theme: { color: '#53a20e' }
                    }
                    console.log("Opening book Razorpay...",options);
                    RazorpayCheckout.open(options).then(async (data) => {
                        try {
                            const payDone = await axios.post(BOOKAPI + 'userAppointment/book-appointment/rezorpay/success', { ...data, "destination": "MobileApp" })
                            if (payDone.status === 200) {
                                navigation.navigate('Response', { id: payDone.data.id, category: payDone.data.category });
                                setLoading(false)
                            }
                        } catch (error) {
                            setLoading(false)
                            console.log(error)
                        }
                    }).catch((error) => {
                        setLoading(false)
                        console.log(`Error: ${error.code} | ${error.description}`);
                    });
                } catch (error) {
                    setLoading(false)
                    console.log(error)
                }
            }
        }
        else {
            setLoading(false)
            Alert.alert("Something went wrong!")
        }
    } catch (error) {
        setLoading(false)
        console.log(error)
    }
}