import React, { useState, useCallback, useEffect, useMemo, memo, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  SafeAreaView,
  ActivityIndicator,
  FlatList,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import { ms, scale } from 'react-native-size-matters';
import { selectCart, fetchCart } from '../../store/shop/cartSlice';
import { selectUser } from '../../store/userSlice';
import { Colors } from '../../common/color';
import { formatProductImageURL } from '../../utils/formatImageURL';
import { imgPlaceholder } from '../../common/images';
import Icon from '../../common/icons';
import GradientButton from '../../common/gradientBtn';
import { addAddress, fetchAddresses } from '../../utils/shopApi';
import { createOrderAndMakePayment } from '../../functions/Payment';
import BorderButton from '../../common/borderButton';
import Toast from 'react-native-toast-message';
import DropDownPicker from 'react-native-dropdown-picker';
import { useAddressForm } from '../../hooks/useAddressForm';
import axios from 'axios';
import { API } from '@env';
import useCurrency from '../../hooks/useCurrency';

// ─────────────────────────────────────────────────────────────
// Constants
// ─────────────────────────────────────────────────────────────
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
// Step Indicator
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
              <Text style={[si.num, i === currentStep && { color: '#fff' }]}>
                {i + 1}
              </Text>
            )}
          </View>
          <Text
            style={[
              si.label,
              i <= currentStep && { color: Colors.primary, fontWeight: '600' },
            ]}
          >
            {label}
          </Text>
        </View>
        {i < STEPS.length - 1 && (
          <View
            style={[si.line, i < currentStep && { backgroundColor: Colors.primary }]}
          />
        )}
      </React.Fragment>
    ))}
  </View>
));

const si = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 12,
  },
  stepWrap: { alignItems: 'center' },
  circle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#e0e0e0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleActive: { backgroundColor: Colors.primary },
  circleCompleted: { backgroundColor: Colors.primary },
  num: { fontSize: ms(13), fontWeight: '700', color: '#888' },
  label: { fontSize: ms(10), color: '#aaa', marginTop: 4 },
  line: {
    flex: 1,
    height: 2,
    backgroundColor: '#e0e0e0',
    marginHorizontal: 4,
    marginBottom: 20,
  },
});

// ─────────────────────────────────────────────────────────────
// Address Card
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
  radioInner: { width: 8, height: 8, borderRadius: 4, backgroundColor: 'transparent' },
  radioInnerSelected: { backgroundColor: Colors.primary },
  info: { flex: 1 },
  name: { fontSize: ms(13), fontWeight: '600', color: '#222' },
  meta: { fontSize: ms(11), color: '#777', marginTop: 2 },
});

