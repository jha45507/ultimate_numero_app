import React, { useCallback, useEffect, useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    ActivityIndicator,
    RefreshControl,
    SafeAreaView,
    ScrollView
} from "react-native";
import Wrapper from "../Wrapper";
import CommonBox from "../../common/commonBox";
import { H2, H2C, Para } from "../../common/TestTag";
import { Warning } from "../../common/UsingChaldeanSystemDisclaimer";
import { ms, scale } from "react-native-size-matters";
import CommonCard from "../../common/commonCard";
import GradientButton from "../../common/gradientBtn";
import { Colors } from "../../common/color";
import Icon from "../../common/icons";
import { useAuthApi } from "../../utils/api";
import { PremiumText } from "../../common/input";
import { selectUser } from "../../store/userSlice";
import { useSelector } from "react-redux";


const NumerologyReports  = ({navigation}) => {
    const [refreshing, setRefreshing] = useState(false);
    const [reports, setReports] = useState([]);
    const { data, error, isLoading, refetch } = useAuthApi('/reports/active');
    const user = useSelector(selectUser);

    useEffect(() => {
        if (data && data.success && !error) {
            setReports(data?.data || []);
        }
    }, [data, error]);

     // Pull To Refresh
    const onRefresh = useCallback(async () => {
        try {
            setRefreshing(true);
            console.log("Refreshing Reports...");
            if (refetch) {
                await refetch();
            }
        } catch (err) {
            console.log("Refresh Error:", err);
        } finally {
            setRefreshing(false);
        }
    }, [refetch]);

    // If API call to fetch reports was successful, update the reports state
    // if (data && data.success && !error && !isLoading && reports.length === 0) {
    //     setReports(data?.data || []);
    // }

    const handleOpenReport = useCallback((report) => {
        console.log("Clicked Report:", report);
        console.log("Passing slug:", report.slug);

        navigation.navigate('ReportDetails', {
        slug: report.slug,
        reportId: report.id
        });
    }, [navigation]);

    const isIndian = String(user?.countryCode) === '91';
    const currency = isIndian ? 'INR' : 'USD';
    const currencySymbol = isIndian ? '₹' : '$';

    return (
        // <Wrapper>
     <SafeAreaView style={styles.flex}>
        <ScrollView
                contentContainerStyle={{ paddingHorizontal: ms(15),paddingVertical:ms(15), }}
                showsVerticalScrollIndicator={false}
                 refreshControl={
                    <RefreshControl
                      refreshing={refreshing}
                      onRefresh={onRefresh}
                      colors={[Colors.primary]} // Android
                      tintColor={Colors.primary} // iOS
                    />
                  }
              >
            <PremiumText text={"Unlock the secrets of your numbers with comprehensive reports tailored to your life's journey. Get insights into personality, relationships, career, and more."}/>

             {/* Introduction */}
            <CommonBox containerStyle={{ marginTop: ms(0),}}>
                {/* <Para style={{marginVertical:ms(0)}}  text={`Unlock the secrets of your numbers with comprehensive reports tailored to your life's journey. Get insights into personality, relationships, career, and more.`} /> */}
                <H2 text={'Numerology Reports'} />
                <Para style={{marginVertical:ms(5)}} text={"Specialized reports for deeper insights into specific areas of your life"}/>
            </CommonBox>
            {isLoading ? (
                <View style={styles.loaderContainer}>
                    <ActivityIndicator size="large" color={Colors.primary} />
                    <Text style={styles.loaderText}>Loading Reports...</Text>
                </View>
            // ) : (
            ) : reports?.length === 0 ? (
                <View style={styles.loaderContainer}>
                    <Text style={styles.loaderText}>No Reports Found</Text>
                </View>
            ) : (
            <>
              {/* {reports?.map((report) => ( */}
              {reports?.map((report, index) => {
                console.log("report-data",report);
            //    if (index !== 5) return null;
               return (

                <CommonBox  key={report.id} heading={report.title} titleStyle={{marginBottom: ms(0),}}>
                    <View style={{flexDirection:'row', alignItems: 'center'}}>
                        <H2C style={{color:Colors.black,fontSize:ms(20)}} text={`${currencySymbol}${report.price?.[currency] || "FREE"}`}/>
                        {report.originalPrice?.[currency] && (
                            <Para style={{marginLeft:ms(10),textDecorationLine: 'line-through',fontSize:ms(12),marginVertical:ms(0),marginTop:5}} text={`${currencySymbol}${report.originalPrice?.[currency] || "N/A"}`}/>  
                         )}
                    </View>

                    <Para text={report.description}/>
                    
                    {report.features.slice(0, 3).map((feature, index) => (
                        <View key={index}  style={{flexDirection: 'row',alignItems: 'center',width:'90%'}}>
                            <Icon type="Entypo" name="check" size={16} color={Colors.textGreen600} style={{ marginRight: 10 }}  />
                            <Para text={feature} style={{marginVertical:ms(5),fontSize:scale(11)}} />                               
                        </View>
                    ))}
                    {report.features.length > 3 && (
                    <Para text={`+${report.features.length - 3} more features...`} style={{fontWeight:'500', fontStyle:'italic',fontSize:ms(10)}}/>                                    
                    )}                                   
                                                        
                                                    
                                                        
                                                    
                    <GradientButton style={{width:'100%', marginBottom:ms(0),marginTop:ms(10),}} text={"Get This Report"} onPress={() => handleOpenReport(report)} />
                </CommonBox>
                
               );
               })}
            {/* ))}  */}
            </>
            )}

           

            {/* Why Choose Our Reports */}
            <CommonCard text="Why Choose Our Numerology reports?">
               <Para text={"Our reports are crafted by expert numerologists with years of experience"}/>
               
               <View style={styles.numberView}>
                    <View style={[styles.numberCircle,{backgroundColor:Colors.bgBlue100}]}>
                        <Text style={styles.numberText}>🎯</Text>
                    </View>
                    <H2 text={'Accurate Analysis'} style={{marginVertical:ms(5),color:Colors.black}} />
                    <Para style={{textAlign:'center',marginVertical:ms(0)}} text={"Our reports are crafted by expert numerologists with years of experience"}/>
               </View>

               <View style={styles.numberView}>
                    <View style={[styles.numberCircle,{backgroundColor:Colors.bgGreen100}]}>
                        <Text style={styles.numberText}>📊</Text>
                    </View>
                    <H2 text={'Detailed Insights'} style={{marginVertical:ms(5),color:Colors.black}} />
                    <Para style={{textAlign:'center',marginVertical:ms(0)}} text={"Comprehensive analysis with actionable recommendations"}/>
               </View>

               <View style={styles.numberView}>
                    <View style={[styles.numberCircle,{backgroundColor:Colors.bgBlue100}]}>
                        <Text style={styles.numberText}>🎨</Text>
                    </View>
                    <H2 text={'Beautiful Format'} style={{marginVertical:ms(5),color:Colors.black}} />
                    <Para style={{textAlign:'center',marginVertical:ms(0)}} text={"Professional PDF reports you can save and share"}/>
               </View>


            </CommonCard>

            {/* Support Section */}
            <CommonBox heading={"Need Help?"} backgroundColor={Colors.bgBlue50} borderColor={Colors.borderBlue300} containerStyle={{marginBottom: 60, }}>
                <Para text={"Have questions about our reports? Our support team is here to help you."}/>
                <GradientButton style={{width:'100%', marginBottom:ms(0),}} text={"Contact Support"} onPress={()=> navigation.navigate("ContactUs")}/>
            </CommonBox>  
        </ScrollView>
     </SafeAreaView>  
//    </Wrapper>

    );
};

export default NumerologyReports ;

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
    },
    loaderContainer: {
    justifyContent: "center",
    alignItems: "center",
    marginVertical: ms(20),
},

loaderText: {
    marginTop: ms(10),
    fontSize: ms(16),
    color: Colors.black,
    fontWeight: "500",
},
flex: {
    flex: 1,    
    backgroundColor:'ghostwhite',    
}
});
