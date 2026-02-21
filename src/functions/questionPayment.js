import axios from 'axios';
import { BOOKAPI, VITE_RAZORPAY_KEY_ID } from '@env';
import AsyncStorage from '@react-native-async-storage/async-storage';
import RazorpayCheckout from 'react-native-razorpay';
import { Alert } from 'react-native';
import { userToken } from '../utils/userToken';

export const paySubmit = async (number, question_id, answer, country, userQuery,user, amount, curren, navigation, setLoading) => {
    try {
        const headers = await userToken();

        let req = await axios.post(
            BOOKAPI + 'pay/topayment',
            {
                number, question_id,
                text: answer,
                country: country,
                details: userQuery,
                amount,
                curren,
                "destination": "MobileApp",
                appointment_type_id: Platform.OS === 'ios' ? 'ios' : 'android',
                //appointment_type_id: "android"
            },
            { headers }
        )
         console.log("Req-data:", req?.data);

        if (req?.data.success) {
            if (req?.data.info.currency === "USD") {
                const paypalUrl = req.data.data.links[1].href;
                console.log('🔗 PayPal URL:', paypalUrl);
                setLoading(false)
                navigation.navigate('Paypal', { url: paypalUrl,navigation });
                // setLoading(false)
            }
            else {
                try {
                    let options = {
                        description: 'Consultation',
                        image: 'https://i.imgur.com/3g7nmJC.jpg',
                        currency: curren || 'INR', // ✅ dynamic currency
                        //currency: 'INR',
                        key: VITE_RAZORPAY_KEY_ID,
                        amount: amount,
                        //amount: req.data.data.amount,
                        name: 'Chaudhry Nummero Privet Limited',
                        order_id: req.data.data.id,//Replace this with an order_id created using Orders BOOKAPI.
                        // prefill: {
                        //     email: req.data.info.userData.userAccount.email_id,
                        //     contact: req.data.info.userData.userAccount.country_code + req.data.info.userData.userAccount.mobile_number,
                        //     name: req.data.info.userData.user.full_name
                        // },
                        prefill: {
                            email: user?.email || '',
                            contact: user?.phone || '',
                            name: user?.fullName || '',
                        },
                        theme: { color: '#53a20e' }
                    }
                    console.log("Opening Razorpay with options:", options);

                    RazorpayCheckout.open(options).then(async (data) => {
                        console.log(data)
                        try {
                            const payDone = await axios.post(BOOKAPI + 'pay/ask-question/rezorpay/success', {
                                ...data,
                                "destination": "MobileApp"
                            });
                            console.log("check-paydone-data-ask",payDone)

                            if (payDone.status === 200) {
                                navigation.navigate('AskQuesPaymentStatus', {
                                    id: payDone.data.id,
                                    category: payDone.data.category
                                });
                            }
                             Alert.alert('Success', 'Payment successful 🎉');
                        } catch (error) {
                            console.log("Success BOOKAPI Error:", error);
                        } finally {
                            setLoading(false);
                        }
                    }).catch((error) => {
                        console.log(`Payment Failed: ${error.code} | ${error.description}`);
                        setLoading(false);
                        // navigation.navigate('PaymentFailed', {
                        //     code: error.code,
                        //     description: error.description
                        // });
                    });

                    // RazorpayCheckout.open(options).then(async (data) => {
                    //     try {
                    //         const payDone = await axios.post(BOOKAPI + 'pay/ask-question/rezorpay/success', { ...data, "destination": "MobileApp" })
                    //         if (payDone.status === 200) {
                    //             navigation.navigate('Response', { id: payDone.data.id, category: payDone.data.category });
                    //             setLoading(false)
                    //         }
                    //     } catch (error) {
                    //         setLoading(false)
                    //         console.log("1", error)
                    //     }
                    // }).catch((error) => {
                    //     setLoading(false)
                    //     console.log("2", error)
                    //     // console.log(`Error: ${error.code} | ${error.description}`);
                    // });

                } catch (error) {
                    setLoading(false)
                    console.log("3", error)
                }
            }
        }
        else {
            setLoading(false)
        }
    } catch (error) {
        setLoading(false)
        console.log(error)
    }
}