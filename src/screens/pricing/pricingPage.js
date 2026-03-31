import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
  //ScrollView,
} from 'react-native';
import { useSelector } from 'react-redux';
import PricingCard from './pricingCard';
import { API } from '@env';
import { createOrderAndMakePayment } from '../../functions/Payment';
import { H2, Para } from '../../common/TestTag';
import axios from 'axios';
import { userToken } from '../../utils/userToken';
import { selectUser } from '../../store/userSlice';
import { Colors } from '../../common/color';


const PricingPage = ({navigation}) => {
  const user = useSelector(selectUser);
  const [plans, setPlans] = useState([]);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

const fetchPaymentData = async () => {
  try {
    setIsLoading(true); // START LOADER
    const headers = await userToken();
    console.log('🔑 TOKEN HEADERS:', headers);
    const response = await axios.get(API + 'subscription-plans', {headers});

    if (response.data?.success) {
      setPlans(response.data.data.plans || []);
    } else {
      setPlans([]);
    }
  } catch (error) {
    console.error(
      'Error fetching career data:',
      error.response?.data || error.message
    );
    setPlans([]);
  } finally {
    setIsLoading(false); // STOP LOADER
  }
};

useEffect(() => {
  fetchPaymentData();
}, []);



  const formatDuration = (durationDays) => {
    if (durationDays === 30) return 'per month';
    if (durationDays === 90) return 'for 3 months';
    if (durationDays === 365) return 'per year';
    return `for ${durationDays} days`;
  };

  const calculateDiscount = (original, current) => {
    if (!original || !current) return null;
    const discount = Math.round(((original - current) / original) * 100);
    return discount > 0 ? `${discount}% OFF` : null;
  };

  const getColorScheme = (planName, isPopular) => {
    if (isPopular) return '#4f46e5';

    const name = planName.toLowerCase();
    if (name.includes('monthly')) return '#374151';
    if (name.includes('year')) return '#f59e0b';
    return '#7c3aed';
  };

  const isIndian = String(user?.countryCode) === '91';
  const currency = isIndian ? 'INR' : 'USD';
  const currencySymbol = isIndian ? '₹' : '$';

  // const transformedPlans = plans.map((plan) => ({
  //   title: plan.name,
  //   price: `₹${plan.price?.INR}`,
  //   originalPrice: plan.originalPrice?.INR
  //     ? `₹${plan.originalPrice.INR}`
  //     : null,
  //   discount: calculateDiscount(plan.originalPrice?.INR, plan.price?.INR),
  //   duration: formatDuration(plan.durationDays),
  //   features: plan.features || [],
  //   popular: plan.isPopular || false,
  //   color: getColorScheme(plan.name, plan.isPopular),
  //   planId: plan._id,
  // }));
   const transformedPlans = plans.map(plan => ({
        title: plan.name,
        price: `${currencySymbol}${plan.price?.[currency]}`,
        originalPrice: plan.originalPrice?.[currency] ? `${currencySymbol}${plan.originalPrice[currency]}` : null,
        discount: calculateDiscount(plan.originalPrice?.[currency], plan.price?.[currency]),
        duration: formatDuration(plan.durationDays),
        features: plan.features || [],
        popular: plan.isPopular || false,
        color: getColorScheme(plan.name, plan.isPopular),
        planId: plan._id
    }));

  const handlePayment = async (planId) => {
    try {
      setPaymentLoading(planId);
      const selectedPlan = plans.find((p) => p._id === planId);

      if (!selectedPlan) {
        Alert.alert('Error', 'Selected plan not found.');
        return;
      }

      if (!user?._id) {
        Alert.alert('Login Required', 'Please login to continue.');
        navigation.navigate('Login');
        return;
      }

      if (user.activeSubscription) {
        Alert.alert(
          'Subscription Active',
          'You already have an active subscription.'
        );
        //navigation.navigate('SubscriptionStatus');
        return;
      }

      //setPaymentLoading(true);

      const paymentData = {
        //amount: selectedPlan.price.INR,
        amount: selectedPlan.price[currency],
        notes: ['subscription'],
        platform: "mobile",
      };

      const userData = {
        userInputs: {},
        planId: selectedPlan._id,
      };

      // const callbackUrl = API + `subscriptions/verify-payment`;
      // console.log('check-callback',callbackUrl)

      await createOrderAndMakePayment(
        paymentData,
        userData,
        user,
        //callbackUrl,
        "subscription",
        navigation,
      );
    } catch (err) {
      console.log(err);
      Alert.alert('Payment Error', 'Please try again.');
    } finally {
      setPaymentLoading(null);
     // setPaymentLoading(false);
    }
  };

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

//   if (error) {
//     return (
//       <View style={styles.center}>
//         <Text style={styles.errorText}>
//           Failed to load pricing plans.
//         </Text>
//         <TouchableOpacity onPress={() => navigation.replace('Pricing')}>
//           <Text style={styles.retryBtn}>Retry</Text>
//         </TouchableOpacity>
//       </View>
//     );
//   }

return (
  <FlatList
    style={styles.container}
    data={transformedPlans}
    keyExtractor={(item) => item.planId}
    renderItem={({ item }) => <PricingCard {...item}
    handlePayment={handlePayment}
    loading={paymentLoading === item.planId}
    //loading={paymentLoading}
    />
    }
    contentContainerStyle={{ paddingBottom: 40 }}

    ListHeaderComponent={
      <>
        <H2 text="Pricing Plans" />
        <Para text="Choose the perfect plan for your numerology journey" />
      </>
    }

    ListFooterComponent={
      <View style={styles.footer}>
        <Text style={styles.footerTitle}>Still have questions?</Text>
        <Text style={styles.footerDesc}>
          Contact our support team for more information.
        </Text>

        <TouchableOpacity activeOpacity={0.8} style={styles.contactBtn} onPress={()=> navigation.navigate("ContactUs")}>
          <Text style={styles.contactText}>Contact Us</Text>
        </TouchableOpacity>
      </View>
    }
  />
);


};

export default PricingPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    color:Colors.primary,
  },
  errorText: {
    color: 'red',
    marginBottom: 12,
  },
  retryBtn: {
    color: '#2563eb',
    fontWeight: 'bold',
  },
  footer: {
    //marginTop: 40,
    alignItems: 'center',
  },
  footerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  footerDesc: {
    color: '#6b7280',
    textAlign: 'center',
    marginVertical: 10,
  },
  contactBtn: {
    backgroundColor: '#4f46e5',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom:30
  },
  contactText: {
    color: '#fff',
    fontWeight: '600',
  },
});
