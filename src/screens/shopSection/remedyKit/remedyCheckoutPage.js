import React, { useCallback, useEffect, useMemo, useState, memo, useRef } from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Image,
  TextInput,
  SafeAreaView,
} from 'react-native';
import { useSelector } from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';
import Toast from 'react-native-toast-message';
import { ms, verticalScale } from 'react-native-size-matters';
import DropDownPicker from 'react-native-dropdown-picker';

import Wrapper from '../../Wrapper';
import GradientButton from '../../../common/gradientBtn';
import Icon from '../../../common/icons';
import { Colors } from '../../../common/color';
import { selectUser } from '../../../store/userSlice';
import { selectRemedyKit } from '../../../store/shop/remedyKitSlice';
import { addAddress, fetchAddresses } from '../../../utils/shopApi';
import { createOrderAndMakePayment } from '../../../functions/Payment';
import { useAddressForm } from '../../../hooks/useAddressForm';
import { imgPlaceholder } from '../../../common/images';
import { formatProductImageURL } from '../../../utils/formatImageURL';
import { fs } from '../../../common/fontSize';
import axios from 'axios';
import { API } from '@env';
import useCurrency from '../../../hooks/useCurrency';

const STEPS = ['Address', 'Payment', 'Confirm'];

const EMPTY_ADDRESS = {
  fullName: '',
  phone: '',
  alternatePhone: '',
  pincode: '',
  city: '',
  state: '',
  fullAddress: '',
};

// ─────────────────────────────────────────────────────────────
// STEP INDICATOR
// ─────────────────────────────────────────────────────────────

const StepIndicator = memo(({ currentStep }) => (
  <View style={si.row}>
    {STEPS.map((label, i) => (
      <React.Fragment key={label}>
        <View style={si.stepWrap}>
          <View
            style={[
              si.circle,
              i < currentStep && si.circleCompleted,
              i === currentStep && si.circleActive,
            ]}
          >
            {i < currentStep ? (
              <Icon type="Feather" name="check" size={13} color="#fff" />
            ) : (
              <Text
                style={[
                  si.num,
                  i === currentStep && {
                    color: '#fff',
                  },
                ]}
              >
                {i + 1}
              </Text>
            )}
          </View>

          <Text
            style={[
              si.label,
              i <= currentStep && {
                color: Colors.primary,
                fontWeight: '600',
              },
            ]}
          >
            {label}
          </Text>
        </View>

        {i < STEPS.length - 1 && (
          <View
            style={[
              si.line,
              i < currentStep && {
                backgroundColor: Colors.primary,
              },
            ]}
          />
        )}
      </React.Fragment>
    ))}
  </View>
));

// ─────────────────────────────────────────────────────────────
// ADDRESS CARD
// ─────────────────────────────────────────────────────────────

const AddressCard = memo(({ addr, selected, onSelect }) => (
  <TouchableOpacity
    activeOpacity={0.85}
    style={[ac.card, selected && ac.cardSelected]}
    onPress={() => onSelect(addr._id)}
  >
    <View style={ac.radio}>
      <View style={[ac.radioInner, selected && ac.radioInnerSelected]} />
    </View>

    <View style={ac.info}>
      <Text style={ac.name}>{addr.fullName}</Text>

      <Text style={ac.meta}>{addr.phone}</Text>

      <Text style={ac.meta}>
        {addr.fullAddress}, {addr.city}, {addr.state} - {addr.pincode}
      </Text>
    </View>
  </TouchableOpacity>
));

// ─────────────────────────────────────────────────────────────
// PAYMENT METHODS
// ─────────────────────────────────────────────────────────────

const PAYMENT_METHODS = [
  {
    value: 'online',
    title: 'Online Payment',
    desc: 'Pay securely via Razorpay (UPI, Cards, Netbanking)',
    icon: '💳',
    disabled: false,
  },
  {
    value: 'cod',
    title: 'Cash on Delivery',
    desc: 'Currently unavailable',
    icon: '📦',
    disabled: true,
  },
];

// ─────────────────────────────────────────────────────────────
// SCREEN
// ─────────────────────────────────────────────────────────────