// ─────────────────────────────────────────────────────────────
// Address Step
// ─────────────────────────────────────────────────────────────
const AddressStep = ({
  addresses,
  addressLoading,
  selectedAddressId,
  setSelectedAddressId,
  showForm,
  setShowForm,
  addressForm,
  setAddressForm,
  onSaveAddress,
  onContinue,
  states,
  cities,
  loadingCities,
  stateOpen,
  setStateOpen,
  cityOpen,
  setCityOpen,
  loadCitiesForStateName,
  errors,
  setErrors,
  shippingLoading,   // ← add
  shippingError,     // ← add
  onPincodeChange,   // ← add
}) => {
  // const fields = [
  //   { name: 'fullName', label: 'Full Name' },
  //   { name: 'phone', label: 'Phone' },
  //   { name: 'alternatePhone', label: 'Alternate Phone (Optional)' },
  //   { name: 'pincode', label: 'Pincode' },
  //   { name: 'city', label: 'City' },
  //   { name: 'state', label: 'State' },
  //   { name: 'fullAddress', label: 'Full Address' },
  // ];

  return (
    <View style={styles.stepCard}>
      <Text style={styles.stepTitle}>Delivery Address</Text>

      {addressLoading ? (
        <ActivityIndicator color={Colors.primary} style={{ marginVertical: 20 }} />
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
        <TouchableOpacity style={styles.addNewBtn} onPress={() => setShowForm(true)}>
          <Text style={styles.addNewBtnText}>+ Add New Address</Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.formCard}>
          <Text style={styles.formTitle}>New Address</Text>
          {/* {fields.map(f => (
            <View key={f.name} style={{ marginBottom: 10 }}>
    
           
            <Text style={styles.inputLabel}>
              {f.label}
            </Text>
            <TextInput
              key={f.name}
              //style={styles.input}
              style={[styles.input,errors?.[f.name] && { borderColor: 'red' }]}
              placeholder={f.label}
              placeholderTextColor="#bbb"
              value={addressForm[f.name]}
              // onChangeText={t => setAddressForm(prev => ({ ...prev, [f.name]: t }))}
              // onChangeText={t => {
              //   let value = t;

              //     // ❌ block starting space
              //     if (value.startsWith(' ')) return;
              //     if (f.name === 'phone' || f.name === 'pincode') {
              //       const numeric = t.replace(/[^0-9]/g, '');
              //       setAddressForm(prev => ({ ...prev, [f.name]: numeric }));
              //     } else {
              //       setAddressForm(prev => ({ ...prev, [f.name]: t }));
              //     }
              //   }}
               onChangeText={t => {
                  if (t.startsWith(' ')) return;
                  let value = t;
                  if (f.name === 'phone' || f.name === 'alternatePhone' || f.name === 'pincode') { value = t.replace(/[^0-9]/g, '');}
                  setAddressForm(prev => ({ ...prev, [f.name]: value }));
                  // ✅ remove error when typing
                  if (errors?.[f.name]) {setErrors(prev => ({ ...prev, [f.name]: '' }));}
                }}
                keyboardType={f.name === 'phone' || f.name === 'alternatePhone' || f.name === 'pincode' ? 'number-pad' : 'default'}
                maxLength={f.name === 'phone' ? 10 : f.name === 'alternatePhone' ? 15 : f.name === 'pincode' ? 6 : undefined}
                />
                {errors?.[f.name] ? (
                  <Text style={styles.errorText}>{errors[f.name]}</Text>
                ) : null}
                </View>
              ))} */}
              {/* Full Name */}
              <View style={{ marginBottom: 10 }}>
                <Text style={styles.inputLabel}>Full Name</Text>

                <TextInput
                  style={[styles.input, errors?.fullName && { borderColor: 'red' }]}
                  placeholder="Full Name"
                  placeholderTextColor="#bbb"
                  value={addressForm.fullName}
                  onChangeText={t => {
                    if (t.startsWith(' ')) return;

                    setAddressForm(prev => ({ ...prev, fullName: t }));

                    if (errors?.fullName) {
                      setErrors(prev => ({ ...prev, fullName: '' }));
                    }
                  }}
                />

                {errors?.fullName ? (
                  <Text style={styles.errorText}>{errors.fullName}</Text>
                ) : null}
              </View>

              {/* Phone */}
              <View style={{ marginBottom: 10 }}>
                <Text style={styles.inputLabel}>Phone</Text>

                <TextInput
                  style={[styles.input, errors?.phone && { borderColor: 'red' }]}
                  placeholder="Phone"
                  placeholderTextColor="#bbb"
                  keyboardType="number-pad"
                  maxLength={10}
                  value={addressForm.phone}
                  onChangeText={t => {
                    const value = t.replace(/[^0-9]/g, '');

                    setAddressForm(prev => ({ ...prev, phone: value }));

                    if (errors?.phone) {
                      setErrors(prev => ({ ...prev, phone: '' }));
                    }
                  }}
                />

                {errors?.phone ? (
                  <Text style={styles.errorText}>{errors.phone}</Text>
                ) : null}
              </View>

              {/* Alternate Phone */}
              <View style={{ marginBottom: 10 }}>
                <Text style={styles.inputLabel}>
                  Alternate Phone (Optional)
                </Text>

                <TextInput
                  style={[
                    styles.input,
                    errors?.alternatePhone && { borderColor: 'red' },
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

              {/* Pincode */}
              <View style={{ marginBottom: 10 }}>
                <Text style={styles.inputLabel}>Pincode</Text>

                <TextInput
                  style={[styles.input, errors?.pincode && { borderColor: 'red' }]}
                  placeholder="Pincode"
                  placeholderTextColor="#bbb"
                  keyboardType="number-pad"
                  maxLength={6}
                  value={addressForm.pincode}
                  onChangeText={t => {
                  const value = t.replace(/[^0-9]/g, '');
                    setAddressForm(prev => ({ ...prev, pincode: value }));
                    if (errors?.pincode) setErrors(prev => ({ ...prev, pincode: '' }));
                    // Auto-fill state & city when 6 digits entered
                    if (value.length === 6) {
                      onPincodeChange(value, setAddressForm, setErrors);
                    }
                  }}
                  // onChangeText={t => {
                  //   const value = t.replace(/[^0-9]/g, '');

                  //   setAddressForm(prev => ({ ...prev, pincode: value }));

                  //   if (errors?.pincode) {
                  //     setErrors(prev => ({ ...prev, pincode: '' }));
                  //   }
                  // }}
                />

                {errors?.pincode ? (
                  <Text style={styles.errorText}>{errors.pincode}</Text>
                ) : null}
              </View>

              {/* State Dropdown */}
              <View style={{ marginBottom: 10 }}>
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
                  onSelectItem={(item) => {
                    setAddressForm(prev => ({
                      ...prev,
                      state: item.value,
                      city: '',
                    }));

                    loadCitiesForStateName(item.value);

                    if (errors?.state) {
                      setErrors(prev => ({ ...prev, state: '' }));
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
                    errors?.state && { borderColor: 'red' },
                  ]}
                  dropDownContainerStyle={styles.dropdownContainer}
                />

                {errors?.state ? (
                  <Text style={styles.errorText}>{errors.state}</Text>
                ) : null}
              </View>

              {/* City Dropdown */}
              <View style={{ marginBottom: 10,  }}>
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
                  onSelectItem={(item) => {
                    setAddressForm(prev => ({
                      ...prev,
                      city: item.value,
                    }));

                    if (errors?.city) {
                      setErrors(prev => ({ ...prev, city: '' }));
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
                    errors?.city && { borderColor: 'red' },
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

              {/* Full Address */}
              <View style={{ marginBottom: 10 ,}}>
                <Text style={styles.inputLabel}>Full Address</Text>

                <TextInput
                  style={[
                    styles.input,
                    {
                      height: 90,
                      textAlignVertical: 'top',
                    },
                    errors?.fullAddress && { borderColor: 'red' },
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
                  <Text style={styles.errorText}>
                    {errors.fullAddress}
                  </Text>
                ) : null}
              </View>
            <View style={styles.formBtns}>
              <TouchableOpacity style={styles.saveAddrBtn} onPress={onSaveAddress}>
                <Text style={styles.saveAddrBtnText}>Save Address</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.cancelBtn} 
                  // onPress={() => setShowForm(false)}
                  onPress={() => {
                    setAddressForm({ ...EMPTY_ADDRESS }); // reset fields
                    setErrors({});                        // clear errors
                    setShowForm(false);                   // close form
                  }}
                  >
                  <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              {/* <TouchableOpacity onPress={() => setShowForm(false)}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity> */}
            </View>
        </View>
      )}
      {/* Shipping status banner */}
        {selectedAddressId && (
          <View style={{ marginTop: 12 }}>
            {shippingLoading ? (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <ActivityIndicator size="small" color={Colors.primary} />
                <Text style={{ fontSize: ms(12), color: '#888' }}>Calculating shipping charges…</Text>
              </View>
            ) : shippingError ? (
              <Text style={{ fontSize: ms(12), color: '#dc2626' }}>{shippingError}</Text>
            ) : null}
          </View>
        )}

        <GradientButton
          text={shippingLoading ? 'Calculating shipping…' : 'Continue to Payment'}
          style={{ width: '100%', marginTop: 16, opacity: shippingLoading || !!shippingError ? 0.55 : 1 }}
          onPress={onContinue}
          disabled={shippingLoading || !!shippingError}
        />
      {/* <GradientButton
        text="Continue to Payment"
        style={{ width: '100%', marginTop: 16 }}
        onPress={onContinue}
      /> */}
    </View>
  );
};

// ─────────────────────────────────────────────────────────────
// Payment Step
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

const PaymentStep = ({ paymentMethod, setPaymentMethod, onBack, onPlaceOrder, processing, total, symbol, fmt }) => (
  <View style={styles.stepCard}>
    <Text style={styles.stepTitle}>Payment Method</Text>
    {PAYMENT_METHODS.map(method => (
      <TouchableOpacity
        key={method.value}
        activeOpacity={method.disabled ? 1 : 0.85}
        style={[
          pm.card,
          method.disabled && pm.cardDisabled,
          paymentMethod === method.value && !method.disabled && pm.cardSelected,
        ]}
        onPress={() => !method.disabled && setPaymentMethod(method.value)}
      >
        <View style={pm.radioWrap}>
          <View style={[pm.radio, paymentMethod === method.value && !method.disabled && pm.radioActive]}>
            {paymentMethod === method.value && !method.disabled && (
              <View style={pm.radioInner} />
            )}
          </View>
        </View>
        <Text style={pm.icon}>{method.icon}</Text>
        <View style={pm.textWrap}>
          <Text style={[pm.title, method.disabled && { color: '#aaa' }]}>{method.title}</Text>
          <Text style={pm.desc}>{method.desc}</Text>
        </View>
      </TouchableOpacity>
    ))}

    <View style={pm.btnRow}>
      <TouchableOpacity style={pm.backBtn} onPress={onBack}>
        <Text style={pm.backText}>Back</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[pm.placeBtn, processing && { opacity: 0.6 }]}
        onPress={onPlaceOrder}
        disabled={processing}
      >
        <LinearGradient
          colors={[Colors.primary, Colors.secondary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={pm.placeGrad}
        >
          {processing ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <Text style={pm.placeText}>
              {/* Place Order — {symbol}{fmt(total)} */}
              Place Order — {symbol}{total.toLocaleString('en-IN')}
            </Text>
          )}
        </LinearGradient>
      </TouchableOpacity>
    </View>
  </View>
);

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
  cardSelected: { borderColor: Colors.primary, backgroundColor: Colors.primary + '0D' },
  cardDisabled: { opacity: 0.45, backgroundColor: '#fafafa' },
  radioWrap: { marginRight: 10 },
  radio: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioActive: { borderColor: Colors.primary },
  radioInner: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.primary },
  icon: { fontSize: 22, marginRight: 12 },
  textWrap: { flex: 1 },
  title: { fontSize: ms(13), fontWeight: '600', color: '#222' },
  desc: { fontSize: ms(11), color: '#888', marginTop: 2 },
  btnRow: { flexDirection: 'row', gap: 10, marginTop: 16 },
  backBtn: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backText: { fontSize: ms(13), color: '#666', fontWeight: '500' },
  // placeBtn: { flex: 1, borderRadius: 12, overflow: 'hidden' },
  // placeGrad: { paddingVertical: 14, alignItems: 'center' },
  placeBtn: { flex: 1, overflow: 'hidden' },
  placeGrad: { alignItems: 'center',justifyContent:'center',borderRadius:12,height:48 },
  placeText: { color: '#fff', fontWeight: '700', fontSize: ms(13) },
});

// ─────────────────────────────────────────────────────────────
// Confirmation Step
// ─────────────────────────────────────────────────────────────
const ConfirmationStep = ({ orderId, navigation,onTryAgain }) => (
  <View style={[styles.stepCard, { alignItems: 'center', paddingVertical: 26 }]}>
    <View style={cf.iconWrapRed}>
      <Icon type="FontAwesome" name="close" size={32} color={Colors.textRed700} />
       {/* <Icon type="Feather" name="check" size={32} color="#16a34a" /> */}
    </View>
    {/* <Text style={cf.title}>Order Placed Successfully!</Text> */}
    <Text style={cf.title}>Order Not Placed</Text>
    {/* <Text style={cf.orderId}>
      Order ID:{' '}
      <Text style={cf.orderIdVal}>{orderId || 'ORD-DUMMY-999'}</Text>
    </Text> */}
    {/* <Text style={cf.sub}>You will receive a confirmation soon.</Text> */}
    <Text style={cf.sub}>Your order is not placed.</Text>
    <View style={cf.btnRow}>
      <GradientButton
        text="Try Again"
        style={{ flex: 1 }}
        onPress={onTryAgain}
        //onPress={() => navigation.goBack()}
        // onPress={() => navigation.navigate('MyOrders')}
      />
       <BorderButton
            title="Go to Cart"
            icon={{ type: 'MaterialIcons', name: 'shopping-cart' }}
            style={{height:40,width:'50%' }}
            onPress={() => navigation.navigate('CartScreen')}
        //     onPress={() =>
        //       navigation.navigate('Drawer', {
        //       screen: 'Tabs',
        //       params: { screen: 'ShopScreen' },
        //   })
        // }
          />
      {/* <TouchableOpacity
        style={cf.shopBtn}
        onPress={() =>
          navigation.navigate('Drawer', {
            screen: 'Tabs',
            params: { screen: 'ShopScreen' },
          })
        }
      >
        <Text style={cf.shopBtnText}>Continue Shopping</Text>
      </TouchableOpacity> */}
    </View>
  </View>
);

const cf = StyleSheet.create({
  iconWrap: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#dcfce7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  iconWrapRed: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#fee2e2',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: { fontSize: ms(17), fontWeight: '700', color: '#222', marginBottom: 6 },
  orderId: { fontSize: ms(12), color: '#777' },
  orderIdVal: { fontWeight: '600', color: '#444' },
  sub: { fontSize: ms(12), color: '#aaa', marginTop: 4, marginBottom: 24, textAlign: 'center' },
  btnRow: { flexDirection: 'row', gap: 10, width: '100%' },
  shopBtn: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: Colors.primary,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
  },
  shopBtnText: { color: Colors.primary, fontWeight: '600', fontSize: ms(13) },
});

