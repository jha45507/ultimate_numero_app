import React, { useEffect, useMemo, useState } from 'react';
import {
  Modal,
  View,
  Text,
  ScrollView,
  TouchableWithoutFeedback,
  Alert,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import {
  moderateScale,
  ms,
  scale,
  verticalScale,
} from 'react-native-size-matters';
import axios from 'axios';
import { BOOKAPI } from '@env';
import { SelectList } from 'react-native-dropdown-select-list';
import { Calendar } from 'react-native-calendars';
import dayjs from 'dayjs';
import { fs } from '../../../common/fontSize';
import { Colors } from '../../../common/color';
import { Button, Loading } from '../../../common/input';
import CountriesName from './countryName';
import { Warning } from '../../../common/UsingChaldeanSystemDisclaimer';
import { selectUser } from '../../../store/userSlice';
import { useSelector } from 'react-redux';
import { bookConsultationPayment } from '../../../functions/consultationPayment';

const AppointmentModal = ({
  modalVisible,
  setModalVisible,
  category,
  timing,
  country,
  navigation,
}) => {
  const [availableDates, setAvailableDates] = useState([]);
  const [slots, setSlots] = useState([]);
  const [details, setDetails] = useState({});
  const [selectedSlot, setSelectedSlot] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedCountry, setSelectedCountry] = useState("IN");
  const [loading, setLoading] = useState(false);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const user = useSelector(selectUser);

  const allowedDates = useMemo(
    () =>
      availableDates
        ?.map(date => {
          const future = new Date();
          future.setDate(future.getDate() + 15);
          const d = new Date(date);
          return d.getDay() !== 0 && d >= future
            ? dayjs(d).format('YYYY-MM-DD')
            : null;
        })
        .filter(Boolean),
    [availableDates],
  );

  const markedDates = useMemo(() => {
    const marked = {};
    allowedDates.forEach(d => {
      marked[d] = {
        marked: true,
        dotColor: '#00adf5',
        customStyles: {
          container: {
            backgroundColor: d === selectedDate ? '#00adf5' : '#e0f7ff',
            borderRadius: 8,
          },
          text: {
            color: d === selectedDate ? '#fff' : '#000',
            fontWeight: d === selectedDate ? 'bold' : 'normal',
          },
        },
      };
    });
    return marked;
  }, [allowedDates, selectedDate]);

  useEffect(() => {
    if (modalVisible) {
      fetchAvailableDates();
      fetchPaymentDetails(selectedCountry);
    }
  }, [modalVisible]);

  useEffect(() => {
    if (selectedCountry) {
      fetchPaymentDetails(selectedCountry);
      setSelectedDate('');
      setSelectedSlot('');
    }
  }, [selectedCountry]);

  useEffect(() => {
    if (selectedDate) {
      fetchSlots(selectedDate);
      setSelectedSlot('');
    }
  }, [selectedDate]);

  const fetchAvailableDates = async () => {
    try {
      const res = await axios.get(`${BOOKAPI}availableDates`);
      if (res?.data?.success) {
        setAvailableDates(res.data.data[0].adate);
      }
    } catch (err) {
      console.log('Date fetch error', err);
    }
  };

  const getFinalCountryCode = () => {
    if (selectedCountry === 'IN') {
      return 'IN';
    } else {
      return 'AE';
    }
  };

  const fetchPaymentDetails = async () => {
    try {
      const finalCountry = getFinalCountryCode();
      //  const finalCountry = selectedCountry === 'IN' ? 'IN' : 'AE';
      const url = `${BOOKAPI}paymentDetails/query?category=${category}&country=${finalCountry}&time=${timing}`;
      console.log("print-url",url)
      const res = await axios.get(url);
      console.log("Payment API:", res);
      if (res?.data?.success) setDetails(res.data.data || {});
      console.log('check-payment-details',res?.data)
    } catch (err) {
      console.log('Payment fetch error', err);
    }
  };

  const fetchSlots = async date => {
    try {
      const iso = dayjs(date).format('YYYY-MM-DD');
      const res = await axios.get(
        `${BOOKAPI}timeslot/available?appointment_date=${iso}&appointment_time=${timing}`,
      );
      if (res?.data?.success) {
        setSlots(res.data.data.map(s => s.slotTime));
      }
    } catch (err) {
      console.log('Slot fetch error', err);
    }
  };

//   const payment = () => {
//     try {
//     const price = details?.total_price?.split(' ')[0];
//     const currentCountry = selectedCountry || country;

//     if (!selectedDate) return Alert.alert('Please select a date');
//     if (!selectedSlot) return Alert.alert('Please select a slot');
//     if (currentCountry !== 'IN' && category === 'Face To Face') {
//       return Alert.alert(
//         'Face To Face Consultation is only available in India',
//       );
//     }

//     paySubmit(selectedDate,selectedSlot,timing,category,currentCountry,price,navigation,setLoading,);

//    } catch (error) {
//          console.log(error.message);
//          Alert.alert("Error processing payment. Please try again.");
//          setPaymentLoading(false);
//     } finally {
//          setPaymentLoading(false);
//     }
//   };

// const handlePayment = () => {
//     try {
//     const price = details?.total_price?.split(' ')[0];
//     const currentCountry = selectedCountry || country;

//     if (!selectedDate) return Alert.alert('Please select a date');
//     if (!selectedSlot) return Alert.alert('Please select a slot');
//     if (currentCountry !== 'IN' && category === 'Face To Face') {
//       return Alert.alert(
//         'Face To Face Consultation is only available in India',
//       );
//     }

//     bookConsultationPayment(
//       selectedDate,
//       selectedSlot,
//       timing,
//       category,
//       currentCountry,
//       price,
//       user,
//       navigation,
//       setLoading,
//     );
//        } catch (error) {
//          console.log(error.message);
//          Alert.alert("Error processing payment. Please try again.");
//          setPaymentLoading(false);
//     } finally {
//          setPaymentLoading(false);
//     }
//   //   navigation.navigate('ConsultationPaymentStatus', 
//   //     {
//   //     selectedDate,
//   //     selectedSlot,
//   //     timing,
//   //     category,
//   //     country: selectedCountry || country,
//   //     price: details?.total_price?.split(' ')[0],
//   //   }
//   // );
//   setModalVisible(false)
//   };

const handlePayment =  () => {
  const price = details?.total_price?.split(' ')[0];
  const currentCountry = selectedCountry || country;
  console.log('ckeck--curr-country',currentCountry);
  if (!selectedDate) return Alert.alert('Please select a date');
  if (!selectedSlot) return Alert.alert('Please select a slot');

  if (currentCountry !== 'IN' && category === 'Face To Face') {
    return Alert.alert(
      'Face To Face Consultation is only available in India',
    );
  }

  try {
    setLoading(true); // ✅ start loading
     bookConsultationPayment(
      selectedDate,
      selectedSlot,
      timing,
      category,
      currentCountry,
      price,
      user,
      navigation,
      setLoading,
      setModalVisible // ✅ pass this
    );

  } catch (error) {
    console.log(error);
    setLoading(false);
    Alert.alert("Payment failed. Try again.");
  }
};


  return (
    <Modal
      visible={modalVisible}
      transparent
      animationType="slide"
      onRequestClose={() => setModalVisible(false)}>

      <View style={styles.overlay}>
        <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
          <View />
        </TouchableWithoutFeedback>

        <View style={styles.modalContent}>
            <View style={styles.header}>
              <Text style={styles.title}>Appointment</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text style={styles.close}>✕</Text>
              </TouchableOpacity>
            </View>
          <ScrollView bounces={false}>
            {/* <View style={styles.header}>
              <Text style={styles.title}>Appointment</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text style={styles.close}>✕</Text>
              </TouchableOpacity>
            </View> */}

            <View style={styles.inner}>
              <CountriesName
                button={false}
                selectedCountry={selectedCountry}
                setSelectedCountry={setSelectedCountry}
              />

              <View style={styles.row}>
                <View style={styles.box}>
                  <Text style={styles.boxText}>{category}</Text>
                </View>
                <View style={styles.box}>
                  <Text style={styles.boxText}>{timing}</Text>
                </View>
              </View>

              <Text style={styles.heading}>Select a Date</Text>

              <Calendar
                style={{
                  borderWidth: 0.2,
                  borderColor: 'gray',
                  borderRadius: 5,
                  height: ms(340),
                }}
                onDayPress={({ dateString }) => {
                  if (allowedDates.includes(dateString)) {
                    setSelectedDate(dateString);
                  } else {
                    Alert.alert('Only highlighted dates are available');
                  }
                }}
                markedDates={markedDates}
                markingType="custom"
                theme={calendarTheme}
              />

              {selectedDate && (
                <Text style={styles.selected}>
                  Selected: {selectedDate}
                </Text>
              )}

              {category === 'Face To Face' && selectedCountry === 'IN' && (
                <View>
                  <View style={{ marginVertical: verticalScale(10) }}>
                    <SelectList
                      setSelected={setSelectedSlot}
                      data={slots}
                      save="value"
                      search={false}
                      placeholder="Select a Slot"
                      boxStyles={{
                        // paddingTop: verticalScale(10),
                        // paddingBottom: verticalScale(8),
                        paddingHorizontal:10,
                        alignItems:'center',
                        borderColor: '#D1D5DB',
                        borderRadius: 8,
                        backgroundColor: '#fff',
                      }}
                      dropdownStyles={{
                        borderColor: '#D1D5DB',
                        borderRadius: 8,
                        backgroundColor: '#fff',
                        borderWidth: 1,
                        elevation: 3,
                      }}
                      dropdownTextStyles={{
                        fontSize: fs.sm,
                        color: Colors.gray,
                      }}
                      inputStyles={{
                        fontSize: fs.sm,
                        color: Colors.gray,
                      }}
                    />
                  </View>

                  <PriceBlock
                    details={details}
                    country={selectedCountry || country}
                  />
                  {/* 
                  {loading ? (
                    <Loading />
                  ) : (
                    <View style={{ paddingBottom: ms(15) }}>
                      <Button
                        text="MAKE ONLINE PAYMENT"
                        onPress={handlePayment}
                      />
                    </View>
                  )} */}
                  <Button
                      text={loading ? "Processing..." : "MAKE ONLINE PAYMENT"}
                      onPress={handlePayment}
                      disabled={loading}
                    />

                  <Warning containerStyle={{marginBottom:ms(20)}} title='Note: ' text={`For written report (soft copy), INR 20,000/- will be charged. Report will be available within 4 days post payment.`}/>

                  {/* <Text style={styles.note}>
                    Note: For written report (soft copy), INR 20,000/- will
                    be charged. Report will be available within 4 days post
                    payment.
                  </Text> */}
                </View>
              )}

              {category === 'Online' && selectedCountry === 'IN' && (
                <View>
                  <View style={{ marginVertical: verticalScale(10) }}>
                    <SelectList
                      setSelected={setSelectedSlot}
                      data={slots}
                      save="value"
                      search={false}
                      placeholder="Select a Slot"
                    //   boxStyles={{ paddingVertical: verticalScale(12) }}
                    //   dropdownStyles={{
                    //     borderWidth: 0,
                    //     elevation: 3,
                    //     backgroundColor: 'red',
                    //   }}
                     boxStyles={{
                        // paddingTop: verticalScale(10),
                        // paddingBottom: verticalScale(8),
                        paddingHorizontal:10,
                        alignItems:'center',
                        borderColor: '#D1D5DB',
                        borderRadius: 8,
                        backgroundColor: '#fff',
                      }}
                      dropdownStyles={{
                        borderColor: '#D1D5DB',
                        borderRadius: 8,
                        backgroundColor: '#fff',
                        borderWidth: 1,
                        elevation: 3,
                      }}
                      dropdownTextStyles={{
                        fontSize: fs.sm,
                        color: Colors.gray,
                      }}
                      inputStyles={{
                        fontSize: fs.sm,
                        color: Colors.gray,
                      }}
                    />
                  </View>

                  <PriceBlock
                    details={details}
                    country={selectedCountry || country}
                  />

                  {/* {loading ? (
                    <Loading />
                  ) : (
                    <View style={{ paddingBottom: ms(15) }}>
                      <Button
                        text="MAKE ONLINE PAYMENT"
                        onPress={handlePayment}
                      />
                    </View>
                  )} */}
                  <Button
                    text={loading ? "Processing..." : "MAKE ONLINE PAYMENT"}
                    onPress={handlePayment}
                    disabled={loading}
                  />
                  {/* <View style={{matrginBottom:20}}></View> */}


                   <Warning containerStyle={{marginBottom:ms(20)}} title='Note: ' text={`For written report (soft copy), INR 20,000/- will be charged. Report will be available within 4 days post payment.`}/>

                  {/* <Text style={styles.note}>
                    Note: For written report (soft copy), INR 20,000/- will
                    be charged. Report will be available within 4 days post
                    payment.
                  </Text> */}
                </View>
              )}

              {category === 'Online' && selectedCountry !== 'IN' && (
                <View>
                  <View style={{ marginVertical: verticalScale(10) }}>
                    <SelectList
                      setSelected={setSelectedSlot}
                      data={slots}
                      save="value"
                      search={false}
                      placeholder="Select a Slot"
                    //   boxStyles={{ paddingVertical: verticalScale(12) }}
                    //   dropdownStyles={{
                    //     borderWidth: 0,
                    //     elevation: 3,
                    //     backgroundColor: 'white',
                    //   }}
                     boxStyles={{
                        // paddingTop: verticalScale(10),
                        // paddingBottom: verticalScale(8),
                        paddingHorizontal:10,
                        alignItems:'center',
                        borderColor: '#D1D5DB',
                        borderRadius: 8,
                        backgroundColor: '#fff',
                      }}
                      dropdownStyles={{
                        borderColor: '#D1D5DB',
                        borderRadius: 8,
                        backgroundColor: '#fff',
                        borderWidth: 1,
                        elevation: 3,
                      }}
                      dropdownTextStyles={{
                        fontSize: fs.sm,
                        color: Colors.gray,
                      }}
                      inputStyles={{
                        fontSize: fs.sm,
                        color: Colors.gray,
                      }}
                    />
                  </View>

                  <PriceBlock
                    details={details}
                    country={selectedCountry || country}
                  />

                  {/* {loading ? (
                    <Loading />
                  ) : (
                    <View style={{ paddingBottom: ms(15) }}>
                      <Button
                        text="MAKE ONLINE PAYMENT"
                        onPress={handlePayment}
                      />
                    </View>
                  )} */}
                  <Button
                    text={loading ? "Processing..." : "MAKE ONLINE PAYMENT"}
                    onPress={handlePayment}
                    disabled={loading}
                  />

                </View>
              )}

              {category === 'Face To Face' && selectedCountry !== 'IN' && (
                <Text
                  style={{
                    textAlign: 'center',
                    paddingVertical: ms(10),
                    fontSize: fs.es,
                    fontWeight: 'bold',
                    // backgroundColor: Colors.red,
                    // borderRadius: 5,
                    // elevation: 4,
                    color: 'red',
                    marginTop: ms(5),
                  }}>
                  Face To Face Consultation Only Available For India
                </Text>
              )}
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>

  )
};

