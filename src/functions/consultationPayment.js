import RazorpayCheckout from 'react-native-razorpay';
import axios from 'axios';
import { Alert, Platform } from 'react-native';
import { API, VITE_RAZORPAY_KEY_ID, BOOKAPI } from '@env';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { userToken } from '../utils/userToken';

export const bookConsultationPayment = async (selectedDate, selectedSlot, timing, category, currentCountry, price,user, navigation, setLoading, setModalVisible,) => {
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
                "destination": "MobileApp",
                appointment_type_id: "android"
                // appointment_type_id: Platform.OS === 'ios' ? 'ios' : 'android',
            },
            { headers }
        );

        console.log('check-req-success', req.data.success);
        console.log('check-res-req', req);

        if (req?.data.success) {
            if (req?.data.info.currency === "USD") {
                const paypalUrl = req.data.data.links[1].href;
                console.log('🔗 Currency-check:', req?.data.info.currency);
                console.log('🔗 PayPal URL:', paypalUrl);
                navigation.navigate('ConsultationPaypal', { url: paypalUrl });
                setModalVisible(false);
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
                          email: user?.email || '',
                          contact: user?.phone || '',
                          name: user?.fullName || '',
                        },
                        theme: { color: '#53a20e' }
                    }
                    console.log('Opening book Razorpay...', options);
                    // Stop loader BEFORE opening Razorpay
                    setLoading(false);
                    RazorpayCheckout.open(options).then(async (data) => {
                        try {
                            const payDone = await axios.post(BOOKAPI + 'userAppointment/book-appointment/rezorpay/success', { ...data, "destination": "MobileApp" })
                            if (payDone.status === 200) {
                                // navigation.navigate('Response', { id: payDone.data.id, category: payDone.data.category });
                                 navigation.navigate('ConsultationPaymentStatus', {
                                    id: payDone.data.id,
                                    category: payDone.data.category,
                                  });
                                  setModalVisible(false);
                                setLoading(false)
                            }
                             Alert.alert('Success', 'Payment successful 🎉');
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

// export const bookConsultationPayment = async (
//   selectedDate,
//   selectedSlot,
//   timing,
//   category,
//   currentCountry,
//   price,
//   user,
//   navigation,
//   setLoading,
//   setModalVisible,
// ) => {
//   try {
//     const headers = await userToken();
//     console.log('check-headers', headers);

//     let req = await axios.post(
//       BOOKAPI + 'userAppointment/',
//       {
//         number: user?.phone || '',
//         country: currentCountry,
//         slot: selectedSlot,
//         userDate: selectedDate,
//         slotTime: timing,
//         totalPrice: price,
//         category,
//         "destination": 'MobileApp',
//         //appointment_type_id:'android',
//         appointment_type_id: Platform.OS === 'ios' ? 'ios' : 'android',
//       },
//       { headers },
//     );

//     console.log('check-req-success', req.data.success);
//     console.log('check-res-req', req);

//     // if (req?.data.success) {
//       // if (req?.data.info.currency === "USD") {
//       //     const paypalUrl = req.data.data.links[1].href;
//       //     navigation.navigate('Paypal', { url: paypalUrl });
//       //     setLoading(false)
//       // }
//       // else {
//       // try {
//       //  if (!req?.data?.success) {
//       //     setLoading(false);
//       //     return Alert.alert("Unable to create order.");
//       //     }
//     //setModalVisible(false);
//     //   setLoading(true);
//       try {
//         let options = {
//           description: 'Consultation',
//           image: 'https://i.imgur.com/3g7nmJC.jpg',
//           // currency: 'INR',
//           currency: req.data?.data?.currency || 'INR',
//           key: VITE_RAZORPAY_KEY_ID,
//           amount: req.data?.data?.amount,
//           name: 'Chaudhry Nummero Privet Limited',
//           order_id: req.data?.data?.id, //Replace this with an order_id created using Orders API.
//           prefill: {
//             email: user?.email || '',
//             contact: user?.phone || '',
//             name: user?.fullName || '',
//           },
//           theme: { color: '#53a20e' },
//         };
//         console.log('Opening book Razorpay...', options);

//         // const razorpayResponse = await RazorpayCheckout.open(options);

//         // // ✅ Keep loader ON while verifying
//         // console.log('Razorpay Success Response:', razorpayResponse);
//         RazorpayCheckout.open(options)
//           .then(async data => {
//             console.log(data);

//             const payDone = await axios.post(
//               BOOKAPI + 'userAppointment/book-appointment/rezorpay/success',
//               { ...data, "destination": 'MobileApp' },
//              // { headers }, // ✅ IMPORTANT (you missed this earlier)
//             );

//             console.log('Payment verification response:', payDone);

//             if (payDone.status === 200) {
//               //setLoading(false);
//               navigation.navigate('ConsultationPaymentStatus', {
//                 id: payDone.data.id,
//                 category: payDone.data.category,
//               });
//               setModalVisible(false);
//             }
//             Alert.alert('Success', 'Payment successful 🎉');
//           })
//           .catch(error => {
//             console.log(`Payment Failed: ${error.code} | ${error.description}`);
//             setLoading(false);
//           });
//       } catch (error) {
//         setLoading(false);
//         console.log('3', error);
//       }
//     //}
//   } catch (error) {
//     setLoading(false);
//     console.log('Payment Error:', error?.response?.data || error);
//     const errorMessage =
//     error?.response?.data?.message ||
//     error?.response?.data?.error ||
//     error?.message ||
//     'Something went wrong during payment. Please try again.';

//     Alert.alert('Payment Failed', errorMessage);
//   }
// };
