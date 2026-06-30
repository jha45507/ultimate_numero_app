import React, { useCallback, useState } from 'react'
import { ScrollView, StyleSheet, Text, TouchableOpacity, View,RefreshControl } from 'react-native'
import { moderateScale, ms, scale, verticalScale } from 'react-native-size-matters'
import { useSelector } from 'react-redux'
import { selectNumeroInsights } from '../../store/numeroInsightsSlice'
import Wrapper from '../Wrapper'
import { H2, Para } from '../../common/TestTag'
import { Colors } from '../../common/color'
import CommonBox from '../../common/commonBox'
import { selectUser } from '../../store/userSlice'
import Icon from '../../common/icons'
import GradientButton from '../../common/gradientBtn'
import StatusBox from '../../common/statusBox'
import { Button } from '../../common/input'
import { getCurrencySymbol } from '../../functions/Payment'

const SubscriptionStatusScreen = ({navigation}) => {
    const insights = useSelector(selectNumeroInsights);
    const user = useSelector(selectUser);
    const activeSubscription = user?.activeSubscription;
    const plan = activeSubscription?.plan || {};
    console.log("check-plan",plan);

    const isIndian = String(user?.countryCode) === '91';
    const currency = isIndian ? 'INR' : 'USD';
    const currencySymbol = isIndian ? '₹' : '$';

    // Pull to Refresh State
    const [refreshing, setRefreshing] = useState(false);

    const onRefresh = useCallback(async () => {
        console.log('🔄 Pull to refresh triggered');
        console.log('User Data =>', user);
        console.log('Active Subscription =>', activeSubscription);
        console.log('Plan Data =>', plan);

        setRefreshing(true);

        try {
        // API call / redux dispatch here if needed
        // await dispatch(fetchUserProfile());

        // Dummy delay
        await new Promise(resolve => setTimeout(resolve, 500));

        console.log('✅ Refresh completed');
        } catch (error) {
        console.log('❌ Refresh Error =>', error);
        } finally {
        setRefreshing(false);
        }
    }, [user, activeSubscription, plan]);


    // Format duration helper
    const formatDuration = (durationDays) => {
        if (!durationDays) return '';
        if (durationDays === 30) return 'monthly';
        if (durationDays === 90) return 'quarterly';
        if (durationDays === 365) return 'yearly';
        return `${durationDays} days`;
    };

    // Calculate next billing date
    const getNextBillingDate = () => {
        if (!activeSubscription?.endDate) return 'N/A';
        return new Date(activeSubscription.endDate).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    // Dynamic subscription data from API
    const [autoRenew, setAutoRenew] = useState(false);
    
    const subscriptionData = {
        plan: plan?.name || 'No Plan',
        status: activeSubscription ? 'active' : 'inactive',
        nextBillingDate: getNextBillingDate(),
        amount: plan?.price?.[currency] ? `${getCurrencySymbol(currency)}${plan.price[currency]}` : 'Free',
        originalAmount: plan?.originalPrice?.[currency] ? `${getCurrencySymbol(currency)}${plan.originalPrice[currency]}` : null,
        // amount: plan?.price?.INR ? `₹${plan.price.INR}` : 'Free',
        // originalAmount: plan?.originalPrice?.INR ? `₹${plan.originalPrice.INR}` : null,
        period: formatDuration(plan?.durationDays),
        paymentId:activeSubscription?.razorpay_payment_id || activeSubscription?.paypal_payment_id || 'N/A',
        //paymentId: activeSubscription?.razorpay_payment_id ? `${activeSubscription.razorpay_payment_id}` : 'N/A',
        startDate: activeSubscription?.startDate,
        endDate: activeSubscription?.endDate,
        features: plan?.features || []
    };

    //  {getCurrencySymbol(currency)}{course.price?.[currency] || "FREE"}

    // const handleCancelSubscription = () => {
    //     if (window.confirm('Are you sure you want to cancel your subscription? You will lose access to premium features at the end of your billing period.')) {
    //         // TODO: Implement API call to cancel subscription
    //         console.log('Cancel subscription API call needed');
    //     }
    // };

    // const handleToggleAutoRenew = () => {
    //     setAutoRenew(!autoRenew);
    //     // TODO: Implement API call to update auto-renew setting
    //     console.log('Update auto-renew API call needed');
    // };

    const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };


    return (
        // <Wrapper>
             <ScrollView
                      contentContainerStyle={{ padding: ms(15), paddingBottom: ms(120),backgroundColor:'ghostwhite' }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[Colors.primary]}
            tintColor={Colors.primary}
          />
        }
      >
            <H2 text={"Subscription Management"} style={{color:Colors.labelColor,textAlign:'left'}}/>
            <Para text={"Manage your subscription plan and billing preferences"}/>
             {/* Current Plan Card */}
            <CommonBox heading={subscriptionData.plan || "N/A"}>
                <StatusBox
                    containerColor={subscriptionData?.status === 'active' ? Colors.textGreen700 : Colors.textRed700}
                    containerBorderColor={subscriptionData?.status === 'active' ? Colors.textGreen700 : Colors.textRed700}
                    text={subscriptionData?.status === 'active' ? 'Active' : 'Inactive'}
                    textColor={Colors.white}
                    containerStyle={{marginHorizontal: ms(0),padding:ms(2),marginTop: ms(0),borderRadius: ms(5),alignItems:'flex-start',width:'20%'}}
                    showIcon={false}
                    textStyle={{fontSize:ms(12)}}
                />
                <View style={{flexDirection:'row',marginBottom:ms(5)}}>
                    <Para style={{fontWeight:'400',marginVertical:ms(10)}} text={`${subscriptionData?.amount}${subscriptionData?.period && ` / ${subscriptionData?.period}`}`}/>
                    {subscriptionData?.originalAmount && (
                        <Para style={{marginVertical:ms(10),fontWeight:'400',marginLeft:ms(10),textDecorationLine: 'line-through',}} text={subscriptionData?.originalAmount}/>
                    )}
                </View>
                {/* {subscriptionData.status === 'active' && (
                <GradientButton fontSize={ms(10)} text={`UPGRADE PLAN`}/>
                )} */}

                <View style={styles.row}>
                    <Text style={styles.label}>{subscriptionData?.status === 'active' ? 'Expires On' : 'Next Billing Date'}</Text>
                    <Text style={styles.value}>{subscriptionData?.nextBillingDate}</Text>
                </View>
                <View style={styles.row}>
                    <Text style={styles.label}>Payment ID</Text>
                    <Text style={styles.value}>{subscriptionData?.paymentId}</Text>
                </View>
                <View style={styles.row}>
                    <Text style={styles.label}>Start Date</Text>
                    <Text style={styles.value}>{formatDate(subscriptionData?.startDate)}</Text>
                </View>
                {activeSubscription?.amountPaid && (
                <View style={styles.row}>
                    <Text style={styles.label}>Amount Paid</Text>
                    <Text style={styles.value}>{getCurrencySymbol(activeSubscription?.currency)}{activeSubscription?.amountPaid}</Text>
                </View>
                )}
            </CommonBox>

             {/* Subscription Benefits Card */}
            <CommonBox heading="Subscription Benefits" >
                {subscriptionData.features.length > 0 ? subscriptionData.features.map((benefit, index) => (
                    <View key={index} style={{flexDirection: 'row',justifyContent:'center',paddingHorizontal:ms(0)}}>
                        <Icon type="Entypo" name="dot-single" size={30} color={Colors.primary} />
                        <Para style={{marginVertical:ms(5),width:'95%'}} key={index} text={benefit} />
                    </View>
                )) : (
                    <Para style={{textAlign:'center'}} text={activeSubscription ? 'No features listed for this plan' : 'No active subscription'}/>    
                )}
                <TouchableOpacity activeOpacity={0.8} style={{marginTop:ms(10),flexDirection:'row', justifyContent:'center',alignItems:'center',backgroundColor:Colors.bgGray100}} onPress={() => navigation.navigate('PricingPage')}>
                    <Para text={"View All Benefits"}/>
                    <Icon style={{marginLeft:ms(5)}} type="FontAwesome" name="share-square" size={15} color={Colors.primary} />
                </TouchableOpacity>
            </CommonBox>

            {/* No Subscription State */}
            {!activeSubscription && (
            <CommonBox containerStyle={{justifyContent:'center'}}>
                <H2 text={"No Active Subscription"} style={{color:Colors.labelColor}}/>
                <Para text={`You don't have an active subscription. Upgrade to access premium features.`}/>
                <Button containerStyle={{marginTop:ms(10)}} text={"VIEW PLANS"} onPress={() => navigation.navigate('PricingPage')}/>

            </CommonBox>
            )}
            </ScrollView>
        // </Wrapper>
    )
}

export default SubscriptionStatusScreen
const styles =StyleSheet.create({
    circleBox: { alignItems: "center" },
    row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f1f1',
  },
  label: {
    fontSize: 13,
    fontWeight: '500',
    color: '#6b7280', // gray-600
  },
  value: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.text,
  },
})