export default AppointmentModal;

// Price Block
const PriceBlock = ({ details, country }) => (
  <View style={{ marginVertical: verticalScale(0) }}>
    <Row label="Total Price" value={details.total_price} />
    {country === 'IN' && (
      <>
        <Row label="Amount (Without GST)" value={details.no_gst} />
        <Row label="GST (18%)" value={details.gst} />
      </>
    )}
  </View>
);

const Row = ({ label, value }) => (
  <View style={styles.priceRow}>
    <Text style={styles.label}>{label}</Text>
    <Text style={styles.value}>{value}</Text>
  </View>
);

// Styles
const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: moderateScale(16),
    borderTopRightRadius: moderateScale(16),
    maxHeight: '80%',
    paddingBottom:ms(20),
  },
  inner: {
    paddingHorizontal: ms(15),
    paddingBottom:20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: scale(20),
    alignItems: 'center',
  },
  title: {
    fontSize: fs.sm,
    fontWeight: 'bold',
    color: 'gray',
  },
  close: {
    fontSize: fs.l,
    color: 'gray',
    fontWeight: 'bold',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: verticalScale(10),
  },
  box: {
    width: '48%',
    borderWidth: 1,
    borderRadius: moderateScale(8),
    paddingVertical: verticalScale(10),
    alignItems: 'center',
    borderColor: 'gray',
  },
  boxText: {
    fontSize: fs.s,
  },
  heading: {
    fontSize: fs.s,
    fontWeight: '600',
    marginVertical: verticalScale(8),
  },
  selected: {
    marginTop: verticalScale(10),
    fontSize: fs.es,
    color: '#00adf5',
    fontWeight: '600',
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: verticalScale(4),
  },
  label: {
    fontSize: fs.s,
    color: Colors.theme,
    fontWeight: '600',
  },
  value: {
    fontSize: fs.s,
    color: Colors.purple,
    fontWeight: '600',
  },
  note: {
    fontSize: fs.es,
    color: 'gray',
    marginVertical: verticalScale(10),
    lineHeight: verticalScale(18),
  },
});

const calendarTheme = {
  calendarBackground: '#ffffff',
  selectedDayBackgroundColor: '#00adf5',
  selectedDayTextColor: '#ffffff',
  todayTextColor: '#00adf5',
  dayTextColor: '#2d4150',
  textDisabledColor: '#d9e1e8',
  arrowColor: '#00adf5',
  monthTextColor: '#00adf5',
  textMonthFontWeight: 'bold',
  textDayFontSize: fs.es,
  textMonthFontSize: fs.es,
  textDayHeaderFontSize: fs.es,
};