const RemedyKitCheckoutPage = ({ navigation }) => {
  const user = useSelector(selectUser);
  const remedyKit = useSelector(selectRemedyKit);

  const [step, setStep] = useState(0);

  const [addresses, setAddresses] = useState([]);
  const [loadingAddress, setLoadingAddress] = useState(true);

  const [selectedAddressId, setSelectedAddressId] = useState(null);

  const [showForm, setShowForm] = useState(false);

  const [addressForm, setAddressForm] = useState({
    ...EMPTY_ADDRESS,
  });

  const [errors, setErrors] = useState({});

  const [stateOpen, setStateOpen] = useState(false);

  const [cityOpen, setCityOpen] = useState(false);

  const { states, cities, loadingCities, loadCitiesForStateName } =
    useAddressForm();
  const { currency, currencySymbol, getPrice, getDiscountPrice } = useCurrency();
  const [paymentMethod, setPaymentMethod] = useState('online');

  const [processing, setProcessing] = useState(false);

  const allItems = useMemo(() => {
    return remedyKit?.items ? Object.values(remedyKit.items).flat() : [];
  }, [remedyKit]);

  // const itemTotal = remedyKit?.itemTotal || 0;
  // const total = remedyKit?.itemDiscountTotal || 0;

  // const totalSavings = itemTotal - total;
  const [shippingRate, setShippingRate] = useState(null);
  const [courierId, setCourierId] = useState(null);
  const [courierName, setCourierName] = useState(null);
  const [courierLogo, setCourierLogo] = useState(null);
  const [shippingLoading, setShippingLoading] = useState(false);
  const [shippingError, setShippingError] = useState(null);
  const shippingAbortRef = useRef(null);

  const itemTotal = getPrice(remedyKit?.itemTotal);
  const kitDiscountTotal = getDiscountPrice(remedyKit?.itemDiscountTotal);
  const deliveryCharge = shippingRate ?? null;
  const total = kitDiscountTotal + (deliveryCharge ?? 0);
  const totalSavings = itemTotal - kitDiscountTotal;

  // ─────────────────────────────────────────────────────────────
  // LOAD ADDRESSES
  // ─────────────────────────────────────────────────────────────

  // ── Fetch shipping rate when address or remedyKit changes ─────
  useEffect(() => {
    const kitId = remedyKit?._id;
    if (!selectedAddressId || !kitId) {
      setShippingRate(null);
      setCourierId(null);
      setCourierName(null);
      setCourierLogo(null);
      setShippingError(null);
      return;
    }
    if (shippingAbortRef.current) {
      shippingAbortRef.current.abort();
    }
    const controller = new AbortController();
    shippingAbortRef.current = controller;

    const fetchRate = async () => {
      setShippingLoading(true);
      setShippingError(null);
      try {
        const { data } = await axios.post(API +
          '/courier/shipping-rate',
          { kitId, addressId: selectedAddressId },
          { signal: controller.signal }
        );
        if (data.success) {
          setShippingRate(Math.ceil(data.data.bestOption.total_charges));
          setCourierId(data.data.bestOption.id);
          setCourierName(data.data.bestOption.name);
          setCourierLogo(data.data.bestOption.image);
        } else {
          setShippingError('Could not fetch shipping charges');
        }
      } catch (err) {
        if (err.name !== 'CanceledError' && err.code !== 'ERR_CANCELED' && err.name !== 'AbortError') {
          setShippingError(err.response?.data?.message || 'Failed to fetch shipping charges');
        }
      } finally {
        if (!controller.signal.aborted) {
          setShippingLoading(false);
        }
      }
    };

    fetchRate();
    return () => controller.abort();
  }, [selectedAddressId, remedyKit?._id]);

  // ── Pincode → auto-fill state & city ─────────────────────────
  const handlePincodeChange = useCallback(
    async (pincode) => {
      try {
        const res = await fetch(`https://api.postalpincode.in/pincode/${pincode}`);
        const json = await res.json();
        if (json?.[0]?.Status === 'Success') {
          const postOffice = json[0].PostOffice?.[0];
          if (postOffice) {
            const stateName = postOffice.State;
            const districtName = postOffice.District;
            setAddressForm(prev => ({ ...prev, state: stateName, city: districtName }));
            loadCitiesForStateName(stateName);
            setErrors(prev => ({ ...prev, pincode: '', state: '', city: '' }));
          }
        }
      } catch {
        // silent fail — user can still select manually
      }
    },
    [loadCitiesForStateName]
  );

  const loadAddresses = useCallback(async () => {
    try {
      setLoadingAddress(true);

      const { data } = await fetchAddresses();

      const list = data?.data || [];

      setAddresses(list);

      const defaultAddress = list.find(a => a.isDefault) || list[0];

      if (defaultAddress) {
        setSelectedAddressId(defaultAddress._id);
      }
    } catch (err) {
      Toast.show({
        type: 'error',
        text1: 'Failed to load addresses',
      });
    } finally {
      setLoadingAddress(false);
    }
  }, []);

  useEffect(() => {
    loadAddresses();
  }, [loadAddresses]);

  // ─────────────────────────────────────────────────────────────
  // VALIDATE FORM
  // ─────────────────────────────────────────────────────────────

  const validateForm = () => {
    const newErrors = {};

    const {
      fullName,
      phone,
      alternatePhone,
      pincode,
      city,
      state,
      fullAddress,
    } = addressForm;

    if (!fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    } else if (!/^[A-Za-z ]+$/.test(fullName)) {
      newErrors.fullName = 'Only letters allowed';
    } else if (fullName.trim().length < 3) {
      newErrors.fullName = 'Name too short';
    }

    if (!phone) {
      newErrors.phone = 'Phone is required';
    } else if (!/^[6-9]\d{9}$/.test(phone)) {
      newErrors.phone = 'Invalid phone number';
    }

    if (alternatePhone) {
      if (!/^[6-9]\d{9}$/.test(alternatePhone)) {
        newErrors.alternatePhone = 'Invalid alternate phone';
      } else if (alternatePhone === phone) {
        newErrors.alternatePhone = 'Phone and alternate phone cannot be same';
      }
    }

    if (!pincode) {
      newErrors.pincode = 'Pincode is required';
    } else if (!/^\d{6}$/.test(pincode)) {
      newErrors.pincode = 'Pincode must be 6 digits';
    }

    if (!city.trim()) {
      newErrors.city = 'City is required';
    }

    if (!state.trim()) {
      newErrors.state = 'State is required';
    }

    if (!fullAddress.trim()) {
      newErrors.fullAddress = 'Address is required';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // ─────────────────────────────────────────────────────────────
  // SAVE ADDRESS
  // ─────────────────────────────────────────────────────────────

  const handleSaveAddress = async () => {
    if (!validateForm()) return;

    try {
      await addAddress(addressForm);

      Toast.show({
        type: 'success',
        text1: 'Address Saved',
      });

      setShowForm(false);

      setAddressForm({
        ...EMPTY_ADDRESS,
      });

      setErrors({});

      await loadAddresses();
    } catch (err) {
      Toast.show({
        type: 'error',
        text1: err.response?.data?.message || 'Failed to save address',
      });
    }
  };

  // ─────────────────────────────────────────────────────────────
  // PLACE ORDER
  // ─────────────────────────────────────────────────────────────

  const handlePlaceOrder = useCallback(async () => {
    if (!user?._id) {
      Toast.show({
        type: 'error',
        text1: 'Please login first',
      });

      navigation.navigate('Login');

      return;
    }

    const selectedAddress = addresses.find(a => a._id === selectedAddressId);

    if (!selectedAddress) {
      Toast.show({
        type: 'error',
        text1: 'Select delivery address',
      });

      setStep(0);

      return;
    }

    if (shippingRate === null || shippingLoading) {
      Toast.show({ type: 'error', text1: 'Please wait for shipping charges to load' });
      return;
    }

    setProcessing(true);

    try {
      const paymentData = {
        amount: total,
        notes: ['ecom'],
        platform: 'mobile',
      };

      const userData = {
        addressId: selectedAddress._id,
        //shippingCharge: 0,
        shippingCharge: shippingRate,
        courier_id: courierId,
        courier_name: courierName,
        courier_logo: courierLogo,
        notes: '',
        isRemedyKit: true,
        missingNumber: remedyKit?.missingNumber || [],
      };

      await createOrderAndMakePayment(
        paymentData,
        userData,
        user,
        'remedyKit',
        navigation,
      );
    } catch (err) {
      Toast.show({
        type: 'error',
        text1: 'Error processing payment. Please try again.',
      });

      setProcessing(false);
    }
  }, [addresses, selectedAddressId, user, total, shippingRate, shippingLoading, courierId, courierName, courierLogo, remedyKit]);
  // }, [addresses, selectedAddressId, user, total, remedyKit]);

  // ─────────────────────────────────────────────────────────────
  // EMPTY
  // ─────────────────────────────────────────────────────────────

  if (!allItems?.length) {
    return (
      <Wrapper>
        <View style={styles.emptyWrap}>
          <Icon type="Feather" name="shopping-cart" size={60} color="#ccc" />

          <Text style={styles.emptyTitle}>No Remedy Kit Found</Text>

          <GradientButton
            text="View Remedy Kit"
            style={{ marginTop: 16 }}
            onPress={() => navigation.navigate('RemedyKit')}
          />
        </View>
      </Wrapper>
    );
  }

  // ─────────────────────────────────────────────────────────────
  // UI
  // ─────────────────────────────────────────────────────────────

  return (
    <SafeAreaView style={styles.flex}>
      {/* <Wrapper> */}
      <StepIndicator currentStep={step} />

      <ScrollView
        contentContainerStyle={{
          padding: 12,
          paddingBottom: 80,
        }}
        // showsVerticalScrollIndicator={false}
        // keyboardShouldPersistTaps="handled"
      >
        {/* ───────────────── ADDRESS STEP ───────────────── */}

        {step === 0 && (
          <View style={styles.stepCard}>
            <Text style={styles.stepTitle}>Delivery Address</Text>

            {loadingAddress ? (
              <ActivityIndicator
                color={Colors.primary}
                style={{ marginVertical: 20 }}
              />
            ) : (
              addresses.map(addr => (
                <AddressCard
                  key={addr._id}
                  addr={addr}
                  selected={selectedAddressId === addr._id}
                  onSelect={setSelectedAddressId}
                />
              ))
            )}

            {!showForm ? (
              <TouchableOpacity
                style={styles.addNewBtn}
                onPress={() => setShowForm(true)}
              >
                <Text style={styles.addNewBtnText}>+ Add New Address</Text>
              </TouchableOpacity>
            ) : (
              <View style={styles.formCard}>
                <Text style={styles.formTitle}>New Address</Text>

                {/* FULL NAME */}

                <View style={{ marginBottom: 10 }}>
                  <Text style={styles.inputLabel}>Full Name</Text>

                  <TextInput
                    style={[
                      styles.input,
                      errors?.fullName && {
                        borderColor: 'red',
                      },
                    ]}
                    placeholder="Full Name"
                    placeholderTextColor="#bbb"
                    value={addressForm.fullName}
                    onChangeText={t => {
                      if (t.startsWith(' ')) return;

                      setAddressForm(prev => ({
                        ...prev,
                        fullName: t,
                      }));

                      if (errors?.fullName) {
                        setErrors(prev => ({
                          ...prev,
                          fullName: '',
                        }));
                      }
                    }}
                  />

                  {errors?.fullName ? (
                    <Text style={styles.errorText}>{errors.fullName}</Text>
                  ) : null}
                </View>

                {/* PHONE */}

                <View style={{ marginBottom: 10 }}>
                  <Text style={styles.inputLabel}>Phone</Text>

                  <TextInput
                    style={[
                      styles.input,
                      errors?.phone && {
                        borderColor: 'red',
                      },
                    ]}
                    placeholder="Phone"
                    placeholderTextColor="#bbb"
                    keyboardType="number-pad"
                    maxLength={10}
                    value={addressForm.phone}
                    onChangeText={t => {
                      const value = t.replace(/[^0-9]/g, '');

                      setAddressForm(prev => ({
                        ...prev,
                        phone: value,
                      }));

                      if (errors?.phone) {
                        setErrors(prev => ({
                          ...prev,
                          phone: '',
                        }));
                      }
                    }}
                  />

                  {errors?.phone ? (
                    <Text style={styles.errorText}>{errors.phone}</Text>
                  ) : null}
                </View>

                {/* ALTERNATE PHONE */}

                <View style={{ marginBottom: 10 }}>
                  <Text style={styles.inputLabel}>
                    Alternate Phone (Optional)
                  </Text>

                  <TextInput
                    style={[
                      styles.input,
                      errors?.alternatePhone && {
                        borderColor: 'red',
                      },
                    ]}
                    placeholder="Alternate Phone"
                    placeholderTextColor="#bbb"
                    keyboardType="number-pad"
                    maxLength={10}
                    value={addressForm.alternatePhone}
                    onChangeText={t => {
                      const value = t.replace(/[^0-9]/g, '');

                      setAddressForm(prev => ({
                        ...prev,
                        alternatePhone: value,
                      }));

                      if (errors?.alternatePhone) {
                        setErrors(prev => ({
                          ...prev,
                          alternatePhone: '',
                        }));
                      }
                    }}
                  />

                  {errors?.alternatePhone ? (
                    <Text style={styles.errorText}>
                      {errors.alternatePhone}
                    </Text>
                  ) : null}
                </View>

                {/* PINCODE */}

                <View style={{ marginBottom: 10 }}>
                  <Text style={styles.inputLabel}>Pincode</Text>

                  <TextInput
                    style={[
                      styles.input,
                      errors?.pincode && {
                        borderColor: 'red',
                      },
                    ]}
                    placeholder="Pincode"
                    placeholderTextColor="#bbb"
                    keyboardType="number-pad"
                    maxLength={6}
                    value={addressForm.pincode}
                    onChangeText={t => {
                      const value = t.replace(/[^0-9]/g, '');

                      setAddressForm(prev => ({ ...prev, pincode: value }));

                      if (errors?.pincode) {
                        setErrors(prev => ({ ...prev, pincode: '' }));
                      }

                      // Auto-fill state & city when 6 digits entered
                      if (value.length === 6) {
                        handlePincodeChange(value);
                      }
                    }}
                    // onChangeText={t => {
                    //   const value = t.replace(/[^0-9]/g, '');

                    //   setAddressForm(prev => ({
                    //     ...prev,
                    //     pincode: value,
                    //   }));

                    //   if (errors?.pincode) {
                    //     setErrors(prev => ({
                    //       ...prev,
                    //       pincode: '',
                    //     }));
                    //   }
                    // }}
                  />

                  {errors?.pincode ? (
                    <Text style={styles.errorText}>{errors.pincode}</Text>
                  ) : null}
                </View>

                {/* STATE */}

                <View
                  style={{
                    marginBottom: 10,
                    //zIndex: 3000,
                  }}
                >
                  <Text style={styles.inputLabel}>State</Text>

                  <DropDownPicker
                    open={stateOpen}
                    value={addressForm.state}
                    items={states.map(item => ({
                      label: item?.name,
                      value: item?.name,
                    }))}
                    setOpen={setStateOpen}
                    setValue={() => {}}
                    onSelectItem={item => {
                      setAddressForm(prev => ({
                        ...prev,
                        state: item.value,
                        city: '',
                      }));

                      loadCitiesForStateName(item.value);

                      if (errors?.state) {
                        setErrors(prev => ({
                          ...prev,
                          state: '',
                        }));
                      }
                    }}
                    placeholder="Select State"
                    listMode="SCROLLVIEW"
                    dropDownDirection="BOTTOM"
                    maxHeight={400}
                    scrollViewProps={{
                      nestedScrollEnabled: true,
                      showsVerticalScrollIndicator: true,
                      indicatorStyle: 'black', // ios
                      persistentScrollbar: true, // android
                    }}
                    style={[
                      styles.dropdown,
                      errors?.state && {
                        borderColor: 'red',
                      },
                    ]}
                    dropDownContainerStyle={styles.dropdownContainer}
                  />

                  {errors?.state ? (
                    <Text style={styles.errorText}>{errors.state}</Text>
                  ) : null}
                </View>

                {/* CITY */}

                <View
                  style={{
                    marginBottom: 10,
                    //zIndex: 2000,
                  }}
                >
                  <Text style={styles.inputLabel}>City</Text>

                  <DropDownPicker
                    open={cityOpen}
                    value={addressForm.city}
                    items={cities.map(item => ({
                      label: item.name,
                      value: item.name,
                    }))}
                    setOpen={setCityOpen}
                    setValue={() => {}}
                    onSelectItem={item => {
                      setAddressForm(prev => ({
                        ...prev,
                        city: item.value,
                      }));

                      if (errors?.city) {
                        setErrors(prev => ({
                          ...prev,
                          city: '',
                        }));
                      }
                    }}
                    placeholder={
                      !addressForm.state
                        ? 'Select state first'
                        : loadingCities
                        ? 'Loading cities...'
                        : 'Select City'
                    }
                    listMode="SCROLLVIEW"
                    dropDownDirection="BOTTOM"
                    maxHeight={350}
                    disabled={!addressForm.state || loadingCities}
                    style={[
                      styles.dropdown,
                      !addressForm.state && styles.disabledDropdown,
                      errors?.city && {
                        borderColor: 'red',
                      },
                    ]}
                    scrollViewProps={{
                      nestedScrollEnabled: true,
                      showsVerticalScrollIndicator: true,
                      indicatorStyle: 'black', // ios
                      persistentScrollbar: true, // android
                    }}
                    zIndex={1000}
                    zIndexInverse={1000}
                    autoScroll={false}
                    keyboardShouldPersistTaps="handled"
                    dropDownContainerStyle={styles.dropdownContainer}
                  />

                  {errors?.city ? (
                    <Text style={styles.errorText}>{errors.city}</Text>
                  ) : null}
                </View>

                {/* FULL ADDRESS */}

                <View style={{ marginBottom: 10 }}>
                  <Text style={styles.inputLabel}>Full Address</Text>

                  <TextInput
                    style={[
                      styles.input,
                      {
                        height: 90,
                        textAlignVertical: 'top',
                      },
                      errors?.fullAddress && {
                        borderColor: 'red',
                      },
                    ]}
                    placeholder="House no, street, area..."
                    placeholderTextColor="#bbb"
                    multiline
                    value={addressForm.fullAddress}
                    onChangeText={t => {
                      setAddressForm(prev => ({
                        ...prev,
                        fullAddress: t,
                      }));

                      if (errors?.fullAddress) {
                        setErrors(prev => ({
                          ...prev,
                          fullAddress: '',
                        }));
                      }
                    }}
                  />

                  {errors?.fullAddress ? (
                    <Text style={styles.errorText}>{errors.fullAddress}</Text>
                  ) : null}
                </View>

                {/* BUTTONS */}

                <View style={styles.formBtns}>
                  <TouchableOpacity
                    style={styles.saveAddrBtn}
                    onPress={handleSaveAddress}
                  >
                    <Text style={styles.saveAddrBtnText}>Save Address</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.cancelBtn}
                    onPress={() => {
                      setAddressForm({
                        ...EMPTY_ADDRESS,
                      });

                      setErrors({});

                      setShowForm(false);
                    }}
                  >
                    <Text style={styles.cancelBtnText}>Cancel</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
            {/* Shipping status banner */}
            {selectedAddressId && (
              <View style={{ marginTop: 12 }}>
                {shippingLoading ? (
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <ActivityIndicator size="small" color={Colors.primary} />
                    <Text style={{ fontSize: ms(12), color: '#888' }}>
                      Calculating shipping charges…
                    </Text>
                  </View>
                ) : shippingError ? (
                  <Text style={{ fontSize: ms(12), color: '#dc2626' }}>{shippingError}</Text>
                ) : null}
              </View>
            )}

            <GradientButton
              text={shippingLoading ? 'Calculating shipping…' : 'Continue to Payment'}
              style={{
                width: '100%',
                marginTop: 16,
                opacity: shippingLoading || !!shippingError ? 0.55 : 1,
              }}
              disabled={shippingLoading || !!shippingError}
              onPress={() => {
                if (!selectedAddressId) {
                  Toast.show({ type: 'error', text1: 'Select an address' });
                  return;
                }
                if (shippingLoading) {
                  Toast.show({ type: 'error', text1: 'Please wait while shipping charges are being calculated' });
                  return;
                }
                if (shippingError || shippingRate === null) {
                  Toast.show({ type: 'error', text1: 'Unable to calculate shipping. Please try again.' });
                  return;
                }
                setStep(1);
              }}
            />
            {/* <GradientButton
              text="Continue to Payment"
              style={{
                width: '100%',
                marginTop: 16,
              }}
              onPress={() => {
                if (!selectedAddressId) {
                  Toast.show({
                    type: 'error',
                    text1: 'Select an address',
                  });

                  return;
                }

                setStep(1);
              }}
            /> */}
          </View>
        )}

        {/* ───────────────── PAYMENT STEP ───────────────── */}

        {step === 1 && (
          <View style={styles.stepCard}>
            <Text style={styles.stepTitle}>Payment Method</Text>

            {PAYMENT_METHODS.map(method => (
              <TouchableOpacity
                key={method.value}
                activeOpacity={method.disabled ? 1 : 0.85}
                style={[
                  pm.card,
                  method.disabled && pm.cardDisabled,
                  paymentMethod === method.value &&
                    !method.disabled &&
                    pm.cardSelected,
                ]}
                onPress={() =>
                  !method.disabled && setPaymentMethod(method.value)
                }
              >
                <View style={pm.radioWrap}>
                  <View
                    style={[
                      pm.radio,
                      paymentMethod === method.value &&
                        !method.disabled &&
                        pm.radioActive,
                    ]}
                  >
                    {paymentMethod === method.value && !method.disabled && (
                      <View style={pm.radioInner} />
                    )}
                  </View>
                </View>

                <Text style={pm.icon}>{method.icon}</Text>

                <View style={pm.textWrap}>
                  <Text
                    style={[
                      pm.title,
                      method.disabled && {
                        color: '#aaa',
                      },
                    ]}
                  >
                    {method.title}
                  </Text>

                  <Text style={pm.desc}>{method.desc}</Text>
                </View>
              </TouchableOpacity>
            ))}

            <View style={pm.btnRow}>
              <TouchableOpacity style={pm.backBtn} onPress={() => setStep(0)}>
                <Text style={pm.backText}>Back</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  pm.placeBtn,
                  processing && {
                    opacity: 0.6,
                  },
                ]}
                onPress={handlePlaceOrder}
                disabled={processing}
              >
                <LinearGradient
                  colors={[Colors.primary, Colors.secondary]}
                  start={{
                    x: 0,
                    y: 0,
                  }}
                  end={{
                    x: 1,
                    y: 0,
                  }}
                  style={pm.placeGrad}
                >
                  {processing ? (
                    <ActivityIndicator color="#fff" size="small" />
                  ) : (
                    <Text style={pm.placeText}>
                      Place Order — {currencySymbol}{total?.toLocaleString('en-IN')}
                    </Text>
                  )}
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* ───────────────── ORDER SUMMARY ───────────────── */}

        {step < 2 && (
          <View style={os.card}>
            <Text style={os.title}>Remedy Kit Summary</Text>
            <Text
              style={{
                color: '#6B7280',
                fontSize: ms(12),
                // marginTop: 10,
                fontWeight: '600',
                marginBottom: 10,
              }}
            >
              Balancing Numbers:
            </Text>
            {remedyKit?.missingNumber?.length > 0 && (
              <View style={styles.missingContainer}>
                {remedyKit.missingNumber.map(num => (
                  <View key={num} style={styles.missingBadge}>
                    <Text style={styles.missingBadgeText}>{num}</Text>
                  </View>
                ))}
              </View>
            )}

            {allItems.map(item => (
              <View key={item._id} style={os.itemRow}>
                <Image
                  source={
                    item?.images?.length
                      ? { uri: formatProductImageURL(item?.images?.[0]) }
                      : imgPlaceholder
                  }
                  style={os.itemImg}
                  resizeMode="cover"
                />

                <View style={os.itemInfo}>
                  <Text numberOfLines={1} style={os.itemName}>
                    {item?.name}
                  </Text>

                  <Text style={os.itemMeta}>
                    No. {item.missingNumber?.join(', ')}
                    {/* No. {item.missingNumber} • {item.category?.name} */}
                  </Text>
                </View>

                <Text style={os.itemPrice}>
                  {currencySymbol}{getDiscountPrice(item.discountPrice || item.price).toLocaleString()}
                 {/* {currencySymbol}
                                 {currencySymbol === '$'
                                  ? item?.discountPrice?.USD || item?.price?.USD || 0
                                  : item?.discountPrice?.INR || item?.price?.INR || 0} */}
                </Text>
              </View>
            ))}

            <View style={os.divider} />

            <View style={os.row}>
              <Text style={os.label}>
                Subtotal ({remedyKit.itemCount} items)
              </Text>

              <Text
                style={[
                  os.val,
                  {
                    textDecorationLine: 'line-through',
                    color: '#aaa',
                  },
                ]}
              >
                {currencySymbol}{itemTotal?.toLocaleString('en-IN')}
              </Text>
            </View>

            {totalSavings > 0 && (
              <View style={os.row}>
                <Text
                  style={[
                    os.label,
                    {
                      color: '#16a34a',
                    },
                  ]}
                >
                  Kit Discount
                </Text>

                <Text
                  style={[
                    os.val,
                    {
                      color: '#16a34a',
                    },
                  ]}
                >
                  -{currencySymbol}
                  {totalSavings?.toLocaleString('en-IN')}
                </Text>
              </View>
            )}
            <View style={os.row}>
              <Text style={os.label}>Delivery</Text>
              {!selectedAddressId ? (
                <Text style={[os.val, { color: '#aaa', fontStyle: 'italic' }]}>
                  Select address
                </Text>
              ) : shippingLoading ? (
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                  <ActivityIndicator size="small" color={Colors.primary} />
                  <Text style={[os.val, { color: '#aaa' }]}>Calculating…</Text>
                </View>
              ) : shippingError ? (
                <Text style={[os.val, { color: '#dc2626' }]}>{shippingError}</Text>
              ) : (
                <Text style={os.val}>
                  {deliveryCharge === 0 ? 'Free' : `${currencySymbol}${deliveryCharge?.toLocaleString('en-IN')}`}
                </Text>
              )}
            </View>
            {/* <View style={os.row}>
              <Text style={os.label}>Delivery</Text>
              <Text style={os.val}>Free</Text>
            </View> */}
            <View style={os.divider} />

            <View style={os.row}>
              <Text style={os.totalLabel}>Total</Text>

              <Text style={os.totalVal}>{currencySymbol}{total?.toLocaleString('en-IN')}</Text>
            </View>
          </View>
        )}
      </ScrollView>
      {/* </Wrapper> */}
    </SafeAreaView>
  );
};

export default RemedyKitCheckoutPage;

// ─────────────────────────────────────────────────────────────
// STEP INDICATOR STYLES
// ─────────────────────────────────────────────────────────────

const si = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 12,
  },

  stepWrap: {
    alignItems: 'center',
  },

  circle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#e0e0e0',
    alignItems: 'center',
    justifyContent: 'center',
  },

  circleActive: {
    backgroundColor: Colors.primary,
  },

  circleCompleted: {
    backgroundColor: Colors.primary,
  },

  num: {
    fontSize: ms(13),
    fontWeight: '700',
    color: '#888',
  },

  label: {
    fontSize: ms(10),
    color: '#aaa',
    marginTop: 4,
  },

  line: {
    flex: 1,
    height: 2,
    backgroundColor: '#e0e0e0',
    marginHorizontal: 4,
    marginBottom: 20,
  },
});