// ─────────────────────────────────────────────────────────────
// Order Summary Sidebar (inside scroll on mobile)
// ─────────────────────────────────────────────────────────────
const OrderSummary = memo(({ items, cart, symbol, fmt,shippingRate, shippingLoading, shippingError, selectedAddressId }) => {
  const subtotal = cart?.cartTotal || 0;
  const discount = subtotal - (cart?.cartDiscountTotal || 0);
  const deliveryCharge = shippingRate ?? 0;
  const total = subtotal - discount + deliveryCharge;
  const { currency, currencySymbol,getDiscountPrice } = useCurrency();
  // const delivery = cart?.deliveryCharge || 0;
  // const total = subtotal - discount + delivery;
  console.log("'items",items);

  return (
    <View style={os.card}>
      <Text style={os.title}>Order Summary</Text>
      {items.map(item => (
        <View key={item._id} style={os.itemRow}>
          <Image
            source={
              item.product?.images?.length
                ? { uri: formatProductImageURL(item.product.images?.[0]) }
                : imgPlaceholder
            }
            style={os.itemImg}
            resizeMode="cover"
          />
          <View style={os.itemInfo}>
            <Text numberOfLines={1} style={os.itemName}>
              {item.product?.name}
            </Text>
            <Text style={os.itemMeta}>
              Qty: {item.quantity}
              {item.size ? ` • ${item.size}` : ''}
            </Text>
          </View>
          <Text style={os.itemPrice}>
            {currencySymbol}{(getDiscountPrice(item.product.discountPrice) * item.quantity).toLocaleString('en-IN')}
            {/* {symbol}
            {fmt(
              ((symbol === '₹'
                ? item.product?.price?.INR
                : item.product?.price?.USD) || 0) * item.quantity
            )} */}
            {/* {fmt((item.product?.price?.INR || 0) * item.quantity)} */}
          </Text>
        </View>
      ))}

      <View style={os.divider} />

      <View style={os.row}>
        <Text style={os.label}>Subtotal</Text>
        <Text style={[os.val, { textDecorationLine: 'line-through', color: '#aaa' }]}>
          {currencySymbol}
          {subtotal.toLocaleString('en-IN')}
          {/* {fmt(subtotal)} */}
        </Text>
      </View>
      {discount > 0 && (
        <View style={os.row}>
          <Text style={[os.label, { color: '#16a34a' }]}>Discount</Text>
          <Text style={[os.val, { color: '#16a34a' }]}>
            -{currencySymbol}{discount?.toLocaleString('en-IN')}
          </Text>
        </View>
      )}
      <View style={os.row}>
        <Text style={os.label}>Delivery</Text>
        {!selectedAddressId ? (
          <Text style={[os.val, { color: '#aaa', fontStyle: 'italic' }]}>Select address</Text>
        ) : shippingLoading ? (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <ActivityIndicator size="small" color={Colors.primary} />
            <Text style={[os.val, { color: '#aaa' }]}>Calculating…</Text>
          </View>
        ) : shippingError ? (
          <Text style={[os.val, { color: '#dc2626' }]}>{shippingError}</Text>
        ) : (
          <Text style={os.val}>
            {deliveryCharge === 0 ? 'Free' : `${currencySymbol}${deliveryCharge.toLocaleString('en-IN')}`}
          </Text>
        )}
      </View>
      {/* <View style={os.row}>
        <Text style={os.label}>Delivery</Text>
        <Text style={os.val}>{delivery === 0 ? 'Free' : `${symbol}${fmt(delivery)}`}</Text>
      </View> */}
      <View style={os.divider} />
      <View style={os.row}>
        <Text style={os.totalLabel}>Total</Text>
        <Text style={os.totalVal}>
           {currencySymbol}{total?.toLocaleString('en-IN')}
          {/* {symbol}{fmt(total)} */}
        </Text>
      </View>
    </View>
  );
});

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
  title: { fontSize: ms(14), fontWeight: '700', color: '#222', marginBottom: 12 },
  itemRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  itemImg: { width: 44, height: 44, borderRadius: 8, backgroundColor: '#f5f5f5' },
  itemInfo: { flex: 1, marginHorizontal: 10 },
  itemName: { fontSize: ms(11), fontWeight: '600', color: '#333' },
  itemMeta: { fontSize: ms(10), color: '#999', marginTop: 2 },
  itemPrice: { fontSize: ms(11), fontWeight: '700', color: '#222' },
  divider: { height: 0.5, backgroundColor: '#eee', marginVertical: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  label: { fontSize: ms(12), color: '#777' },
  val: { fontSize: ms(12), color: '#444', fontWeight: '500' },
  totalLabel: { fontSize: ms(13), fontWeight: '700', color: '#222' },
  totalVal: { fontSize: ms(13), fontWeight: '700', color: '#222' },
});

