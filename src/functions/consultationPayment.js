// import RazorpayCheckout from 'react-native-razorpay';
// import axios from 'axios';
// import { Alert, Platform } from 'react-native';
// import { API, VITE_RAZORPAY_KEY_ID, BOOKAPI } from '@env';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { userToken } from '../utils/userToken';

// export const bookConsultationPayment = async (selectedDate, selectedSlot, timing, category, currentCountry, price,user, navigation, setLoading, setModalVisible,) => {
//      let isPaymentDone = false;
//     try {
//          const headers = await userToken();
//          console.log('check-headers', headers);

//         let req = await axios.post(
//             BOOKAPI + 'userAppointment/',
//             {
//                 number: user?.phone || '',
//                 country: currentCountry,
//                 slot: selectedSlot,
//                 userDate: selectedDate,
//                 slotTime: timing,
//                 totalPrice: price,
//                 category,
//                 "destination": "MobileApp",
//                 //appointment_type_id: "android"
//                  appointment_type_id: Platform.OS === 'ios' ? 'ios' : 'android',
//             },
//             { headers }
//         );

//         console.log('check-req-success', req.data.success);
//         console.log('check-res-req', req);

//         if (req?.data.success) {
//             if (req?.data.info.currency === "USD") {
//                 const paypalUrl = req.data.data.links[1].href;
//                 console.log('🔗 Currency-check:', req?.data.info.currency);
//                 console.log('🔗 PayPal URL:', paypalUrl);
//                 navigation.navigate('ConsultationPaypal', { url: paypalUrl });
//                 setModalVisible(false);
//                 setLoading(false)
//             }
//             else {
//                 try {
//                     let options = {
//                         description: 'Consultation',
//                         image: 'https://i.imgur.com/3g7nmJC.jpg',
//                         currency: 'INR',
//                         key: VITE_RAZORPAY_KEY_ID,
//                         amount: req.data.data.amount,
//                         name: 'Chaudhry Nummero Privet Limited',
//                         order_id: req.data.data.id,//Replace this with an order_id created using Orders API.
//                         prefill: {
//                           email: user?.email || '',
//                           contact: user?.phone || '',
//                           name: user?.fullName || '',
//                         },
//                         theme: { color: '#53a20e' }
//                     }
//                     console.log('Opening book Razorpay...', options);
//                     // Stop loader BEFORE opening Razorpay
//                     setLoading(false);
//                     RazorpayCheckout.open(options).then(async (data) => {
//                         try {
//                             const payDone = await axios.post(BOOKAPI + 'userAppointment/book-appointment/rezorpay/success', { ...data, "destination": "MobileApp" })
//                             if (payDone.status === 200) {
//                                 // navigation.navigate('Response', { id: payDone.data.id, category: payDone.data.category });
//                                  navigation.navigate('ConsultationPaymentStatus', {
//                                     id: payDone.data.id,
//                                     category: payDone.data.category,
//                                   });
//                                   setModalVisible(false);
//                                 setLoading(false)
//                                  Alert.alert('Success', 'Payment successful 🎉');
//                             }
                            
//                         } catch (error) {
//                             setLoading(false)
//                             console.log(error)
//                         }
//                     }).catch((error) => {
//                         setLoading(false)
//                         console.log(`Error: ${error.code} | ${error.description}`);
//                     });
//                 } catch (error) {
//                     setLoading(false)
//                     console.log(error)
//                 }
//             }
//         }
//         else {
//             setLoading(false)
//             Alert.alert("Something went wrong!")
//         }
//     } catch (error) {
//         setLoading(false)
//         console.log(error)
//     }
// }

// const handlePaymentFailure = async ({
//   orderId,
//   orderAmount,
//   navigation,
//   headers,
//   code,
//   reason,
// }) => {
//   const failureUrl = BOOKAPI + 'userAppointment/book-appointment/failure'; // 🔁 change if needed

//   const payload = {
//     order_id: orderId,
//     amount: orderAmount,
//     reason: reason || 'Payment failed',
//     destination: 'MobileApp',
//   };

//   console.log('🔴 FAILURE URL:', failureUrl);
//   console.log('🔴 Payload:', payload);

//   try {
//     const res = await axios.post(failureUrl, payload, {headers});

//     console.log('🔴 FAILURE RESPONSE:', res.data);

//     navigation.navigate('ConsultAndAskPaymentFailed', {
//       failureResponse: res.data,
//     });
//   } catch (err) {
//     console.log('❌ Failure API error:', err);

//     navigation.navigate('ConsultAndAskPaymentFailed', {
//       failureResponse: null,
//     });
//   }
// };



import RazorpayCheckout from 'react-native-razorpay';
import axios from 'axios';
import { Alert, Platform } from 'react-native';
import { VITE_RAZORPAY_KEY_ID, BOOKAPI } from '@env';
import { userToken } from '../utils/userToken';

