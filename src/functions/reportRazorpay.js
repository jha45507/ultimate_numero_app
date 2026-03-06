import axios from 'axios';
import { BOOKAPI, VITE_RAZORPAY_KEY_ID } from '@env';
import RazorpayCheckout from 'react-native-razorpay';
import { Alert } from 'react-native';

export const reportRazorpay = async (details, navigation) => {
    try {
        if (details?.data.success === true) {
            if (details?.data.data.currency === "USD") {
                const paypalUrl = details.data.data.links[1].href;
                navigation.navigate('ConsultationReportPaypal', { url: paypalUrl });
                setLoading(false)
            }
            else {
                try {
                    let options = {
                        description: 'Requesting Report by user',
                        image: 'https://i.imgur.com/3g7nmJC.jpg',
                        currency: 'INR',
                        key: VITE_RAZORPAY_KEY_ID,
                        amount: details.data.data.amount,
                        name: 'Chaudhry Nummero Privet Limited',
                        order_id: details.data.data.order_id,//Replace this with an order_id created using Orders BOOKAPI.
                        prefill: {
                            email: details.data.data.report.email,
                            contact: details.data.data.report.number,
                            name: details.data.data.report.name,
                        },
                        theme: { color: '#53a20e' }
                    }
                    RazorpayCheckout.open(options).then(async (data) => {
                        try {
                            const payDone = await axios.post(BOOKAPI + 'report/consultation/rezorpay/success', { ...data, "destination": "MobileApp" })
                            if (payDone.status === 200) {
                                navigation.navigate('ConsultationReportPayStatus', { id: payDone.data.id, category: payDone.data.category });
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