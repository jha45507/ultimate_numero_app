// import axios from 'axios';
// import { BOOKAPI, VITE_RAZORPAY_KEY_ID } from '@env';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import RazorpayCheckout from 'react-native-razorpay';
// import { Alert } from 'react-native';
// import { userToken } from '../utils/userToken';

// export const paySubmit = async (number, question_id, answer, country, userQuery,user, amount, curren, navigation, setLoading) => {
//     try {
//         const headers = await userToken();

//         let req = await axios.post(
//             BOOKAPI + 'pay/topayment',
//             {
//                 number, question_id,
//                 text: answer,
//                 country: country,
//                 details: userQuery,
//                 amount,
//                 curren,
//                 "destination": "MobileApp",
//                 appointment_type_id: Platform.OS === 'ios' ? 'ios' : 'android',
//                 //appointment_type_id: "android"
//             },
//             { headers }
//         )
//          console.log("Req-data:", req?.data);

//         if (req?.data.success) {
//             if (req?.data.info.currency === "USD") {
//                 const paypalUrl = req.data.data.links[1].href;
//                 console.log('🔗 PayPal URL:', paypalUrl);
//                 setLoading(false)
//                 navigation.navigate('Paypal', { url: paypalUrl,navigation });
//                 // setLoading(false)
//             }
//             else {
//                 try {
//                     let options = {
//                         description: 'Consultation',
//                         image: 'https://i.imgur.com/3g7nmJC.jpg',
//                         currency: curren || 'INR', // ✅ dynamic currency
//                         //currency: 'INR',
//                         key: VITE_RAZORPAY_KEY_ID,
//                         amount: amount,
//                         //amount: req.data.data.amount,
//                         name: 'Chaudhry Nummero Privet Limited',
//                         order_id: req.data.data.id,//Replace this with an order_id created using Orders BOOKAPI.
//                         // prefill: {
//                         //     email: req.data.info.userData.userAccount.email_id,
//                         //     contact: req.data.info.userData.userAccount.country_code + req.data.info.userData.userAccount.mobile_number,
//                         //     name: req.data.info.userData.user.full_name
//                         // },
//                         prefill: {
//                             email: user?.email || '',
//                             contact: user?.phone || '',
//                             name: user?.fullName || '',
//                         },
//                         theme: { color: '#53a20e' }
//                     }
//                     console.log("Opening Razorpay with options:", options);

//                     RazorpayCheckout.open(options).then(async (data) => {
//                         console.log(data)
//                         try {
//                             const payDone = await axios.post(BOOKAPI + 'pay/ask-question/rezorpay/success', {
//                                 ...data,
//                                 "destination": "MobileApp"
//                             });
//                             console.log("check-paydone-data-ask",payDone)

//                             if (payDone.status === 200) {
//                                 navigation.navigate('AskQuesPaymentStatus', {
//                                     id: payDone.data.id,
//                                     category: payDone.data.category
//                                 });
//                             }
//                              Alert.alert('Success', 'Payment successful 🎉');
//                         } catch (error) {
//                             console.log("Success BOOKAPI Error:", error);
//                         } finally {
//                             setLoading(false);
//                         }
//                     }).catch((error) => {
//                         console.log(`Payment Failed: ${error.code} | ${error.description}`);
//                         setLoading(false);
//                         // navigation.navigate('PaymentFailed', {
//                         //     code: error.code,
//                         //     description: error.description
//                         // });
//                     });

//                     // RazorpayCheckout.open(options).then(async (data) => {
//                     //     try {
//                     //         const payDone = await axios.post(BOOKAPI + 'pay/ask-question/rezorpay/success', { ...data, "destination": "MobileApp" })
//                     //         if (payDone.status === 200) {
//                     //             navigation.navigate('Response', { id: payDone.data.id, category: payDone.data.category });
//                     //             setLoading(false)
//                     //         }
//                     //     } catch (error) {
//                     //         setLoading(false)
//                     //         console.log("1", error)
//                     //     }
//                     // }).catch((error) => {
//                     //     setLoading(false)
//                     //     console.log("2", error)
//                     //     // console.log(`Error: ${error.code} | ${error.description}`);
//                     // });

//                 } catch (error) {
//                     setLoading(false)
//                     console.log("3", error)
//                 }
//             }
//         }
//         else {
//             setLoading(false)
//         }
//     } catch (error) {
//         setLoading(false)
//         console.log(error)
//     }
// }

import axios from 'axios';
import { BOOKAPI, VITE_RAZORPAY_KEY_ID } from '@env';
import RazorpayCheckout from 'react-native-razorpay';
import { Alert, Platform } from 'react-native';
import { userToken } from '../utils/userToken';

