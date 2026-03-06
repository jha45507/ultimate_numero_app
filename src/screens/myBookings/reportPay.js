import React, { useEffect, useState } from 'react';
import { Text, View, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { BOOKAPI } from '@env';
import { fs } from '../../common/fontSize';
import Wrapper from '../Wrapper';
import { Button } from '../../common/input';
import { ms } from 'react-native-size-matters';
import { reportRazorpay } from '../../functions/reportRazorpay';


const ReportPay = ({ navigation, route }) => {
    const id = route?.params?.Report;
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);

    const amount = data?.country === "India" ? "20000" : "234";
    const currency = data?.country === "India" ? "INR" : "USD";

    // const amount = "234";
    // const currency = "USD";

    const getAuthHeaders = async () => {
        try {
            const token = await AsyncStorage.getItem('token');
            if (!token) {
                Alert.alert('Authentication Error', 'Please log in again.');
                navigation.navigate('Login');
                return null;
            }
            return {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
                Accept: '*/*',
            };
        } catch (error) {
            console.log('Token fetch error:', error);
            return null;
        }
    };

    const submit = async () => {
        if (!data?._id) {
            Alert.alert('Error', 'No report data found.');
            return;
        }

        try {
            const headers = await getAuthHeaders();
            if (!headers) return;
            const param = { currency, id: data._id, amount, destination: "app" };
            const details = await axios.post(`${BOOKAPI}report/pay/`, param, { headers });
            reportRazorpay(details, navigation);
        } catch (error) {
            console.log("error", error)
            console.log('Payment error:', error?.details?.data || error.message);
            Alert.alert('Payment Error', 'Unable to process payment. Try again later.');
        }
    };

    const fetchReportData = async () => {
        setLoading(true);
        try {
            const headers = await getAuthHeaders();
            if (!headers) return;

            const response = await axios.get(`${BOOKAPI}report/get/${id}`, { headers });
            setData(response.data.data);
        } catch (error) {
            console.log('Fetch error:', error?.response?.data || error.message);
            Alert.alert('Fetch Error', 'Could not load report data.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReportData(id);
    }, [id]);

    return (
        <Wrapper>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', backgroundColor: 'white', padding: 25, elevation: 5 }}>
                <View>
                    <Text style={styles.textLabel}>Name</Text>
                    <Text style={styles.textLabel}>Email</Text>
                    <Text style={styles.textLabel}>Mobile Number</Text>
                    <Text style={styles.textLabel}>Amount</Text>
                </View>

                <View>
                    <Text style={styles.textValue}>: {data?.name || '-'}</Text>
                    <Text style={styles.textValue}>: {data?.email || '-'}</Text>
                    <Text style={styles.textValue}>: {data?.number || '-'}</Text>
                    <Text style={styles.textValue}>: {data?.country === "India" ? "20,000 INR" : "234 USD"}</Text>
                </View>
            </View>

            <Button text="MAKE PAYMENT" onPress={submit} disabled={loading || !data} />
        </Wrapper>
    );
};

const styles = {
    textLabel: {
        marginTop: ms(10),
        fontSize: fs.m,
        fontWeight: '600',
    },
    textValue: {
        marginTop: ms(10),
        fontSize: fs.m,
        fontWeight: '600',
    },
};

export default ReportPay;