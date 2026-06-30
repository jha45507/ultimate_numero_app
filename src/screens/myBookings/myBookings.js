import React, { useEffect, useState, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
  ActivityIndicator,
  FlatList,
  ScrollView,
  RefreshControl
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  moderateScale,
  ms,
  scale,
  verticalScale,
} from 'react-native-size-matters';
import { API, VITE_PUBLIC_ASSET, BOOKAPI } from '@env';
import Wrapper from '../Wrapper';
import { selectUser } from '../../store/userSlice';
import { useSelector } from 'react-redux';
import { fs } from '../../common/fontSize';
import CommonBox from '../../common/commonBox';
import { Colors } from '../../common/color';

const MyBookingScreen = ({ navigation }) => {
  const [bookings, setBookings] = useState([]);
  const [reqBookings, setReqBookings] = useState([]);
  const [doneBookings, setDoneBookings] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const userData = useSelector(selectUser);
  const [btnLoadingId, setBtnLoadingId] = useState(null);

  const headers = async () => {
    const token = await AsyncStorage.getItem('token');
    return token
      ? {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
          Accept: '*/*',
        }
      : {};
  };
  const fetchData = useCallback(
  async (showRefreshing = false) => {
    try {
      if (showRefreshing) setRefreshing(true);
      else setLoading(true);

      const token = await AsyncStorage.getItem('token');
      if (!token) {
        navigation.navigate('Login');
        return;
      }

      const storedNumber = userData?.phone || '';
      if (!storedNumber) return;

      const parsedNumber = JSON.parse(storedNumber);
      const requestHeaders = await headers();

      // ✅ SAFE API CALLS (independent + protected)
      const results = await Promise.allSettled([
        axios.get(`${BOOKAPI}userAppointment/user/${parsedNumber}`, {
          headers: requestHeaders,
          timeout: 10000, // ✅ prevent hanging
        }),
        axios.get(`${BOOKAPI}report/getreportsbynum/${parsedNumber}`, {
          timeout: 10000,
        }),
        axios.get(`${BOOKAPI}report/donereport/${parsedNumber}`, {
          timeout: 10000,
        }),
      ]);

      const [userRes, reportRes, doneRep] = results;

      // ✅ USER DATA
      if (userRes.status === 'fulfilled' && userRes.value?.data?.success) {
        setUser(userRes.value.data.userDetails || {});
        setBookings(userRes.value.data.data || []);
      } else {
        setUser(null);
        setBookings([]);
      }

      // ✅ REPORT DATA
      if (reportRes.status === 'fulfilled' && reportRes.value?.data?.success) {
        setReqBookings(reportRes.value.data.reports || []);
      } else {
        setReqBookings([]);
      }

      // ✅ DONE REPORT DATA
      if (doneRep.status === 'fulfilled' && doneRep.value?.data?.success) {
        setDoneBookings(doneRep.value.data.data || []);
      } else {
        setDoneBookings([]);
      }

    } catch (error) {
      console.log('Error fetching data:', error?.message);

      // ✅ Better error message
      if (error?.message === 'Network Error') {
        Alert.alert(
          'Server Down',
          'Unable to connect to server. Please try again later.'
        );
      } else {
        Alert.alert('Error', 'Something went wrong.');
      }

      // ✅ Prevent crash by resetting state
      setBookings([]);
      setReqBookings([]);
      setDoneBookings([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  },
  [navigation, userData?.phone]
);

  // const fetchData = useCallback(
  //   async (showRefreshing = false) => {
  //     try {
  //       if (showRefreshing) setRefreshing(true);

  //       const token = await AsyncStorage.getItem('token');
  //       if (!token) {
  //         navigation.navigate('Login');
  //         return;
  //       }

  //       const storedNumber = userData.phone || '';
  //       if (!storedNumber) return;

  //       // const requestHeaders = await headers;
  //       const requestHeaders = await headers();
  //       const parsedNumber = JSON.parse(storedNumber);

  //       const [userRes, reportRes, doneRep] = await Promise.all([
  //         axios.get(`${BOOKAPI}userAppointment/user/${parsedNumber}`, {
  //           headers: requestHeaders,
  //         }),
  //         axios.get(`${BOOKAPI}report/getreportsbynum/${parsedNumber}`),
  //         axios.get(`${BOOKAPI}report/donereport/${parsedNumber}`),
  //       ]);

  //       if (userRes?.data?.success) {
  //         setUser(userRes.data.userDetails);
  //         setBookings(userRes.data.data || []);
  //         console.log("check-bookings",bookings)
  //       }

  //       if (reportRes?.data?.success) {
  //         setReqBookings(reportRes.data.reports || []);
  //       }

  //       if (doneRep?.data?.success) {
  //         setDoneBookings(doneRep.data.data || []);
  //       }
  //     } catch (error) {
  //       console.log('Error fetching data:', error);
  //       Alert.alert('Error', 'Failed to load bookings. Please try again.');
  //     } finally {
  //       setLoading(false);
  //       setRefreshing(false);
  //     }
  //   },
  //   [navigation, userData.phone]
  //   //[headers, navigation],
  // );

  useEffect(() => {
    fetchData();
  }, []);

  const handleShowModal = useCallback(booking => {
    setSelectedBooking(booking);
    setModalVisible(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedBooking(null);
    setModalVisible(false);
  }, []);

  const onRefresh = useCallback(() => {
    console.log("🔄 Pull to refresh triggered");
    fetchData(true);
  }, [fetchData]);

  // Optimized booking processing with memoization
  const processedBookings = useMemo(() => {
    return bookings
      .map(booking => {
        if (!booking?.order_id) return null;

        const bookingReports = reqBookings.filter(
          report => report?.appointment_id === booking.order_id,
        );

        const hasReport = bookingReports.length > 0;
        const reportIds = bookingReports
          .map(report => report._id?.toString())
          .filter(Boolean);

        const reportPayments = doneBookings.filter(done =>
          reportIds.includes(done?.report?.toString()),
        );

        const hasPaidReport = reportPayments.some(
          payment => payment?.payment === true,
        );
        const hasUnpaidReport = reportPayments.some(
          payment => payment?.payment === false,
        );

        const getButtonProps = () => {
          const bookingDate = booking?.appointment_date; // example: 2026-02-26
          const bookingTime = booking?.appointment_time_slot_master_id; // example: 14:30

          let consultationOver = false;
          // console.log("---- Booking Debug ----");
          // console.log("Booking Date:", bookingDate);
          // console.log("Booking Slot Time:", bookingTime);
          if (bookingDate && bookingTime) {

          // Split slot time → take END time
          const slotParts = bookingTime.split("-");
          const endTime = slotParts[1]?.trim(); // 16:15

          //console.log("Slot End Time:", endTime);

          const consultationDateTime = new Date(`${bookingDate}T${endTime}:00`);
          const now = new Date();

          // console.log("Consultation End DateTime:", consultationDateTime);
          // console.log("Current Time:", now);

          consultationOver = now > consultationDateTime;

          console.log("Consultation Over:", consultationOver);
          }

          // Consultation not finished
          if (!consultationOver) {
            console.log("Status: Wait for Consultation");

            return {
              text: 'Wait for Consultation',
              disabled: true,
            };
          }

          //console.log("Status: Consultation Finished → Show Report Flow");

          
          // old flow code
          if (!hasReport) {
            return {
              text: 'Get Report',
              onPress: () => handleShowModal(booking),
            };
          }
          if (hasPaidReport) {
            return { text: 'Done', disabled: true };
          }
          if (hasUnpaidReport) {
            return { text: 'Pending Pay', disabled: true };
          }
          return { text: 'Process', disabled: true };
        };

        return {
          ...booking,
          buttonProps: getButtonProps(),
        };
      })
      .filter(Boolean);
  }, [bookings, reqBookings, doneBookings, handleShowModal]);

  const renderBookingItem = ({ item: booking }) => (
    <CommonBox>
      <View style={styles.bookingHeader}>
        <Text style={styles.bookingName} numberOfLines={1}>
          {user?.full_name || 'N/A'}
        </Text>
        <Text style={styles.bookingAmount}>
            {booking?.currency === 'INR'
                ? `₹${booking?.amount + ".00" || 'N/A'}`
                : booking?.currency === 'USD'
                ? `$${booking?.amount || 'N/A'}`
                : booking?.amount || 'N/A'}
            </Text>
        {/* <Text style={styles.bookingAmount}>₹{booking?.amount || 'N/A'}</Text> */}
      </View>

      <View style={styles.bookingDetailsContainer}>
        <View style={styles.bookingRow}>
          <Text style={styles.bookingLabel}>Mobile:</Text>
          <Text style={styles.bookingValue} numberOfLines={1}>
            {booking?.userData?.userAccount?.mobile_number || 'N/A'}
          </Text>
        </View>

        <View style={styles.bookingRow}>
          <Text style={styles.bookingLabel}>Email:</Text>
          <Text style={styles.bookingValue} numberOfLines={1}>
            {booking?.userData?.userAccount?.email_id || 'N/A'}
          </Text>
        </View>

        <View style={styles.bookingRow}>
          <Text style={styles.bookingLabel}>Country:</Text>
          <Text style={styles.bookingValue}>{user?.country || 'N/A'}</Text>
        </View>

        <View style={styles.bookingRow}>
          <Text style={styles.bookingLabel}>Date:</Text>
          <Text style={styles.bookingValue}>
            {booking?.appointment_date || 'N/A'}
          </Text>
        </View>

        <View style={styles.bookingRow}>
          <Text style={styles.bookingLabel}>Slot Time:</Text>
          <Text style={styles.bookingValue}>
            {booking?.appointment_time_slot_master_id || 'N/A'}
          </Text>
        </View>

        <View style={styles.bookingRow}>
          <Text style={styles.bookingLabel}>Time:</Text>
          <Text style={styles.bookingValue}>
            {booking?.appointment_time || 'N/A'}
          </Text>
        </View>

        <View style={styles.bookingRow}>
          <Text style={styles.bookingLabel}>Type:</Text>
          <Text style={styles.bookingValue}>
            {booking?.appointment_type_id || 'N/A'}
          </Text>
        </View>

        <View style={styles.bookingRow}>
          <Text style={styles.bookingLabel}>Created At:</Text>
          <Text style={styles.bookingValue}>
            {booking?.createdAt
              ? `${new Date(booking?.createdAt).toISOString().split('T')[0]} (${
                  new Date(booking?.createdAt).toTimeString().split(' ')[0]
                })`
              : 'N/A'}
          </Text>
        </View>

        {/* <View style={styles.bookingRow}>
            <Text style={styles.bookingLabel}>Created At:</Text>
            <Text style={styles.bookingValue}>
                {booking?.createdAt
                ? booking.createdAt.split('T')[0]
                : 'N/A'}
            </Text>
        </View> */}
      </View>

      {/* <View style={styles.actionContainer}>
        <TouchableOpacity onPress={booking.buttonProps.onPress}>
          <Text>{booking.buttonProps.text}</Text>
        </TouchableOpacity>
      </View> */}
      <View style={styles.actionContainer}>
        <TouchableOpacity
          onPress={booking.buttonProps.onPress}
          disabled={btnLoadingId === booking.order_id}
        >
          {btnLoadingId === booking.order_id ? (
            <ActivityIndicator size="small" color="#490099" />
          ) : (
            <Text>{booking.buttonProps.text}</Text>
          )}
        </TouchableOpacity>
      </View>
    </CommonBox>
  );

  return (
     <ScrollView
        style={{ flex: 1, paddingHorizontal:20,paddingTop:10 }}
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
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#490099" />
          <Text style={styles.loadingText}>Loading bookings...</Text>
        </View>
      ) : processedBookings.length > 0 ? (
        <FlatList
          data={processedBookings}
          renderItem={renderBookingItem}
          keyExtractor={item =>
            item.order_id?.toString() || Math.random().toString()
          }
          scrollEnabled={false}
          showsVerticalScrollIndicator={false}
           // ✅ Pull Down Refresh
          // refreshing={refreshing}
          // onRefresh={onRefresh}

          // ✅ Important (because your list is short)
          contentContainerStyle={{ flexGrow: 1 }}
        />
      ) : (
        <View style={styles.noDataContainer}>
          <Text style={styles.noDataText}>No bookings found.</Text>
        </View>
      )}

      <ReportModal
        visible={modalVisible}
        booking={selectedBooking}
        user={user}
        onClose={handleCloseModal}
        onSuccess={() => {
          handleCloseModal();
          fetchData();
        }}
      />
    </ScrollView>
  );
};

const ReportModal = React.memo(
  ({ visible, booking, user, onClose, onSuccess }) => {
    const [message, setMessage] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async () => {
      if (!message.trim()) {
        Alert.alert('Error', 'Please enter a message');
        return;
      }

      setSubmitting(true);

      const data = {
        name: user?.full_name,
        id: booking?.order_id,
        number: booking?.userData?.userAccount?.mobile_number,
        email: booking?.userData?.userAccount?.email_id,
        message: message.trim(),
        country: user?.country,
      };

      try {
        const token = await AsyncStorage.getItem('token');
        const headers = token
          ? {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
              Accept: '*/*',
            }
          : {};

        const res = await axios.post(`${BOOKAPI}report/`, data, { headers });

        if (res.data.success) {
          Alert.alert(
            'Success',
            res.data.message || 'Report submitted successfully',
          );
          setMessage('');
          onSuccess();
        } else {
          Alert.alert('Error', 'Something went wrong');
        }
      } catch (err) {
        console.log('Submit error:', err);
        Alert.alert(
          'Error',
          'Unable to submit your message. Please try again.',
        );
      } finally {
        setSubmitting(false);
      }
    };

    return (
      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={onClose}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Leave Your Message</Text>
              <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                <Text style={styles.closeButtonText}>✕</Text>
              </TouchableOpacity>
            </View>

            <TextInput
              style={styles.textInput}
              placeholder="Type your message here..."
              placeholderTextColor="#999"
              value={message}
              onChangeText={setMessage}
              multiline
              numberOfLines={4}
              maxLength={500}
            />

            <View style={styles.submitButtonContainer}>
              <TouchableOpacity
                onPress={handleSubmit}
                disabled={submitting || !message.trim()}
              >
                <Text>{submitting ? 'Submitting...' : 'Submit'}</Text>
              </TouchableOpacity>
              {/* <SmallButton
                            text={submitting ? 'Submitting...' : 'Submit'}
                            onPress={handleSubmit}
                            disabled={submitting || !message.trim()}
                        /> */}
            </View>
          </View>
        </View>
      </Modal>
    );
  },
);

export default MyBookingScreen;
const styles = {
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  contentContainer: {
    paddingHorizontal: moderateScale(16),
    paddingVertical: verticalScale(10),
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: verticalScale(40),
  },
  loadingText: {
    marginTop: verticalScale(10),
    fontSize: ms(11),
    color: '#666',
    textAlign: 'center',
  },
  noDataContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: verticalScale(40),
  },
  noDataText: {
    fontSize: ms(11),
    color: '#666',
    textAlign: 'center',
  },
  bookingCard: {
    backgroundColor: '#fff',
    borderRadius: moderateScale(12),
    marginVertical: verticalScale(8),
    padding: moderateScale(16),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: verticalScale(2),
    },
    shadowOpacity: 0.1,
    shadowRadius: moderateScale(4),
    elevation: 3,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  bookingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: verticalScale(12),
    paddingBottom: verticalScale(8),
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  bookingName: {
    fontSize: ms(11),
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  bookingAmount: {
    fontSize: ms(11),
    fontWeight: '700',
    color: '#490099',
  },
  bookingDetailsContainer: {
    gap: verticalScale(8),
  },
  bookingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: verticalScale(2),
  },
  bookingLabel: {
    fontSize: ms(11),
    color: '#666',
    fontWeight: '500',
    flex: 1,
  },
  bookingValue: {
    fontSize: ms(11),
    color: '#333',
    flex: 2,
    textAlign: 'right',
  },
  actionContainer: {
    marginTop: verticalScale(12),
    paddingTop: verticalScale(12),
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    alignItems: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: moderateScale(20),
  },
  modalContainer: {
    backgroundColor: '#fff',
    borderRadius: moderateScale(16),
    padding: moderateScale(20),
    width: wp('90%'),
    maxWidth: moderateScale(400),
    maxHeight: hp('80%'),
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: verticalScale(16),
  },
  modalTitle: {
    fontSize: fs.title,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  closeButton: {
    width: moderateScale(32),
    height: moderateScale(32),
    borderRadius: moderateScale(16),
    backgroundColor: '#490099',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#fff',
    fontSize: fs.medium,
    fontWeight: '600',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: moderateScale(8),
    padding: moderateScale(12),
    fontSize: fs.medium,
    color: '#333',
    textAlignVertical: 'top',
    minHeight: verticalScale(100),
    marginBottom: verticalScale(16),
  },
  submitButtonContainer: {
    alignItems: 'center',
  },
};