// ─────────────────────────────────────────────────────────────
// Main CheckoutScreen
// ─────────────────────────────────────────────────────────────
const CheckoutScreen = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const cart = useSelector(selectCart);
  const user = useSelector(selectUser);

  const [step, setStep] = useState(0);
  const [addresses, setAddresses] = useState([]);
  const [addressLoading, setAddressLoading] = useState(true);
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [addressForm, setAddressForm] = useState({ ...EMPTY_ADDRESS });
  const [paymentMethod, setPaymentMethod] = useState('online');
  const [processing, setProcessing] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const [errors, setErrors] = useState({});

  const [stateOpen, setStateOpen] = useState(false);
  const [cityOpen, setCityOpen] = useState(false);
  const {states,cities,loadingCities,loadCitiesForStateName,} = useAddressForm();
  // ── Shipping rate state ───────────────────────────────────────
  const [shippingRate, setShippingRate] = useState(null);
  const [courierId, setCourierId] = useState(null);
  const [courierName, setCourierName] = useState(null);
  const [courierLogo, setCourierLogo] = useState(null);
  const [shippingLoading, setShippingLoading] = useState(false);
  const [shippingError, setShippingError] = useState(null);
  const shippingAbortRef = useRef(null);


  const validateForm = () => {
  let newErrors = {};

  const { fullName, phone, alternatePhone, pincode, city, state, fullAddress } = addressForm;

  // Full Name
  if (!fullName.trim()) {
    newErrors.fullName = 'Full name is required';
  } else if (!/^[A-Za-z ]+$/.test(fullName)) {
    newErrors.fullName = 'Only letters allowed';
  } else if (fullName.trim().length < 3) {
    newErrors.fullName = 'Name too short';
  }

  // Phone
  if (!phone) {
    newErrors.phone = 'Phone is required';
  } else if (!/^[6-9]\d{9}$/.test(phone)) {
    newErrors.phone = 'Invalid phone number';
  }
  // Alternate Phone
  if (alternatePhone) {
    if (!/^[6-9]\d{9}$/.test(alternatePhone)) {
      newErrors.alternatePhone = 'Invalid alternate phone';
    } else if (alternatePhone === phone) {
      newErrors.alternatePhone =
        'Phone and alternate phone cannot be same';
    }
  }

  // Pincode
  if (!pincode) {
    newErrors.pincode = 'Pincode is required';
  } else if (!/^\d{6}$/.test(pincode)) {
    newErrors.pincode = 'Pincode must be 6 digits';
  }

  // City
  if (!city.trim()) {
    newErrors.city = 'City is required';
  }

  // State
  if (!state.trim()) {
    newErrors.state = 'State is required';
  }

  // Address
  if (!fullAddress.trim()) {
    newErrors.fullAddress = 'Address is required';
  }

  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;
  };

  const { currency, symbol, items, total } = useMemo(() => {
    const isIndian = String(user?.countryCode) === '91';
    const currency = isIndian ? 'INR' : 'USD';
    const symbol = currency === 'INR' ? '₹' : '$';
    const items = cart?.items || [];
    const subtotal = cart?.cartTotal || 0;
    const discount = subtotal - (cart?.cartDiscountTotal || 0);
    const deliveryCharge = shippingRate ?? 0;
    const total = subtotal - discount + deliveryCharge;
    // const delivery = cart?.deliveryCharge || 0;
    // const total = subtotal - discount + delivery;
    return { currency, symbol, items, total, };
  }, [cart, user, shippingRate]);

  const fmt = useCallback(
    n => n?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','),
    [],
  );

  useEffect(() => {
    if (!cart || cart.items?.length === 0) dispatch(fetchCart());
  }, []);

  // ── Fetch shipping rate when address or cart changes ──────────
  useEffect(() => {
    const cartId = cart?._id;
    if (!selectedAddressId || !cartId) {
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
          { cartId, addressId: selectedAddressId },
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
  }, [selectedAddressId, cart?._id]);

  // ── Pincode → auto-fill state & city ─────────────────────────
  const handlePincodeChange = useCallback(
    async (pincode, setForm, setErr) => {
      try {
        const res = await fetch(`https://api.postalpincode.in/pincode/${pincode}`);
        const json = await res.json();
        if (json?.[0]?.Status === 'Success') {
          const postOffice = json[0].PostOffice?.[0];
          if (postOffice) {
            const stateName = postOffice.State;
            const districtName = postOffice.District;
            setForm(prev => ({ ...prev, state: stateName, city: districtName }));
            loadCitiesForStateName(stateName);
            setErr(prev => ({ ...prev, pincode: '', state: '', city: '' }));
          }
        }
      } catch {
        // silent fail — user can still select manually
      }
    },
    [loadCitiesForStateName]
  );

  const loadAddresses = useCallback(async () => {
    setAddressLoading(true);
    try {
      const { data } = await fetchAddresses();
      const list = data.data || [];
      setAddresses(list);
      const def = list.find(a => a.isDefault) || list[0];
      if (def) setSelectedAddressId(def._id);
    } catch {
     Toast.show({ type: 'error', text1: 'Failed to load addresses' });
    } finally {
      setAddressLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAddresses();
  }, [loadAddresses]);

  const handleSaveAddress = useCallback(async () => {
    if (!validateForm()) return;
    //const { fullName, phone, pincode, city, state, fullAddress } = addressForm;
    // if (!fullName || !phone || !pincode || !city || !state || !fullAddress) {
    //   Toast.show({ type: 'error', text1: 'Fill all address fields' });
    //   return;
    // }
     // Full Name
    // if (!fullName.trim()) {
    //   Toast.show({ type: 'error', text1: 'Enter full name' });
    //   return;
    // }

    // if (!/^[A-Za-z ]+$/.test(fullName)) {
    //   Toast.show({ type: 'error', text1: 'Name should contain only letters' });
    //   return;
    // }

    // if (fullName.trim().length < 3) {
    //   Toast.show({ type: 'error', text1: 'Name too short' });
    //   return;
    // }

    // // Phone
    // if (!phone) {
    //   Toast.show({ type: 'error', text1: 'Enter phone number' });
    //   return;
    // }

    // if (!/^[6-9]\d{9}$/.test(phone)) {
    //   Toast.show({ type: 'error', text1: 'Enter valid 10-digit phone number' });
    //   return;
    // }

    // // Pincode
    // if (!pincode) {
    //   Toast.show({ type: 'error', text1: 'Enter pincode' });
    //   return;
    // }

    // if (!/^\d{6}$/.test(pincode)) {
    //   Toast.show({ type: 'error', text1: 'Pincode must be 6 digits' });
    //   return;
    // }

    // // City
    // if (!city.trim()) {
    //   Toast.show({ type: 'error', text1: 'Enter city' });
    //   return;
    // }

    // // State
    // if (!state.trim()) {
    //   Toast.show({ type: 'error', text1: 'Enter state' });
    //   return;
    // }

    // // Address
    // if (!fullAddress.trim()) {
    //   Toast.show({ type: 'error', text1: 'Enter full address' });
    //   return;
    // }
    try {
      await addAddress(addressForm);
      Toast.show({ type: 'success', text1: 'Address saved' });
      setShowForm(false);
      setAddressForm({ ...EMPTY_ADDRESS });
      setErrors({}); // clear errors
      await loadAddresses();
    } catch (err) {
      Toast.show({ type: 'error', text1: err.response?.data?.message || 'Failed to save address' });
    }
  }, [addressForm, loadAddresses]);

  // const handleContinueToPayment = useCallback(() => {
  //   if (!selectedAddressId) {
  //     Toast.show({ type: 'error', text1: 'Select an address' });
  //     return;
  //   }
  //   setStep(1);
  // }, [selectedAddressId]);
  const handleContinueToPayment = useCallback(() => {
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
  }, [selectedAddressId, shippingLoading, shippingError, shippingRate]);

  const handlePlaceOrder = useCallback(async () => {
    if (!user?._id) {
      Toast.show({ type: 'error', text1: 'Please login to proceed' });
      return;
    }
    const selectedAddress = addresses.find(a => a._id === selectedAddressId);
    if (!selectedAddress) {
      Toast.show({ type: 'error', text1: 'Select a delivery address' });
      setStep(0);
      return;
    }
    setProcessing(true);
    try {
      const paymentData = { amount: total, notes: ['ecom'], platform: 'mobile' };
      // const userData = {
      //   addressId: selectedAddress._id,
      //   shippingCharge: delivery,
      //   couponCode: cart?.coupon?.code || undefined,
      //   notes: '',
      // };
      const userData = {
        addressId: selectedAddress._id,
        shippingCharge: shippingRate,
        courier_id: courierId,
        courier_name: courierName,
        courier_logo: courierLogo,
        couponCode: cart?.coupon?.code || undefined,
        notes: '',
      };
      const result = await createOrderAndMakePayment(paymentData, userData, user, "orderPayment",navigation);
      setOrderId(result?.orderId);
      setStep(2);
    } catch (err) {
      Toast.show({ type: 'error', text1: 'Error processing payment. Please try again.' });
    } finally {
      setProcessing(false);
    }
  }, [addresses, selectedAddressId, user, total, shippingRate, shippingLoading, courierId, courierName, courierLogo, cart]);
  // }, [addresses, selectedAddressId, user, total, delivery, cart]);

  if (!cart || items.length === 0) {
    return (
      <SafeAreaView style={styles.flex}>
        <View style={styles.emptyWrap}>
          <Icon type="Feather" name="shopping-cart" size={60} color="#ccc" />
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <GradientButton
            text="Go to Shop"
            style={{ marginTop: 16 }}
            onPress={() =>
              navigation.navigate('Drawer', {
                screen: 'Tabs',
                params: { screen: 'ShopScreen' },
              })
            }
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.flex}>
      <StepIndicator currentStep={step} />
      <ScrollView
        contentContainerStyle={{ padding: 12, paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {step === 0 && (
          <AddressStep
            addresses={addresses}
            addressLoading={addressLoading}
            selectedAddressId={selectedAddressId}
            setSelectedAddressId={setSelectedAddressId}
            showForm={showForm}
            setShowForm={setShowForm}
            addressForm={addressForm}
            setAddressForm={setAddressForm}
            onSaveAddress={handleSaveAddress}
            onContinue={handleContinueToPayment}
            states={states}
            cities={cities}
            loadingCities={loadingCities}
            stateOpen={stateOpen}
            setStateOpen={setStateOpen}
            cityOpen={cityOpen}
            setCityOpen={setCityOpen}
            loadCitiesForStateName={loadCitiesForStateName}
            errors={errors}
            setErrors={setErrors}
            shippingLoading={shippingLoading}
            shippingError={shippingError}
            onPincodeChange={handlePincodeChange}
          />
        )}

        {step === 1 && (
          <PaymentStep
            paymentMethod={paymentMethod}
            setPaymentMethod={setPaymentMethod}
            onBack={() => setStep(0)}
            onPlaceOrder={handlePlaceOrder}
            processing={processing}
            total={total}
            symbol={symbol}
            fmt={fmt}
          />
        )}

        {step === 2 && (
          <ConfirmationStep orderId={orderId} navigation={navigation} onTryAgain={() => setStep(0)}/>
        )}

        {/* Order summary shown in steps 0 and 1 */}
        {step < 2 && (
          <OrderSummary
            items={items}
            cart={cart}
            symbol={symbol}
            fmt={fmt}
            shippingRate={shippingRate}
            shippingLoading={shippingLoading}
            shippingError={shippingError}
            selectedAddressId={selectedAddressId}
          />
        )}
        {/* {step < 2 && (
          <OrderSummary items={items} cart={cart} symbol={symbol} fmt={fmt} />
        )} */}
      </ScrollView>
    </SafeAreaView>
  );
};

export default CheckoutScreen;

// ─────────────────────────────────────────────────────────────
// Shared styles
// ─────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#f7f7f7' },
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

  /* Step card */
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

  /* Add new address button */
  addNewBtn: {
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#ccc',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 4,
  },
  addNewBtnText: { fontSize: ms(13), color: '#888', fontWeight: '500' },

  /* Address form */
  formCard: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 14,
    marginTop: 10,
  },
  formTitle: { fontSize: ms(13), fontWeight: '600', color: '#555', marginBottom: 10 },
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
  formBtns: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 4 },
  saveAddrBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  saveAddrBtnText: { color: '#fff', fontWeight: '700', fontSize: ms(12) },
  cancelText: { color: '#888', fontSize: ms(12) },
  cancelBtn: {
    flex: 1,
    borderWidth: 0.5,
    borderColor: '#C7C7CC',
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
  },
  cancelBtnText: { color: '#6B6B6B', fontSize: 14 },
    inputLabel: {
    fontSize: ms(11),
    color: '#555',
    marginBottom: 4,
    fontWeight: '500'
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
});