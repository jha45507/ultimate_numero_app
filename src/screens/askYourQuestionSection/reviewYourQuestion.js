import { Image, StyleSheet, Text, View, FlatList, } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
// import { Button, Heading, InputText, Loading, } from '../common/Tags';
// import { manoj, siddhant, harish } from '../common/Images';
// import { Colors } from '../common/Colors';
import axios from 'axios';
import { BOOKAPI } from '@env';
import AsyncStorage from '@react-native-async-storage/async-storage';
// import Wrap from '../components/Wrap';
// import { paySubmit } from '../fuctions/QuestionPayment';
// import { Para, SmallPara } from '../common/TypesOfText';
import { moderateScale, ms, scale, verticalScale, } from 'react-native-size-matters';
import NewWrap from '../NewWrap';
import { H2, Para, SmallPara } from '../../common/TestTag';
import { Button, Loading } from '../../common/input';
import { fs } from '../../common/fontSize';
import { Colors } from '../../common/color';
import { harish, manoj, siddhant } from '../../common/images';
import { selectUser } from '../../store/userSlice';
import { useSelector } from 'react-redux';
import Wrapper from '../Wrapper';
import CommonBox from '../../common/commonBox';
import { Number_Input } from '../../common/Number_Input';
import CommonCard from '../../common/commonCard';
import GradientButton from '../../common/gradientBtn';
import { paySubmit } from '../../functions/questionPayment';
import { userToken } from '../../utils/userToken';
// import { fontSize } from '../common/FontSize';

const ReviewYourQuestion = ({ navigation, route }) => {
    const [loading, setLoading] = useState(false);
    const [answer, setAnswer] = useState('');
    const [userQuery, setUserQuery] = useState('');
    const [errorUserQuery, setErrorUserQuery] = useState('')
    const userQueryRef = useRef(null);
    // const [user, setUser] = useState(null);
    const [currency, setCurrency] = useState(null);
    const question_id = route?.params?.id;
    const country = route?.params?.country;

    const user = useSelector(selectUser);
    console.log('check-question-id:', question_id);
    console.log('check-country:', country);

    //console.log('check user in review question', user)

    const getAuthHeaders = async () => {
        const token = await AsyncStorage.getItem('token');
        return {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
            Accept: '*/*',
        };
    };

    const getAnswer = async () => {
        try {
            const headers = await userToken();
            //const headers = await getAuthHeaders();
            //console.log('🔑 TOKEN HEADERS:', headers);
            const res = await axios.get(`${BOOKAPI}ask/getans/${question_id}`,{ headers, });
            console.log('get answer response:', res.data);
            if (res?.data?.success) {
                setAnswer(res.data.data.answer);
            }
        } catch (err) {
            console.log('Failed to fetch answer:', err);
        }
    };

    const getCurrencyDetails = async () => {
        try {
            // const headers = await getAuthHeaders();
            const headers = await userToken();
            console.log('🔑 TOKEN HEADERS:', headers);
            const currencyCode = country === 'IN' ? 'INR' : 'USD';
            console.log('🌍 Fetching currency details for:', currencyCode);
            const res = await axios.get(`${BOOKAPI}askpayment/${currencyCode}`);
            console.log('Currency details response:', res.data);

            if (res?.data?.success) {
                setCurrency(res.data.data[0]);
            }
        } catch (err) {
            console.log('Error fetching currency:', err);
        }
    };

    // const getUserData = async () => {
    //     try {
    //         const number = await AsyncStorage.getItem('number');
    //         if (!number) return;
    //         const headers = await getAuthHeaders();
    //         const res = await axios.get(`${BOOKAPI}websiteuser/${number}`, { headers });
    //         if (res?.data?.success) {
    //             const userData = res.data;
    //             setUser(userData);
    //         }
    //     } catch (error) {
    //         console.log('Error fetching user data:', error);
    //     }
    // };

    const handlePayment = async () => {
        try {
            const number = await AsyncStorage.getItem('number');
           //if (!number) return navigation.navigate('Login');
            setLoading(true);
            const amount = currency?.askPrice;
            const curren = currency?.askCurrency;
            await paySubmit(number, question_id, answer, country, userQuery,user, amount, curren, navigation, setLoading);
            // navigation.navigate('AskQuesPaymentStatus', {
            //     question_id,
            //     country,
            //     userQuery,
            //     answer,
            // });
        } catch (err) {
            console.log(err);
            setLoading(false);
        }
    };

    const testimonials = [
        {
            image: manoj,
            name: 'Mr. Manoj Kumar',
            text: 'We had no baby for more than 5 years of marriage. After consulting Dr. J C Chaudhry and following his advice, we got the positive results. We were blessed with a baby boy.',
        },
        {
            image: siddhant,
            name: 'Mr. Siddhant Sahib Ji',
            text: 'We changed our company name to BKT Media Pvt. Ltd. as per the advice of Sir Dr. J C Chaudhry. Our speed changed and by the God’s grace even after COVID period, we got more work and success.',
        },
        {
            image: harish,
            name: 'Mr. Harish Gulati',
            text: 'My daughter was suffering from Brain Meningitis. When Chaudhry Ji checked her name and date of birth, he suggested a new name for her which brought a lot of improvements in her health.',
        },
    ];

    const renderItem = ({ item }) => (
        <CommonCard containerStyle={styles.testimonialRow} backgroundColor={Colors.bgGray100}>
            <Image style={styles.testimonialImage} source={item.image}  />
            <View style={styles.testimonialText}>
                 <H2 text={item.name} />
                <Para style={{marginVertical:moderateScale(5)}} text={item.text} />
            </View>
        </CommonCard>
    );

    const dob = user?.userDetails?.dob?.split('T')[0];
    const [year, month, day] = dob?.split('-') || [];

    const price = country === 'IN' ? 'INR 15000/-' : 'USD 200/-'

    useEffect(() => {
        getAnswer()
        //getUserData()
        getCurrencyDetails()
    }, [])

    return (
        <Wrapper>
           
            <CommonBox heading={'Your Details'} containerStyle={{marginTop: ms(0),}}>

              <View style={styles.row}>
                <Text style={styles.label}>Name</Text>
                <Text style={styles.value}>{user?.fullName || 'N/A'}</Text>
              </View>

              <View style={styles.row}>
                <Text style={styles.label}>Mobile Number</Text>
                <Text style={styles.value}>{user?.phone || 'N/A'}</Text>
              </View>

              <View style={styles.row}>
                <Text style={styles.label}>Email Address</Text>
                <Text style={styles.value}>{user?.email || 'N/A'}</Text>
              </View>

              <View style={styles.row}>
                <Text style={styles.label}>Date of Birth</Text>
                <Text style={styles.value}>{`${day}-${month}-${year}`}</Text>
              </View>

              {/* <View style={styles.row}>
                <Text style={styles.label}>Time of Birth</Text>
                <Text style={styles.value}>{user?.userDetails?.timeOfBirth || 'N/A'}</Text>
              </View>

              <View style={styles.row}>
                <Text style={styles.label}>Place of Birth</Text>
                <Text style={styles.value}>{user?.userDetails?.placeOfBirth || 'N/A'}</Text>
              </View> */}

            </CommonBox>
            
            <View style={{marginTop:20}}></View>
                <Number_Input
                    label="Describe your problems/issues in detail (Optional)"
                    placeholder="Enter your query in detail"
                    type="multiline"
                    error={errorUserQuery}
                    onChangeNumber={setUserQuery}
                    value={userQuery}
                    ref={userQueryRef}
                />
            <View style={{marginTop:80}}></View>

            <CommonCard text={answer} backgroundColor={Colors.textPurple900} textColor={Colors.white} textStyle={{fontSize:scale(12)}}></CommonCard>
            
            <CommonCard text={`Price : ${price}`}>
                <Para text={`After making the payment, your question will be answered by Dr. J C Chaudhry within 7 working days.`}/>
                {loading ? <Loading/> : <Button text="MAKE ONLINE PAYMENT" onPress={handlePayment} containerStyle={{marginTop: ms(0),}}/>}
            </CommonCard>

            <CommonBox titleStyle={{marginBottom: ms(0),}} heading={`Numerology Helped Many – Know How`}>
            <FlatList
                data={testimonials}
                keyExtractor={(item, index) => index.toString()}
                renderItem={renderItem}
                contentContainerStyle={styles.testimonialContainer}
                scrollEnabled={false}
            />
            </CommonBox>

            {/* <View style={styles.answerBox}>
                <Text style={styles.answerText}>{answer}</Text>
            </View> */}

            {/* <View style={styles.paymentBox}>
                <Text style={styles.priceText}>Price : {price}</Text>
                <SmallPara text="After making the payment, your question will be answered by Dr. J C Chaudhry within 7 working days." />
                {loading ? <Loading /> : <Button text="MAKE ONLINE PAYMENT" onPress={handlePayment} />}
            </View> */}
            

            {/* <H2 text="Numerology Helped Many – Know How" /> */}
            {/* <FlatList
                data={testimonials}
                keyExtractor={(item, index) => index.toString()}
                renderItem={renderItem}
                contentContainerStyle={styles.testimonialContainer}
                scrollEnabled={false}
            /> */}
        </Wrapper>
    )
}

