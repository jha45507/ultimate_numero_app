import React, { useEffect, useState,useCallback } from 'react';
import { Image, StyleSheet, TouchableOpacity, View ,ScrollView,Text, SafeAreaView, ActivityIndicator,Alert} from 'react-native';
import { moderateScale, ms, scale } from 'react-native-size-matters';
// import Wrapper from '../Wrapper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { fs } from '../../common/fontSize';
import { Colors } from '../../common/color';
import { H2, Para, SmallPara } from '../../common/TestTag';
import Wrap from '../Wrap';
import NewWrap from '../NewWrap';
import { PremiumText } from '../../common/input';
import { BOOKAPI } from '@env';
import CountryModal from './common/countryModal';
import LinearGradient from 'react-native-linear-gradient';
import CommonBox from '../../common/commonBox';
import Wrapper from '../Wrapper';
import GradientInfoBox from '../../common/gradientInfoBox';
import Icon from '../../common/icons';
import { useFocusEffect } from '@react-navigation/native';

const AskYourQuestion = ({navigation }) => {
    const [data, setData] = useState([]);
    const [activeIndex, setActiveIndex] = useState(null);
    const [loading, setLoading] = useState(true);

    // useEffect(() => {
    //     const getuserData = async () => {
    //         const storedNumber = await AsyncStorage.getItem('number');
    //         // const token = await AsyncStorage.getItem('token');
    //         const token = await AsyncStorage.getItem('token');
    //         const headers = {
    //             'Content-Type': 'application/json',
    //             Authorization: `Bearer ${token}`,
    //             Accept: '*/*',
    //         };
    //         const res = await axios.get(`${BOOKAPI}websiteuser/${storedNumber}`, {
    //             headers,
    //         });
    //         if (res?.data.success === true) {
    //             setUser(res.data);
    //         }
    //     };
    //     getuserData();
    // }, []);
    async function getData() {
        try {
            setLoading(true);
            let req = await axios.get(`${BOOKAPI}ask`);
            if ((req.data.success)) {
                setData(req.data.data);
            }
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getData();
    }, []);

    const toggleFAQ = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <Wrapper>
            <PremiumText text={`Ask Your Question and get Personalized Answer from Dr. J C Chaudhry`}/>
        {/* //  <NewWrap heading="Ask Your Question and get Personalized Answer from Dr. J C Chaudhry"> */}
            <PremiumText style={{marginVertical:moderateScale(0)}} text="Want to know if your name restonates well with you date of birth or should you buy a new house you are palnning to or which dates of the year 2021 will prove to be lucky for you? Ask question & personlized answer from Mr. JC Chaudhry" />
            {/* <Text style={{ textAlign: 'center', marginVertical: 20, fontSize: fs.sm, fontFamily: 'Poppins-Medium', color: Colors.gray }}>Tap on a category beloe to explore question you can ask</Text> */}
            <H2 text="Tap on a category below to explore question you can ask" style={{textAlign:'center',paddingTop:moderateScale(0)}} />
            <View style={{textAlign:'center',paddingTop:moderateScale(20)}}>
            {loading ? (
                    <View style={{ paddingVertical: moderateScale(40) }}>
                        <ActivityIndicator size="large" color={Colors.primary} />
                    </View>
                ) :  data.length === 0 ? (
                    <Text style={{ textAlign: 'center', marginTop: 20 }}>
                        No Questions Available
                    </Text>        
                ) : (
                data.map((faq, index) => (
                    <FA
                        key={index}
                        image={faq.catImage}
                        question={faq.question}
                        category={faq.category}
                        faq={faq.faqInput}
                        showAns={activeIndex === index}
                        index={index}
                        toggleFAQ={toggleFAQ}
                        navigation={navigation}
                    />
                ))
                )}

                </View>
        {/* // </NewWrap> */}
        </Wrapper>
    );
};

export default AskYourQuestion;

function FA({ image, question, category, faq, showAns, index, toggleFAQ, navigation }) {
    const [modalVisible2, setModalVisible2] = useState(false);
    const [selectedCountry, setSelectedCountry] = useState('');
    const [id, setId] = useState('');
    
    useFocusEffect(
        useCallback(() => {
            // Reset every time screen comes into focus
            setSelectedCountry('');
            setId('');
            setModalVisible2(false);
        }, [])
    );


    const askPay = (questionId) => {
        setModalVisible2(true);
        setId(questionId)
    };

    // const result1 = () => {
    //     navigation.navigate('ReviewYourQuestion', { id: id, country: selectedCountry })
    // };
    const result1 = () => {
        if (!selectedCountry || selectedCountry.trim() === '') {
            Alert.alert(
                "Country Required",
                "Please select your country before proceeding.",
                [{ text: "OK" }]
            );
            return;
        }

        setModalVisible2(false); // close modal
        navigation.navigate('ReviewYourQuestion', {id: id,country: selectedCountry,});
    };


    return (
        <>
            <CommonBox>
                <TouchableOpacity activeOpacity={0.8} onPress={() => toggleFAQ(index)} style={styles.row}>
                    <Image
                        source={{ uri: `https://newcnpl.s3.ap-south-1.amazonaws.com/public/jccms/ask/${image}` }}
                        style={styles.image}
                    />
                    <View style={styles.textWrapper}>
                        <H2 text={category} style={{fontSize:scale(12)}} />
                        <SmallPara text={question} />
                    </View>
                    {/* <Text style={styles.toggleIcon}>{showAns ? '_' : '+'}</Text> */}
                    <Icon name={showAns ? 'chevron-up' : 'chevron-down'} size={24} color={Colors.primary} type={"Feather"}/>
                </TouchableOpacity>

                {showAns && (
                    <View style={styles.faqAnswers}>
                        {faq.map((ele, i) => (
                            <PremiumText key={i} onPress={() => askPay(ele._id)} text={ele.answer} textStyle={{fontSize: ms(12),padding: ms(10)}} containerStyle={{ marginBottom: ms(10),}}/>
                            // <TouchableOpacity activeOpacity={0.8} key={i} style={styles.answerBox} onPress={() => askPay(ele._id)}>
                            //      <LinearGradient 
                            //         colors={[Colors.primary, Colors.secondary,]} 
                            //         start={{ x: 0, y: 0 }}
                            //         end={{ x: 1, y: 0 }}
                            //         style={{borderRadius: 5}}
                            //     >
                            //         <Text style={{ color: 'white', fontFamily: 'Poppins-Regular', fontSize:fs.s,padding:10 }}>{ele.answer}</Text>
                            //     </LinearGradient>
                            // </TouchableOpacity>
                         
                        ))}
                    </View>
                )}
            </CommonBox>

            <CountryModal
                modalVisible2={modalVisible2}
                result1={result1}
                selectedCountry={selectedCountry}
                setModalVisible2={setModalVisible2}
                setSelectedCountry={setSelectedCountry}
            />
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 10,
        padding: 10,
        backgroundColor: '#fff',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    image: {
        width: ms(50),
        height: ms(50),
        resizeMode: 'contain',
        marginRight: 10,
    },
    textWrapper: {
        flex: 1,
    },
    toggleIcon: {
        fontSize: fs.l,
        color: Colors.primary,
        fontWeight: '600',
    },
    faqAnswers: {
        marginTop: 10,
    },
    answerBox: {
        //backgroundColor: Colors.orange,
        borderRadius: 5,
        paddingTop: 10,
        backgroundColor: '#fff',
        overflow: 'hidden',
    },
    modalContent: {
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 10,
    },
});