// ─────────────────────────────────────────────────────────────
// ADDRESS CARD STYLES
// ─────────────────────────────────────────────────────────────

const ac = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#e5e5e5',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    backgroundColor: '#fff',
  },

  cardSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary + '0D',
  },

  radio: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
    marginRight: 12,
  },

  radioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'transparent',
  },

  radioInnerSelected: {
    backgroundColor: Colors.primary,
  },

  info: {
    flex: 1,
  },

  name: {
    fontSize: ms(13),
    fontWeight: '600',
    color: '#222',
  },

  meta: {
    fontSize: ms(11),
    color: '#777',
    marginTop: 2,
  },
});

// ─────────────────────────────────────────────────────────────
// PAYMENT STYLES
// ─────────────────────────────────────────────────────────────

const pm = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e5e5',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    backgroundColor: '#fff',
  },

  cardSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary + '0D',
  },

  cardDisabled: {
    opacity: 0.45,
    backgroundColor: '#fafafa',
  },

  radioWrap: {
    marginRight: 10,
  },

  radio: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  radioActive: {
    borderColor: Colors.primary,
  },

  radioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary,
  },

  icon: {
    fontSize: 22,
    marginRight: 12,
  },

  textWrap: {
    flex: 1,
  },

  title: {
    fontSize: ms(13),
    fontWeight: '600',
    color: '#222',
  },

  desc: {
    fontSize: ms(11),
    color: '#888',
    marginTop: 2,
  },

  btnRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
  },

  backBtn: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },

  backText: {
    fontSize: ms(13),
    color: '#666',
    fontWeight: '500',
  },

  placeBtn: {
    flex: 1,
    overflow: 'hidden',
  },

  placeGrad: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    height: 48,
  },

  placeText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: ms(13),
  },
});