export default ReviewYourQuestion

const styles = StyleSheet.create({
    paymentBox: {
        elevation: 4,
        backgroundColor: 'white',
        padding: ms(10),
        borderRadius: 5,
        marginVertical: verticalScale(20),
    },
    priceText: {
        textAlign: 'center',
        fontSize: fs.sm,
        fontFamily: 'Poppins-Medium',
        color: Colors.orange,
        marginBottom: verticalScale(5),
    },
    testimonialContainer: {
        marginVertical: verticalScale(20),
    },
    answerBox: {
        backgroundColor: Colors.theme,
        padding: moderateScale(15),
        borderRadius: moderateScale(10),
        marginVertical: verticalScale(15),
    },
    answerText: {
        fontSize: fs.es,
        fontWeight: '500',
        color: 'white',
        textAlign: 'justify',
        fontFamily: 'Poppins-Regular',
    },
    // label: {
    //     fontSize: fs.s,
    //     fontWeight: '600',
    //     color: Colors.theme,
    //     marginVertical: verticalScale(3),
    // },
    text: {
        fontSize: fs.s,
        fontWeight: '900',
        color: Colors.purple,
        marginVertical: verticalScale(3),
    },
    text1: {
        fontSize: fs.s,
        fontWeight: '500',
        color: Colors.purple,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: verticalScale(15),
        gap: scale(15),
    },
    detailValues: {
        flex: 1,
    },
    testimonialRow: {
        flexDirection: 'row',
        marginTop: moderateScale(10),
        //marginBottom: verticalScale(15),
    },
    testimonialImage: {
        width: scale(70),
        height: scale(70),
        borderRadius: moderateScale(10),
    },
    testimonialText: {
        flex: 1,
        paddingLeft: scale(10),
        justifyContent: 'center',
        fontFamily: 'Poppins-Regular',
    },
    name: {
        fontSize: fs.sm,
        //marginBottom: verticalScale(5),
        fontFamily: 'Poppins-Medium',
    },
    row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f1f1',
  },
  label: {
    fontSize: 13,
    fontWeight: '500',
    color: '#6b7280', // gray-600
  },
  value: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.text,
  },
});