import React, { useState,useCallback } from 'react';
import { View, Text, StyleSheet,BackHandler, ActivityIndicator } from 'react-native';
import Wrapper from '../Wrapper';
import { Colors } from '../../common/color';
import { H2, Para } from '../../common/TestTag';
import CommonBox from '../../common/commonBox';
import { moderateScale, ms } from 'react-native-size-matters';
import Icon from '../../common/icons';
import GradientButton from '../../common/gradientBtn';
import { Warning } from '../../common/UsingChaldeanSystemDisclaimer';
import { useFocusEffect } from '@react-navigation/native';
import CommonButton from '../../common/commonBtn';
import { Button } from '../../common/input';
import { getCurrencySymbol } from '../../functions/Payment';

const VideoEnrollPaymentStatus = ({ route, navigation }) => {
  const paymentData = route?.params?.data || {};
  console.log("check-course-param-data",route?.params?.data); 
  console.log("check-course-data",paymentData?.course);

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        goToHome();
        return true;
      };
      BackHandler.addEventListener('hardwareBackPress', onBackPress);
      }, [])
  );

  const capitalize = (text) => {
  if (!text) return '';
  return text.charAt(0).toUpperCase() + text.slice(1);
  };

 const handleAccessCourse = () => {
    // Navigate to the course detail page
    const courseSlug = paymentData?.course?.slug || route?.params?.data?.course?.slug;
    if (courseSlug) {
      navigation.navigate('CourseDetails', {slug: paymentData.course?.slug,data: paymentData.course,});
    } else {
      navigation.navigate('CoursePage')
      // navigation.navigate('Drawer', { screen: 'Tabs', params: { screen: 'CoursePage' } })
    }
    // navigation.navigate('CourseDetails', {slug: paymentData.course?.slug,data: paymentData.course,});
  };

const handleCoursePage = () =>{
    navigation.navigate('CoursePage');
    // navigation.navigate('Drawer', { screen: 'Tabs', params: { screen: 'CoursePage' } })
}  

