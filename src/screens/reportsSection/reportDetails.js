import React, { useCallback, useEffect, useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    ActivityIndicator,
    Alert,
     SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import Wrapper from "../Wrapper";
import CommonBox from "../../common/commonBox";
import { H2, H2C, Para } from "../../common/TestTag";
import { Warning } from "../../common/UsingChaldeanSystemDisclaimer";
import { moderateScale, ms, scale } from "react-native-size-matters";
import CommonCard from "../../common/commonCard";
import GradientButton from "../../common/gradientBtn";
import { Colors } from "../../common/color";
import Icon from "../../common/icons";
import { authApi, useAuthApi } from "../../utils/api";
import { useSelector } from "react-redux";
import { selectUser } from "../../store/userSlice";
import { useRoute } from "@react-navigation/native";
import { PremiumText } from "../../common/input";
import CommonButton from "../../common/commonBtn";
import { API } from '@env';

import PersonalReportForm from "./reportsInputForms/personalReportForm";
import { createOrderAndMakePayment } from "../../functions/Payment";
import PredictionReportForm from "./reportsInputForms/predictionReportForm";
import PartnerBusinessReportForm from "./reportsInputForms/partnerBusinessReportForm";
import VastuOfficeReportForm from "./reportsInputForms/vastuOfficeReportForm";
import SingleBusinessReportForm from "./reportsInputForms/singleBusinessReportForm";
import ChildReportForm from "./reportsInputForms/childReportForm";
import MarriageReportForm from "./reportsInputForms/marriageReportForm";
import VastuHouseReportForm from "./reportsInputForms/vastuHouseReportForm";

const reportForms = {
  //basic: BasicReportForm,
  personal: PersonalReportForm,
  marriage: MarriageReportForm,
  // business: BusinessReportForm,
  child: ChildReportForm,
  prediction: PredictionReportForm,
  "vastu-house": VastuHouseReportForm,
  "vastu-office": VastuOfficeReportForm,
  "single-business": SingleBusinessReportForm,
  "partnership-business": PartnerBusinessReportForm,
};


const ReportDetails  = ({navigation}) => {

  //const { slug } = useParams();
  const route = useRoute();
  const slug = route?.params?.slug ?? null;
  const reportId = route?.params?.reportId ?? null;
  const user = useSelector(selectUser);
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [downloadingReport, setDownloadingReport] = useState(false);

  console.log("Received slug:", slug);
  console.log("Received reportId:", reportId);

  const isIndian = String(user?.countryCode) === '91';
  const currency = isIndian ? 'INR' : 'USD';
  const currencySymbol = isIndian ? '₹' : '$';

  const FormComponent = reportForms[slug];

  // Fetch report details
  useEffect(() => {
    const fetchReportDetails = async () => {
      try {
        setLoading(true);
        setError(null);

        if (!slug) {
          throw new Error("Slug not provided");
        }
        const { data } = await authApi.get(`/reports/slug/${slug}`);

        if (data.success) {
          setReport(data.data);
        } else {
          setError(data.message || 'Report not found');
        }
      } catch (err) {
        console.error('Error fetching report details:', err);
        setError(err?.response?.data?.message || 'Failed to fetch report details');
      } finally {
        setLoading(false);
      }
    };
     fetchReportDetails();
    // if (slug) {
    //   fetchReportDetails();
    // }
  }, [slug]);

  const handleGetReport = () => {
  if (!report) return;

    // Show form ONLY for unpaid (free) reports
    if (report.isPaid) {
        setShowForm(true);
    }
  };

   const handlePayment = async (finalPayload) => {
    try {

      //Check User logged in or not. | User will always be logged in here. But still in case.
      if(!user._id){
        Alert.alert("Please login to proceed.")
        navigation.navigate('Login')
        return;
      }
      

      // Proceed with payment processing
      const paymentData = {
        amount: report.price?.[currency],
        notes:["report"],
        platform: "mobile",
      }
      
      const userData = {
        userInputs: finalPayload,
        reportId: report._id,
      }

      console.log('Check-final-payload',userData);

      // const callbackUrl = `${API}userReports/verify-payment`;

      // Call payment API
      await createOrderAndMakePayment(paymentData, userData, user, "report",navigation);

    } catch (error) {
      console.log(error.message);
    }
  }


   if (loading) {
    return (
      <Wrapper>
        <ActivityIndicator size="large" color={Colors.primary} />
      </Wrapper>
    );
  }

  if (error) {
    return (
      <Wrapper>
        <CommonBox heading="Error">
          <Para text={error} />
          <GradientButton
            text="Go Back"
            onPress={() => navigation.goBack()}
          />
        </CommonBox>
      </Wrapper>
    );
  }

  if (!report) {
    return (
      <Wrapper>
        <CommonBox heading="No Data">
          <Para text="Report data not available." />
        </CommonBox>
      </Wrapper>
    );
  }

  return (
      <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white, }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : "height"}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
      {/* <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentInsetAdjustmentBehavior="never"
        contentContainerStyle={{ paddingBottom: 20,paddingHorizontal:20,paddingTop:20 }}
      > */}
       <ScrollView
        keyboardShouldPersistTaps="handled"
        //keyboardDismissMode="interactive"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          flexGrow: 1,
          paddingHorizontal: 20,
          paddingTop: 20,
          paddingBottom: 90, // IMPORTANT (space for keyboard)
        }}
      >
        {report && !loading && !error && (
            <>
                 {/* Report Header */}
                <CommonBox containerStyle={{ marginTop: ms(0),}} heading={report?.title || "N/A"} titleStyle={{marginBottom: ms(0),}}>
                    <Para text={report?.description || "N/A"}/>
                    <View style={{flexDirection:'row', alignItems: 'center',justifyContent:'center'}}>
                        {!report.isPaid ? (
                            <Para style={{color:Colors.textGreen700,fontSize:ms(20),fontWeight:'900'}} text={"FREE"}/>
                        ):(
                        <>
                            <H2C style={{color:Colors.black,fontSize:ms(30)}} text={`${currencySymbol}${report?.price?.[currency]}`}/>
                                {report.originalPrice?.[currency] ? (
                                    <Para style={{marginLeft:ms(10),textDecorationLine: 'line-through',fontSize:ms(18),marginVertical:ms(0),marginTop:5}} text={`${currencySymbol}${report?.originalPrice?.[currency]}`}/>  
                                ):null}
                        </>
                        )}
                    </View>
                    <Para style={{marginVertical:ms(0),textAlign:'center',fontSize:ms(10)}} text={!report.isPaid ? 'No payment required' : 'One-time payment'}/>
                </CommonBox>

                {/* Features */}
                <CommonBox heading={"What's Included"}>
                    {report.features.map((feature, index) => (
                        <View key={index}  style={{flexDirection: 'row',alignItems: 'center',width:'90%'}}>
                            <Icon type="Ionicons" name="checkmark-circle" size={16} color={Colors.textGreen600} style={{ marginRight: 10 }}  />
                            <Para text={feature} style={{marginVertical:ms(5),fontSize:scale(11)}} />                               
                        </View>
                    ))}
                </CommonBox>
           

                {/* Action Section */}
                {/* {!showForm && ( */}
                {!(showForm && FormComponent) && (
                <CommonBox heading={!report.isPaid ? 'Get Your Free Report' : 'Get This Report'}>
                    <Para style={{marginVertical:ms(0),marginBottom:ms(20)}} text={!report.isPaid ? "Have questions about our reports? Our support team is here to help you." : "Fill out the form below to receive your detailed report"}/>
                    <GradientButton style={{width:'100%', marginBottom:ms(0),}} text={!report.isPaid ? 'Download Report' : 'Fill Form & Get Report'} onPress={handleGetReport}/>
                </CommonBox>
                )}

                {showForm && FormComponent && (
                  <CommonBox heading="Complete Your Details">
                    <FormComponent
                      report={report}
                      onBack={() => setShowForm(false)}
                      handlePayment={handlePayment}
                      currencySymbol={currencySymbol}
                      currency={currency}
                      price={report.price?.[currency]}
                    />
                     <CommonButton
                        style={{ marginBottom: 0,marginLeft:0}}
                        title="Back"
                        onPress={() => setShowForm(false)}
                      />
                    </CommonBox>       
                )}


                {/* <FormComponent/> */}
            
                {/* Back Button */}
                <CommonButton title={"Back to All Reports"} onPress={() => navigation.goBack()} />
           </>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
    </SafeAreaView>
       
  );
};

export default ReportDetails ;

const styles = StyleSheet.create({
    row: {
        flexDirection: "row",
        justifyContent: "space-evenly",
        marginVertical: ms(10),
    },
    circleBox: { alignItems: "center" },
    numberCircle: {
        width: ms(60),
        height: ms(60),
        borderRadius: ms(40),
        justifyContent: 'center',
        alignItems: 'center',
    },
    numberText: {
        fontSize: ms(20),
    },
    numberView:{
        justifyContent:'center',alignItems:'center',marginBottom:ms(20)
    }
});