// ─────────────────────────────────────────────────────────────
// ORDER SUMMARY STYLES
// ─────────────────────────────────────────────────────────────

const os = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#eee',
    padding: 16,
    marginTop: 12,
    marginBottom: 30,
  },

  title: {
    fontSize: ms(14),
    fontWeight: '700',
    color: '#222',
    marginBottom: 12,
  },

  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },

  itemImg: {
    width: 44,
    height: 44,
    borderRadius: 8,
    backgroundColor: '#f5f5f5',
  },

  itemInfo: {
    flex: 1,
    marginHorizontal: 10,
  },

  itemName: {
    fontSize: ms(11),
    fontWeight: '600',
    color: '#333',
  },

  itemMeta: {
    fontSize: ms(10),
    color: '#999',
    marginTop: 2,
  },

  itemPrice: {
    fontSize: ms(11),
    fontWeight: '700',
    color: '#222',
  },

  divider: {
    height: 0.5,
    backgroundColor: '#eee',
    marginVertical: 10,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },

  label: {
    fontSize: ms(12),
    color: '#777',
  },

  val: {
    fontSize: ms(12),
    color: '#444',
    fontWeight: '500',
  },

  totalLabel: {
    fontSize: ms(13),
    fontWeight: '700',
    color: '#222',
  },

  totalVal: {
    fontSize: ms(13),
    fontWeight: '700',
    color: '#222',
  },
});