const goToHome = () => {
  navigation.reset({
    index: 0,
    routes: [
      {
        name: 'Drawer',
        state: {
          routes: [
            {
              name: 'Bottom',
              state: {
                routes: [{ name: 'HomeScreen' }],
              },
            },
          ],
        },
      },
    ],
  });
};

  const isPaymentCompleted = paymentData?.paymentStatus === 'completed';

  return (
    <Wrapper>

       {/* Payment Status Card */}
        <CommonBox titleStyle={{textAlign:'center'}} containerStyle={{alignItems:'center', marginTop: ms(0),}}  >
            <Icon
            type={"Ionicons"}
            name={isPaymentCompleted ? "checkmark-circle" :"close-circle"}
            size={50}
            color={isPaymentCompleted ? Colors.textGreen700 : Colors.textRed700}
            />
            <H2 text={isPaymentCompleted ? "Enrollment Successful!" : "Enrollment Failed"} style={{color:isPaymentCompleted ? Colors.textGreen700 : Colors.textRed700 }}/>
            <Para style={{textAlign:'center'}} text={isPaymentCompleted ? "Your payment has been processed successfully. You now have access to the course content." : "We couldn't process your payment. Please try again or contact our support team."}/>
        </CommonBox>


        {paymentData?.course && (
            <CommonBox heading={"Course Details"}>
                {/* Course Name */}
                <View style={styles.row}>
                    <Text style={styles.label}>Course Title</Text>
                    <Text style={styles.value}>{paymentData?.course.title || ""}</Text>
                </View>

                {/* Instructor */}
                {paymentData.course.author && (
                    <View style={styles.row}>
                        <Text style={styles.label}>Instructor</Text>
                        <Text style={styles.value}>{paymentData?.course.author || ""}</Text>
                    </View>
                )}

                {/* validity */}
                {paymentData.validity && (
                    <View style={styles.row}>
                        <Text style={styles.label}>Access Period</Text>
                        <Text style={[styles.value, styles.expiry]}>{paymentData.validity || "0"} days</Text>
                    </View>
                )}
            </CommonBox>
        )}

        {/* Payment Details */}
        <CommonBox heading={"Payment Details"}>
            {/* Plan Name */}
            <View style={styles.row}>
                <Text style={styles.label}>Amount Paid</Text>
                <Text style={styles.value}>{getCurrencySymbol(paymentData?.currency)}{paymentData?.amountPaid}</Text>
            </View>

            {/* Duration */}
            <View style={styles.row}>
                <Text style={styles.label}>Payment Status</Text>
                <Text style={[styles.value,{color:isPaymentCompleted ? Colors.textGreen700 : Colors.textRed700}]}>
                {capitalize(paymentData?.paymentStatus || 'N/A')}
                </Text>
            </View>

            {/* Start Date */}
           {/* {paymentData?.razorpay_order_id && (
                <View style={styles.row}>
                <Text style={styles.label}>Order ID</Text>
                <Text style={styles.value}>
                    {paymentData.razorpay_order_id || ""}
                </Text>
                </View>
            )} */}
             {(paymentData?.razorpay_order_id ||
                          paymentData?.paypal_order_id ||
                          paymentData?._id) && (
            
                          <View style={styles.row}>
                            <Text style={styles.label}>Order ID</Text>
            
                            <Text style={styles.value}>
                              {paymentData?.razorpay_order_id ||
                              paymentData?.paypal_order_id ||
                              paymentData?._id}
                            </Text>
                          </View>
            
                        )}

            {/* End Date */}
            {/* {paymentData?.razorpay_payment_id && (
                <View style={styles.row}>
                <Text style={styles.label}>Payment ID</Text>
                <Text style={[styles.value,]}>
                    {paymentData.razorpay_payment_id || ""}
                </Text>
                </View>
            )} */}
             {(paymentData?.razorpay_payment_id ||
                            paymentData?.paypal_payment_id) && (
            
                            <View style={styles.row}>
                              <Text style={styles.label}>Payment ID</Text>
            
                              <Text style={styles.value}>
                                {paymentData?.razorpay_payment_id ||
                                paymentData?.paypal_payment_id}
                              </Text>
                            </View>
            
                          )}
        </CommonBox>

        {/* Action Buttons */}
        <CommonBox>
            {isPaymentCompleted ? (
                <>
                <GradientButton style={{width:'100%'}} text={"🎓 Access Your Course"} onPress={handleAccessCourse}/>
                <CommonButton title="Browse More Courses"
                 onPress={handleCoursePage}
                 style={{ marginTop: moderateScale(5),marginBottom: 0,}}
                />
                 <CommonButton
                  style={{ marginTop: moderateScale(15),}}
                  title={'Go to Home'}
                  onPress={() =>
                    navigation.navigate('Drawer', {
                      screen: 'Tabs',
                      params: { screen: 'HomeScreen' },
                    })
                  }
                />
                </>
            ):(
                <>
                <GradientButton style={{width:'100%'}} text={"🔄 Retry Payment"} onPress={handleCoursePage}/>
                <GradientButton style={{width:'100%'}} text={"Contact Support"} onPress={()=> navigation.navigate("ContactUs")}/>
                <GradientButton style={{width:'100%'}} text={"Back to Courses"} onPress={handleCoursePage}/>
                </>
            )} 
                
        </CommonBox>

         {/* Help Section */}
            <Warning
                title='Need Help?'
                text={`\nIf you're experiencing any issues with your payment or course access, please contact our support team. We're here to help you 24/7.`}
                borderColor={Colors.borderBlue300}
                backgroundColor={Colors.bgBlue50}
                titleColor={Colors.textBlue800}
                textColor={Colors.textBlue600}
                iconColor={Colors.textBlue600}
            />
    </Wrapper>
  );
};

export default VideoEnrollPaymentStatus;

const styles = StyleSheet.create({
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
  expiry: {
    color: '#f97316', // orange-600
  },
});


