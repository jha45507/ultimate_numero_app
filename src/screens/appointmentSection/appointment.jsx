import React, { useEffect, useState } from 'react';
import { Image, StyleSheet, TouchableOpacity, View ,ScrollView,Text, SafeAreaView} from 'react-native';
import { ms } from 'react-native-size-matters';
import { H2, Para, SmallPara } from '../../common/TestTag';
import { Appoinment } from '../../common/images';
import { fs } from '../../common/fontSize';
import { Colors } from '../../common/color';
import Wrapper from '../Wrapper';
import AppointmentCard from './common/appointmentCard';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { selectUser } from '../../store/userSlice';

const BookAppointment = ({navigation }) => {
    const [user, setUser] = useState('');
    const countryCode = user?.user?.country === 'India' ? 'IN' : 'AE';
    const userData = useSelector(selectUser);

    useEffect(() => {
        const getuserData = async () => {
            // const storedNumber = await AsyncStorage.getItem('number');
             const storedNumber = userData?.phone || '';
            // const token = await AsyncStorage.getItem('token');
            const token = await AsyncStorage.getItem('token');
            const headers = {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
                Accept: '*/*',
            };
            const res = await axios.get(`${BOOKAPI}websiteuser/${storedNumber}`, {
                headers,
            });
            if (res?.data.success === true) {
                setUser(res.data);
            }
        };
        getuserData();
    }, []);

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.bannerContainer}>
                <Image
                source={require('../../../assets/images/png/banner_apnt.webp')}
                style={styles.bannerImage}
                resizeMode="cover"
                />
                <Text style={styles.bannerText}>Appointment with</Text>
                <Text style={styles.bannerText1}>Dr. J C Chaudhry</Text>
            </View>

            <H2 text="Book An Appointment" style={{color:Colors.text,paddingHorizontal:15,paddingVertical:15,}} />
           
                <Wrapper backgroundColor={Colors.white}  >
                   {[
                        {
                            text: 'Face To Face Consultation (1hr.)',
                            timing: '60 Minutes',
                        },
                        {
                            text: 'Face To Face Consultation (30 min.)',
                            timing: '30 Minutes',
                        },
                        {
                            text: 'Online Consultation (1 hr.)',
                            timing: '60 Minutes',
                        },
                        {
                            text: 'Online Consultation (30 min.)',
                            timing: '30 Minutes',
                        },
                        // {
                        //     text: 'Online Consultation (15 min.)',
                        //     timing: '15 Minutes',
                        // },
                    ].map((item, index) => (
                        <AppointmentCard
                            key={index}
                            text={item.text}
                            text1="- Online/Face to Face Meeting."
                            text2="- You can ask about family, business, etc."
                            category={item.text.includes('Face') ? 'Face To Face' : 'Online'}
                            timing={item.timing}
                            country={countryCode}
                            navigation={navigation}
                        />
                    ))}

                </Wrapper>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
     bannerContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    bannerImage: {
        width: '100%',
        height: ms(200),
    },
    bannerText: {
        position: 'absolute',
        top: ms(80),
        left: ms(20),
        width: ms(250),
        fontSize: fs.es,
        color: 'white',
    },
    bannerText1: {
        position: 'absolute',
        top: ms(100),
        left: ms(20),
        width: ms(250),
        fontSize: fs.s,
        color: 'white',
    },
});

export default BookAppointment;