export const bookConsultationPayment = async (
  selectedDate,
  selectedSlot,
  timing,
  category,
  currentCountry,
  price,
  user,
  navigation,
  setLoading,
  setModalVisible,
) => {
  let isPaymentDone = false;

  try {
    const headers = await userToken();
    console.log('check-headers', headers);

    let req = await axios.post(
      BOOKAPI + 'userAppointment/',
      {
        number: user?.phone || '',
        country: currentCountry,
        slot: selectedSlot,
        userDate: selectedDate,
        slotTime: timing,
        totalPrice: price,
        category,
        destination: 'MobileApp',
        appointment_type_id: Platform.OS === 'ios' ? 'ios' : 'android',
      },
      { headers },
    );

    console.log('check-req-success', req.data.success);
    console.log('check-res-req', req);

    if (req?.data.success) {
      const orderId = req.data.data.id;
      const orderAmount = req.data.data.amount;

      // ─── USD → PayPal ───────────────────────────────────────────────
      if (req?.data.info.currency === 'USD') {
        const paypalUrl = req.data.data.links[1].href;
        console.log('🔗 Currency-check:', req?.data.info.currency);
        console.log('🔗 PayPal URL:', paypalUrl);
        navigation.navigate('ConsultationPaypal', { url: paypalUrl });
        setModalVisible(false);
        setLoading(false);

      // ─── INR → Razorpay ─────────────────────────────────────────────
      } else {
        try {
          let options = {
            description: 'Consultation',
            image: 'https://i.imgur.com/3g7nmJC.jpg',
            currency: 'INR',
            key: VITE_RAZORPAY_KEY_ID,
            amount: orderAmount,
            name: 'Chaudhry Nummero Privet Limited',
            order_id: orderId,
            prefill: {
              email: user?.email || '',
              contact: user?.phone || '',
              name: user?.fullName || '',
            },
            theme: { color: '#53a20e' },
          };

          console.log('🟢 Opening book Razorpay...', options);

          // Stop loader BEFORE opening Razorpay
          setLoading(false);

          RazorpayCheckout.open(options)
            // ── ✅ Payment Success ──────────────────────────────────────
            .then(async data => {
              isPaymentDone = true;

              try {
                const dataToSend = { ...data, destination: 'MobileApp' };

                const successUrl =
                  BOOKAPI +
                  'userAppointment/book-appointment/rezorpay/success';

                console.log('✅ SUCCESS URL:', successUrl);
                console.log('✅ Payload:', dataToSend);

                const payDone = await axios.post(successUrl, dataToSend);

                console.log('✅ SUCCESS RESPONSE:', payDone.data);

                if (payDone.status === 200) {
                  navigation.navigate('ConsultationPaymentStatus', {
                    id: payDone.data.id,
                    category: payDone.data.category,
                  });
                  setModalVisible(false);
                  Alert.alert('Success', 'Payment successful 🎉');
                } else {
                  // Verification returned non-200
                  await handlePaymentFailure({
                    orderId,
                    orderAmount,
                    reason: 'Verification failed',
                    navigation,
                    headers,
                  });
                }
              } catch (error) {
                console.log('❌ Success API Error:', error);

                // Server threw during verification
                await handlePaymentFailure({
                  orderId,
                  orderAmount,
                  reason: 'Server verification failed',
                  navigation,
                  headers,
                });
              } finally {
                setLoading(false);
                setModalVisible(false);
              }
            })

            // ── ❌ Payment Failed / Cancelled ───────────────────────────
            .catch(async error => {
              isPaymentDone = true;

              console.log(
                `❌ PAYMENT FAILED: ${error.code} | ${error.description}`,
              );

              setLoading(false);
              setModalVisible(false);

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
          setModalVisible(false);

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
      // Order creation failed
      setLoading(false);
      setModalVisible(false);
      Alert.alert('Something went wrong!');

      navigation.navigate('ConsultAndAskPaymentFailed', {
        failureResponse: null,
      });
    }
  } catch (error) {
    // Network / server error at order creation stage
    console.log(error);

    setLoading(false);
    setModalVisible(false);

    navigation.navigate('ConsultAndAskPaymentFailed', {
      failureResponse: null,
    });
  }
};

// ─── Shared failure handler (mirrors paySubmit's handlePaymentFailure) ────────
const handlePaymentFailure = async ({
  orderId,
  orderAmount,
  navigation,
  headers,
  code,
  reason,
}) => {
  const failureUrl =
    BOOKAPI + 'userAppointment/book-appointment/failure';

  const payload = {
    order_id: orderId,
    amount: orderAmount,
    reason: reason || 'Payment failed',
    destination: 'MobileApp',
  };

  console.log('🔴 FAILURE URL:', failureUrl);
  console.log('🔴 Payload:', payload);

  try {
    const res = await axios.post(failureUrl, payload, { headers });

    console.log('🔴 FAILURE RESPONSE:', res.data);

    navigation.navigate('ConsultAndAskPaymentFailed', {
      failureResponse: res.data,
    });
  } catch (err) {
    console.log('❌ Failure API error:', err);

    navigation.navigate('ConsultAndAskPaymentFailed', {
      failureResponse: null,
    });
  }
};