// ─────────────────────────────────────────────────────────────
// MAIN STYLES
// ─────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: '#f7f7f7',
  },

  emptyWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },

  emptyTitle: {
    fontSize: ms(17),
    fontWeight: '600',
    color: '#444',
    marginTop: 16,
    marginBottom: 8,
  },

  stepCard: {
    backgroundColor: '#fff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#eee',
    padding: 16,
  },

  stepTitle: {
    fontSize: ms(15),
    fontWeight: '700',
    color: '#222',
    marginBottom: 14,
  },

  addNewBtn: {
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#ccc',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 4,
  },

  addNewBtnText: {
    fontSize: ms(13),
    color: '#888',
    fontWeight: '500',
  },

  formCard: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 14,
    marginTop: 10,
  },

  formTitle: {
    fontSize: ms(13),
    fontWeight: '600',
    color: '#555',
    marginBottom: 10,
  },

  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: ms(12),
    color: '#333',
    backgroundColor: '#fff',
    marginBottom: 8,
  },

  formBtns: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 4,
  },

  saveAddrBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },

  saveAddrBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: ms(12),
  },

  cancelBtn: {
    flex: 1,
    borderWidth: 0.5,
    borderColor: '#C7C7CC',
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
  },

  cancelBtnText: {
    color: '#6B6B6B',
    fontSize: 14,
  },

  inputLabel: {
    fontSize: ms(11),
    color: '#555',
    marginBottom: 4,
    fontWeight: '500',
  },

  errorText: {
    color: 'red',
    fontSize: ms(10),
    marginTop: 2,
    marginLeft: 2,
  },

  dropdown: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    minHeight: 40,
    backgroundColor: '#fff',
  },

  dropdownContainer: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
  },

  disabledDropdown: {
    backgroundColor: '#eeeeee',
    opacity: 0.7,
  },

  missingContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 14,
    gap: 8,
  },

  missingBadge: {
    minWidth: 32,
    height: 32,
    borderRadius: 16,
    paddingHorizontal: 12,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  missingBadgeText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: ms(12),
  },
});