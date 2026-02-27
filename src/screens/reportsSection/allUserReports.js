import React, { useCallback, useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator,Linking, Alert, Pressable, Platform,PermissionsAndroid,ScrollView, RefreshControl } from 'react-native';
import Wrapper from '../Wrapper';
import CommonBox from '../../common/commonBox';
import { H2, H2C, Para } from '../../common/TestTag';
import { Warning } from '../../common/UsingChaldeanSystemDisclaimer';
import { moderateScale, ms, s, scale, vs } from 'react-native-size-matters';
import GradientButton from '../../common/gradientBtn';
import { Colors } from '../../common/color';
import { Button, PremiumText } from '../../common/input';
import CommonButton from '../../common/commonBtn';
import { API } from '@env';
import { authApi } from '../../utils/api';
import { userToken } from '../../utils/userToken';
import axios from 'axios';
import { formatDate, formatTime } from '../../utils/dateCalculationFunction';
import ReportStatusButton from '../../common/reportStatusBtn';
import RNFS from 'react-native-fs';
import { useSocket } from '../../socket/SocketProvider';
import Share from 'react-native-share';
import { getCurrencySymbol } from '../../functions/Payment';

const AllUserReports = ({ navigation }) => {
  const [userReports, setUserReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); 
  const [downloadingId, setDownloadingId] = useState(null);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const { socket } = useSocket();
  const [refreshing, setRefreshing] = useState(false);

  //const progressRef = useRef(0);

  useEffect(() => {
    fetchUserReports();
  }, []);

  const fetchUserReports = async (isRefresh = false) => {
    try {
      //setLoading(true);

      if (isRefresh) {
      console.log('🔄 Pull to refresh started');
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError(null);
      let headers = await userToken();

      const response = await axios.get(API + 'userReports/allUserReports', {
        headers,
      });
      console.log('Full Axios Response:', response);
      console.log('Response Data:', response.data);

      if (response.data.success) {
          setUserReports(response.data.data || []);
        } else {
          setError(response.data.message || 'Failed to fetch reports');
        }
    } catch (err) {
      console.error('Error fetching user reports:', err);
      setError(err?.response?.data?.message || 'Failed to fetch your reports');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {

    if (!socket) return;

    // Listen for report ready notification
    socket.on('reportReady', (data) => {
      console.log('Report is ready!', data);
      const {reportId, pdfUrl} = data;
      
      // Update the specific report in the list
      setUserReports(prevReports => 
        prevReports.map(report => 
          report._id === reportId 
            ? { ...report, pdfStatus: 'generated', pdfUrl: pdfUrl }
            : report
        )
      );
    });

    // Listen for report failed notification
    socket.on('reportFailed', (data) => {
      console.error('Report generation failed', data);
      const {reportId, message} = data;
      
      // Update the specific report status to failed
      setUserReports(prevReports => 
        prevReports.map(report => 
          report._id === reportId 
            ? { ...report, pdfStatus: 'failed', errorMessage: message }
            : report
        )
      );
    });

    // Cleanup on unmount
    return () => {
      socket.off('reportReady');
      socket.off('reportFailed');
    };

  }, [socket]);

  const onRefresh = useCallback(() => {
  console.log('👇 User pulled down to refresh');
  fetchUserReports(true);
  }, []);


  if (loading) {
    return (
      <Wrapper backgroundColor="white">
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Para text={'Loading your reports...'} />
        </View>
      </Wrapper>
    );
  }

  if (error) {
    return (
      <Wrapper>
        <CommonBox heading="Error">
          <Para text={error} />
          <CommonButton
            title="Browse More Reports"
            onPress={() => navigation.navigate('Drawer', { screen: 'Tabs', params: { screen: 'NumerologyReports' } })}
          />
        </CommonBox>
      </Wrapper>
    );
  }
  

  const handleViewReport = async (url) => {
    if (!url) {
      Alert.alert('Error', 'Report URL not available');
      return;
    }

    const supported = await Linking.canOpenURL(url);

    if (!supported) {
      Alert.alert('Error', 'Cannot open this report link');
      return;
    }

    await Linking.openURL(url);
  };


  const requestStoragePermission = async () => {
    if (Platform.OS !== 'android') return true;

    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES ||
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        {
          title: 'File Access Required',
          message: 'Allow access to files to download your report',
          buttonPositive: 'Allow',
          buttonNegative: 'Deny',
        }
      );

      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } catch (error) {
      console.warn('Permission error:', error);
      return false;
    }
  };

  const handleDownloadReport = async (url, reportId, reportName = 'Numerology_Report') => {
    if (!url) {
      Alert.alert('Error', 'Report URL not available');
      return;
    }

    try {
      setDownloadingId(reportId);
      setDownloadProgress(0);

      // const hasPermission = await requestStoragePermission();
      // if (!hasPermission) {
      //   setDownloadingId(null);
      //   Alert.alert('Permission Denied', 'Storage permission required');
      //   return;
      // }

      if (Platform.OS === 'android') {
        const hasPermission = await requestStoragePermission();
        if (!hasPermission) {
          setDownloadingId(null);
          Alert.alert('Permission Denied', 'Storage permission required');
          return;
        }
      }

      const fileName = `${reportName.replace(/\s+/g, '_')}_${Date.now()}.pdf`;

      const downloadPath =
        Platform.OS === 'android'
          ? `${RNFS.DownloadDirectoryPath}/${fileName}`
          : `${RNFS.DocumentDirectoryPath}/${fileName}`;

      const options = {
        fromUrl: url,
        toFile: downloadPath,

        progressDivider: 5,

        /** 🔥 VERY IMPORTANT FOR iOS */
        //progressInterval: 50, // very low for smooth updates

        progress: res => {
          //if (!res.contentLength) return; // iOS safety
          const progressPercent = Math.floor(
            (res.bytesWritten / res.contentLength) * 100
          );
          //   if (progressPercent !== progressRef.current) {
          //   progressRef.current = progressPercent;
          //   setDownloadProgress(progressPercent);
          // }
          setDownloadProgress(progressPercent);
        },

        ...(Platform.OS === 'android' && {
          begin: () => {
            // Android will automatically show notification
          },
        }),
      };

      const result = await RNFS.downloadFile(options).promise;

      setDownloadingId(null);
      setDownloadProgress(0);

      // if (result.statusCode === 200) {
      //   // Alert.alert(
      //   //   'Download Successful ✅',
      //   //   Platform.OS === 'android'
      //   //     ? 'Report downloaded. Check your Downloads folder.'
      //   //     : 'Report downloaded successfully.',
      //   //   [{ text: 'OK' }]
      //   // );
      // } 
      // else {
      //   Alert.alert('Download Failed', 'Unable to download report');
      // }
      if (result.statusCode === 200) {
      if (Platform.OS === 'ios') {
        Alert.alert(
          'Download Successful ✅',
          'Do you want to save this report to Files?',
          [
            {
              text: 'Cancel',
              style: 'cancel',
            },
            {
              text: 'Save to Files',
              onPress: async () => {
                try {
                  await Share.open({
                    url: `file://${downloadPath}`,
                    type: 'application/pdf',
                    saveToFiles: true,
                  });
                } catch (err) {
                  // user cancelled share – no action needed
                }
              },
            },
          ]
        );
      } else {
        Alert.alert(
          'Download Successful ✅',
          'Report downloaded. Check your Downloads folder.',
          [{ text: 'OK' }]
        );
      }
    } else {
      Alert.alert('Download Failed', 'Unable to download report');
    }

    } catch (error) {
      setDownloadingId(null);
      setDownloadProgress(0);
      Alert.alert('Error', 'Something went wrong while downloading');
    }
  };


  return (
    // <Wrapper backgroundColor='white'>
    <ScrollView
    style={{ flex: 1, backgroundColor: 'white',paddingHorizontal:20,paddingTop:10 }}
    contentContainerStyle={{ paddingBottom: 50 }}
    refreshControl={
      <RefreshControl
        refreshing={refreshing}
        onRefresh={onRefresh}
        tintColor={Colors.primary}        // iOS
        colors={[Colors.primary]}         // Android
      />
    }
    >
      <H2 text={'My Numerology Reports'} style={{ textAlign: 'center' }} />
      <Para
        style={{ textAlign: 'center', fontWeight: '500' }}
        text={'Access and download all your purchased numerology reports'}
      />
      <CommonButton style={{marginTop: moderateScale(0),marginBottom: 0,}}  title={"Browse more Reports"} onPress={() => navigation.navigate('Drawer', { screen: 'Tabs', params: { screen: 'NumerologyReports' } })}/>

      {/* Empty State */}
      {userReports.length === 0 ? (
        <CommonBox containerStyle={{ alignItems: 'center' }}>
          <Text style={styles.bigIcon}>📄</Text>
          <Text style={styles.heading}>No Reports Yet</Text>
          <Para
            style={{ textAlign: 'center' }}
            text="You don't have any reports yet. Explore our comprehensive numerology reports to gain insights into your personality, relationships, and life path."
          />
          <GradientButton
            text="Browse Reports"
            width={"100%"}
           onPress={() => navigation.navigate('Drawer', { screen: 'Tabs', params: { screen: 'NumerologyReports' } })}
          />
        </CommonBox>
      ) : (
        <>
         {/* Reports List */}
          {userReports.map((report, index) => (
            <CommonBox heading={report.reportDetails?.name || 'Numerology Report'} key={index}>
              <Para
                text={`Purchased on ${formatDate(report.createdAt)}, ${formatTime(report.createdAt)}`}
                style={{ marginVertical: ms(0), marginBottom: ms(10) }}
              />
              <View style={styles.row}>
                <Text style={styles.label}>Amount Paid</Text>
                <Text style={styles.value}>{getCurrencySymbol(report?.currency)}{report.amountPaid}</Text>
              </View>

              {/* Start Date */}
              {/* {report?.razorpay_order_id && (
              <View style={styles.row}>
                <Text style={styles.label}>Order ID</Text>
                <Text style={styles.value}>{report?.razorpay_order_id || "N/A"}</Text>
              </View>
              )} */}
              {/* Order ID (Razorpay OR PayPal OR fallback) */}

              {(
                report?.razorpay_order_id ||
                report?.paypal_order_id ||
                report?._id
              ) && (

              <View style={styles.row}>
                <Text style={styles.label}>Order ID</Text>

                <Text style={styles.value}>
                  {report?.razorpay_order_id ||
                  report?.paypal_order_id ||
                  report?._id}
                </Text>

              </View>

              )}

              {/* Status & Action Buttons */}
               {report.paymentStatus === 'completed' ? (

                <>
                  {report.pdfStatus === 'pending' && (
                    <ReportStatusButton
                      loading={true}
                      text="Report Generating..."
                      infoText="Your report is being generated and will be available soon. This usually takes a few moments."
                    />
                  )}

                  {report.pdfStatus === 'failed' && (
                    <ReportStatusButton
                      backgroundColor={Colors.bgRed100}
                      borderColor={Colors.textRed700}
                      textColor={Colors.textRed700}
                      showLeftIcon={true}
                      loading={false}
                      text="Generation Failed"
                      infoText={report.errorMessage || 'Report generation failed. Please contact support for assistance.'}
                    />
                  )}

                  {report.pdfStatus === 'generated' && report.pdfUrl && (
                    <>
                    <Button text={"View Report"} onPress={() => handleViewReport(report.pdfUrl)}/>
                    {/* <CommonButton title={"Download Report"} onPress={() => handleDownloadReport(report.pdfUrl,report.reportDetails?.name || 'Numerology_Report')} style={{marginTop: moderateScale(10),marginBottom:0}}/> */}
                    <CommonButton
                        // title={
                        //   downloadingId === report._id
                        //     ? 'Downloading...'
                        //     : 'Download Report'
                        // }
                        // title={
                        //     downloadingId === report._id
                        //       ? `Downloading ${downloadProgress}%`
                        //       : 'Download Report'
                        //   }
                         title={
                          downloadingId === report._id
                            ? Platform.OS === 'android'
                              ? `Downloading ${downloadProgress}%`
                              : 'Downloading...'
                            : 'Download Report'
                        }
                        disabled={downloadingId === report._id}
                        onPress={() =>
                          handleDownloadReport(
                            report.pdfUrl,
                            report._id,
                            report.reportDetails?.name || 'Numerology_Report'
                          )
                        }
                        style={{
                          marginTop: moderateScale(10),marginBottom:0,
                          opacity: downloadingId === report._id ? 0.6 : 1,
                        }}
                      />

                    </>  
                  )}

                  {!report.pdfStatus && (
                    <Button text={"Status not available"}/>
                  )}
                </>

               ):(
                  <Button text={"Check Payment Status"}/>
               )}

            </CommonBox>
          ))}
        </>
      )}

      {/* Additional Info */}
      {userReports.length > 0 && (
      <Warning
        title="Need Help?"
        text={`\nHaving trouble downloading your reports? Contact our support team for assistance. All your reports are securely stored and available for download anytime.`}
        borderColor={Colors.borderBlue300}
        backgroundColor={Colors.bgBlue50}
        titleColor={Colors.textBlue800}
        textColor={Colors.textBlue600}
        iconColor={Colors.textBlue600}
      />
      )}
   </ScrollView>
  );
};

export default AllUserReports;

const styles = StyleSheet.create({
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
  circleBox: { alignItems: 'center' },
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
  numberView: {
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: ms(20),
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bigIcon: { fontSize: s(60), color: '#aaa', marginBottom: vs(10) },
  rowIcon: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginVertical: vs(10),
  },
  circleBox: { alignItems: 'center' },
  heading: {
    fontSize: ms(14),
    fontWeight: '600',
    color: '#333',
  },
});