export const paySubmit = async (
  number,
  question_id,
  answer,
  country,
  userQuery,
  user,
  amount,
  curren,
  navigation,
  setLoading,
) => {
  let isPaymentDone = false;

  try {
    const headers = await userToken();

    let req = await axios.post(
      BOOKAPI + 'pay/topayment',
      {
        number,
        question_id,
        text: answer,
        country: country,
        details: userQuery,
        amount,
        curren,
        destination: 'MobileApp',
        appointment_type_id: Platform.OS === 'ios' ? 'ios' : 'android',
      },
      { headers },
    );

    console.log('Req-data:', req?.data);

    if (req?.data.success) {
      const orderId = req.data.data.id;
      const orderAmount = req.data.data.amount;

      // USD -> PayPal
      if (req?.data.info.currency === 'USD') {
        const paypalUrl = req.data.data.links[1].href;
        console.log('PayPal URL:', paypalUrl);
        setLoading(false);
        navigation.navigate('Paypal', { url: paypalUrl, navigation });

      // INR -> Razorpay
      } else {
        try {
          let options = {
            description: 'Ask Question',
            image: 'https://i.imgur.com/3g7nmJC.jpg',
            currency: curren || 'INR',
            key: VITE_RAZORPAY_KEY_ID,
            amount: amount,
            name: 'Chaudhry Nummero Privet Limited',
            order_id: orderId,
            prefill: {
              email: user?.email || '',
              contact: user?.phone || '',
              name: user?.fullName || '',
            },
            theme: { color: '#53a20e' },
          };

          console.log('Opening Razorpay with options:', options);

          RazorpayCheckout.open(options)
            // Payment Success
            .then(async data => {
              isPaymentDone = true;
              console.log('RAZORPAY RESPONSE:', data);

              try {
                const dataToSend = { ...data, destination: 'MobileApp' };
                const successUrl = BOOKAPI + 'pay/ask-question/rezorpay/success';

                console.log('SUCCESS URL:', successUrl);
                console.log('Payload:', dataToSend);

                const payDone = await axios.post(successUrl, dataToSend);
                console.log('SUCCESS RESPONSE:', payDone.data);

                if (payDone.status === 200) {
                  navigation.navigate('AskQuesPaymentStatus', {
                    id: payDone.data.id,
                    category: payDone.data.category,
                  });
                  Alert.alert('Success', 'Payment successful 🎉');
                } else {
                  await handlePaymentFailure({
                    orderId,
                    orderAmount,
                    reason: 'Verification failed',
                    navigation,
                    headers,
                  });
                }
              } catch (error) {
                console.log('Success API Error:', error);
                await handlePaymentFailure({
                  orderId,
                  orderAmount,
                  reason: 'Server verification failed',
                  navigation,
                  headers,
                });
              } finally {
                setLoading(false);
              }
            })

            // Payment Failed / Cancelled
            .catch(async error => {
              isPaymentDone = true;
              console.log('PAYMENT FAILED:', error.code, '|', error.description);
              setLoading(false);

              await handlePaymentFailure({
                orderId,
                orderAmount,
                reason: error?.description || 'Payment failed or cancelled',
                code: error?.code || 'UNKNOWN',
                navigation,
                headers,
              });
            });

        } catch (error) {
          // Razorpay failed to initialise
          console.log('Razorpay open error:', error);
          setLoading(false);

          await handlePaymentFailure({
            orderId,
            orderAmount,
            reason: 'Payment initialization failed',
            navigation,
            headers,
          });
        }
      }
    } else {
      setLoading(false);
    }
  } catch (error) {
    setLoading(false);
    console.log(error);
  }
};

// Failure handler — mirrors Doc 4 reference, uses BOOKAPI + ask-question route
const handlePaymentFailure = async ({
  orderId,
  orderAmount,
  navigation,
  headers,
  code,
  reason,
}) => {
  const failureUrl = BOOKAPI + 'pay/ask-question/failure';

  const payload = {
    order_id: orderId,
    amount: orderAmount,
    reason: reason || 'Payment failed',
    destination: 'MobileApp',
  };

  console.log('FAILURE URL:', failureUrl);
  console.log('Payload:', payload);

  try {
    const res = await axios.post(failureUrl, payload, { headers });
    console.log('FAILURE RESPONSE:', res.data);

    navigation.navigate('ConsultAndAskPaymentFailed', {
      failureResponse: res.data,
    });
  } catch (err) {
    console.log('Failure API error:', err);

    navigation.navigate('ConsultAndAskPaymentFailed', {
      failureResponse: null,
    });
  }
};