import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  RefreshControl,
} from 'react-native';
import { addAddress, deleteAddress, updateAddress } from '../../utils/shopApi';
import axios from 'axios';
import { API } from "@env";
import { userToken } from '../../utils/userToken';
import GradientButton from '../../common/gradientBtn';
import { Colors } from '../../common/color';
import { useAddressForm } from '../../hooks/useAddressForm';
import DropDownPicker from 'react-native-dropdown-picker';

import { useDispatch, useSelector } from 'react-redux';
import {
  fetchAddressesThunk,
  addAddressThunk,
  updateAddressThunk,
  deleteAddressThunk,
  selectAddresses,
  selectAddressesLoading,
} from '../../store/shop/addressSlice';


// ── icons (replace with your icon library if needed) ──────────────────────────
const PinIcon = () => (
  <Text style={{ fontSize: 18, color: Colors.primary }}>📍</Text>
);

const EMPTY_ADDRESS = {
  fullName: '',
  phone: '',
  alternatePhone: '',
  pincode: '',
  city: '',
  state: '',
  fullAddress: '',
};

const MyAddressScreen = ({ navigation }) => {
  // const [addresses, setAddresses] = useState([]);
  // const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  //const [form, setForm] = useState(EMPTY_ADDRESS);
  const [saving, setSaving] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [errors, setErrors] = useState({});
  const [stateOpen, setStateOpen] = useState(false);
  const [cityOpen, setCityOpen] = useState(false);

  const dispatch = useDispatch();
  const addresses = useSelector(selectAddresses);
  const loading = useSelector(selectAddressesLoading);

  const {
  form,
  setForm,
  states,
  cities,
  loadingCities,
  handleInput,
  resetForm,
  loadCitiesForStateName,
} = useAddressForm();

  const validate = () => {
  let err = {};

  if (!form.fullName.trim()) {
    err.fullName = 'Full name is required';
  }

  if (!form.phone.trim()) {
    err.phone = 'Phone is required';
  } else if (!/^[0-9]{10}$/.test(form.phone)) {
    err.phone = 'Enter valid 10 digit number';
  }

   // Alternate Phone validation
  if (form.alternatePhone.trim()) {
    if (!/^[0-9]{10}$/.test(form.alternatePhone)) {
      err.alternatePhone = 'Enter valid 10 digit number';
    } else if (form.phone === form.alternatePhone) {
      err.alternatePhone = 'Phone and alternate phone cannot be same';
    }
  }

  if (!form.pincode.trim()) {
    err.pincode = 'Pincode is required';
  } else if (!/^[0-9]{6}$/.test(form.pincode)) {
    err.pincode = 'Invalid pincode';
  }

  if (!form.city.trim()) {
    err.city = 'City is required';
  }

  if (!form.state.trim()) {
    err.state = 'State is required';
  }

  if (!form.fullAddress.trim()) {
    err.fullAddress = 'Address is required';
  }

  setErrors(err);
  return Object.keys(err).length === 0;
};
  
useEffect(() => {
  dispatch(fetchAddressesThunk());
}, [dispatch]);

const onRefresh = useCallback(async () => {
  setRefreshing(true);
  //  const result = await dispatch(fetchAddressesThunk());
  //  console.log('🔄 onRefresh result:', result);
  //  console.log('🔄 onRefresh addresses payload:', result?.payload);
  dispatch(fetchAddressesThunk());
  setRefreshing(false);
}, [dispatch]);

  // ── load ───────────────────────────────────────────────────────────────────
  // const loadAddresses = useCallback(async () => {
  //   setLoading(true);
  //   try {
  //     const headers = await userToken();
  //     const { data } = await axios.get(API +'/address',{headers});
  //     setAddresses(data.data || []);
  //   } catch {
  //     Alert.alert('Error', 'Failed to load addresses');
  //   } finally {
  //     setLoading(false);
  //   }
  // }, []);

  //   // ── pull-to-refresh ────────────────────────────────────────────────────────
  // const onRefresh = useCallback(async () => {        // ← NEW
  //   setRefreshing(true);
  //   try {
  //     const headers = await userToken();
  //     const { data } = await axios.get(API + '/address', { headers });
  //     console.log('✅ Refresh success — addresses received:', data.data);
  //     setAddresses(data.data || []);
  //   } catch {
  //     Alert.alert('Error', 'Failed to refresh addresses');
  //   } finally {
  //     setRefreshing(false);
  //   }
  // }, []);

  // useEffect(() => {
  //   loadAddresses();
  // }, [loadAddresses]);

  // ── form helpers ───────────────────────────────────────────────────────────
  // const handleInput = (key, value) => {
  //   setForm(prev => ({ ...prev, [key]: value }));
  //   setErrors(prev => ({ ...prev, [key]: '' }));
  // };
  const onChangeField = (key, value) => {
    handleInput(key, value);
    setErrors(prev => ({ ...prev, [key]: '' }));
  };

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
            // Fill state and city in the form
            handleInput('state', stateName);
            handleInput('city', districtName);
            // Load cities for the resolved state so dropdown is populated
            loadCitiesForStateName(stateName);
            // Clear errors for these fields
            setErrors(prev => ({ ...prev, pincode: '', state: '', city: '' }));
          }
        }
      } catch {
        // silent fail — user can still select manually
      }
    },
    [handleInput, loadCitiesForStateName]
  );


  const openAdd = () => {
    setEditingId(null);
    //setForm(EMPTY_ADDRESS);
    resetForm();
    setErrors({});
    setShowForm(true);
  };

  const openEdit = address => {
    setEditingId(address._id);
    setForm({
      fullName: address.fullName || '',
      phone: address.phone || '',
      alternatePhone: address.alternatePhone || '',
      pincode: address.pincode || '',
      city: address.city || '',
      state: address.state || '',
      fullAddress: address.fullAddress || address.address || '',
    });
    loadCitiesForStateName(address.state || '');
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    //setForm(EMPTY_ADDRESS);
    resetForm();
  };

  // ── save ───────────────────────────────────────────────────────────────────
  // const handleSave = async () => {
  //  // const { fullName, phone, pincode, city, state, fullAddress } = form;
  //   // if (!fullName || !phone || !pincode || !city || !state || !fullAddress) {
  //   //   Alert.alert('Validation', 'Please fill all fields');
  //   //   return;
  //   // }
  //   if (!validate()) return;
  //   setSaving(true);
  //   try {
  //     if (editingId) {
  //       await updateAddress(editingId, form);
  //     } else {
  //       await addAddress(form);
  //     }
  //     handleCancel();
  //     loadAddresses();
  //   } catch {
  //     Alert.alert('Error', editingId ? 'Failed to update address' : 'Failed to add address');
  //   } finally {
  //     setSaving(false);
  //   }
  // };

  // // ── delete ─────────────────────────────────────────────────────────────────
  // const handleDelete = addressId => {
  //   Alert.alert(
  //     'Delete Address',
  //     'Are you sure you want to delete this address?',
  //     [
  //       { text: 'Cancel', style: 'cancel' },
  //       {
  //         text: 'Delete',
  //         style: 'destructive',
  //         onPress: async () => {
  //           try {
  //             await deleteAddress(addressId);
  //             loadAddresses();
  //           } catch {
  //             Alert.alert('Error', 'Failed to delete address');
  //           }
  //         },
  //       },
  //     ]
  //   );
  // };

  // REMOVE the entire handleSave and replace with:
  const handleSave = async () => {
    if (!validate()) return;
    setSaving(true);
    try {
      if (editingId) {
        const result = await dispatch(updateAddressThunk({ id: editingId, addressData: form }));
        if (updateAddressThunk.fulfilled.match(result)) {
          Alert.alert('Success', 'Address updated');
        } else {
          Alert.alert('Error', result.payload || 'Failed to update address');
          return;
        }
      } else {
        const result = await dispatch(addAddressThunk(form));
        if (addAddressThunk.fulfilled.match(result)) {
          Alert.alert('Success', 'Address added');
          if (!result.payload) dispatch(fetchAddressesThunk());
        } else {
          Alert.alert('Error', result.payload || 'Failed to add address');
          return;
        }
      }
      handleCancel();
    } catch {
      Alert.alert('Error', editingId ? 'Failed to update address' : 'Failed to add address');
    } finally {
      setSaving(false);
    }
  };

  // REMOVE the entire handleDelete and replace with:
  const handleDelete = (addressId) => {
    Alert.alert('Delete Address', 'Are you sure you want to delete this address?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          const result = await dispatch(deleteAddressThunk(addressId));
          if (deleteAddressThunk.fulfilled.match(result)) {
            Alert.alert('Success', 'Address deleted');
          } else {
            Alert.alert('Error', result.payload || 'Failed to delete address');
          }
        },
      },
    ]);
  };

  // ── loading skeleton ───────────────────────────────────────────────────────
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#6C63FF" />
      </View>
    );
  }

  // ── render ─────────────────────────────────────────────────────────────────
  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* Header */}
      <View style={styles.header}>
        {/* <TouchableOpacity style={styles.backBtn} onPress={() => navigation?.goBack()}>
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity> */}
        <View style={styles.headerText}>
          <Text style={styles.headerTitle}>My Addresses</Text>
          <Text style={styles.headerSub}>Manage your delivery addresses</Text>
        </View>
        {!showForm && (
        // <GradientButton text={'+ Add Address'} onPress={openAdd} />
          <TouchableOpacity style={styles.addBtn} onPress={openAdd}>
            <Text style={styles.addBtnText}>+ Add Address</Text>
          </TouchableOpacity>
        
        )}
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        refreshControl={                              // ← NEW
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[Colors.primary]}           // Android spinner colour
            tintColor={Colors.primary}          // iOS spinner colour
          />
        }
      >
        {/* ── Add / Edit Form ── */}
        {showForm && (
          <View style={styles.formCard}>
            <View style={styles.formHeader}>
              <Text style={styles.formTitle}>
                {editingId ? 'Edit Address' : 'Add New Address'}
              </Text>
              <TouchableOpacity style={styles.closeBtn} onPress={handleCancel}>
                <Text style={styles.closeX}>✕</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.formRow}>
              <View style={[styles.fieldWrap, styles.halfField]}>
                <Text style={styles.label}>Full Name</Text>
                <TextInput
                  //style={styles.input}
                  style={[
                    styles.input,
                    errors.fullName && { borderColor: 'red' }
                  ]}
                  placeholder="Rahul Gupta"
                  placeholderTextColor="#B0B0B0"
                  value={form.fullName}
                  onChangeText={v => handleInput('fullName', v)}
                />
                {errors.fullName && (
                  <Text style={styles.errorText}>{errors.fullName}</Text>
                )}
              </View>
              <View style={[styles.fieldWrap, styles.halfField]}>
                <Text style={styles.label}>Phone</Text>
                <TextInput
                  //style={styles.input}
                  style={[styles.input, errors.phone && { borderColor: 'red' }]}
                  placeholder="+91 98989 95954"
                  placeholderTextColor="#B0B0B0"
                  keyboardType="phone-pad"
                  value={form.phone}
                  onChangeText={v => handleInput('phone', v)}
                />
                {errors.phone && <Text style={styles.errorText}>{errors.phone}</Text>}
              </View>
            </View>

           
            <View style={styles.formRow}>
              <View style={[styles.fieldWrap, styles.halfField]}>
                <Text style={styles.label}>Alternate Phone (Optional)</Text>
                <TextInput
                  style={[
                    styles.input,
                    errors.alternatePhone && { borderColor: 'red' }
                  ]}
                  placeholder="+91 98989 95953"
                  placeholderTextColor="#B0B0B0"
                  keyboardType="phone-pad"
                  maxLength={15}
                  value={form.alternatePhone}
                  onChangeText={v => handleInput('alternatePhone', v)}
                />
                {errors.alternatePhone && (
                  <Text style={styles.errorText}>
                    {errors.alternatePhone}
                  </Text>
                )}
              </View>
              <View style={[styles.fieldWrap, styles.halfField]}>
                 <Text style={styles.label}>Pincode</Text>
                <TextInput
                  //style={styles.input}
                  style={[styles.input, errors.pincode && { borderColor: 'red' }]}
                  placeholder="110001"
                  placeholderTextColor="#B0B0B0"
                  keyboardType="numeric"
                  maxLength={6}
                  value={form.pincode}
                  onChangeText={v => {
                    handleInput('pincode', v);
                    setErrors(prev => ({ ...prev, pincode: '' }));
                    // Auto-fill state & city when 6 digits entered
                    if (v.length === 6) {
                      handlePincodeChange(v);
                    }
                  }}
                  //onChangeText={v => handleInput('pincode', v)}
                />
                {errors.pincode && <Text style={styles.errorText}>{errors.pincode}</Text>}
              </View>
            </View>

            <View style={[styles.fieldWrap, ]}>
              <Text style={styles.label}>State</Text>
              <DropDownPicker
                  open={stateOpen}
                  value={form.state}
                  items={states.map(item => ({
                    label: item?.name,
                    value: item?.name,
                  }))}
                  setOpen={setStateOpen}
                  setValue={() => {}}
                  onSelectItem={(item) => {
                    onChangeField('state', item.value);
                    onChangeField('city', '');
                    loadCitiesForStateName(item.value);
                  }}
                  placeholder="Select State"
                  listMode="SCROLLVIEW"
                  dropDownDirection="BOTTOM" // always bottom
                  maxHeight={350} // more height so more items visible
                  scrollViewProps={{
                    nestedScrollEnabled: true,
                    showsVerticalScrollIndicator: true,
                    indicatorStyle: 'black', // ios
                    persistentScrollbar: true, // android
                  }}
                  style={[styles.dropdown,errors.state && { borderColor: 'red' }]}
                  dropDownContainerStyle={styles.dropdownContainer}
                />

                {errors.state && (
                  <Text style={styles.errorText}>{errors.state}</Text>
                )}
            </View>

            <View style={[styles.fieldWrap,]}>
              <Text style={styles.label}>City</Text>
              <DropDownPicker
                open={cityOpen}
                value={form.city}
                items={cities.map(item => ({
                  label: item.name,
                  value: item.name,
                }))}
                setOpen={setCityOpen}
                setValue={() => {}}
                onSelectItem={(item) => {
                  onChangeField('city', item.value);
                }}
                placeholder={!form.state ? 'Select state first' : loadingCities ? 'Loading cities...' : 'Select City'}
                listMode="SCROLLVIEW"
                dropDownDirection="BOTTOM" // always bottom
                maxHeight={350} // more height so more items visible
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
                disabled={!form.state || loadingCities}
                style={[styles.dropdown,!form.state && styles.disabledDropdown,errors.city && { borderColor: 'red' }]} 
                dropDownContainerStyle={styles.dropdownContainer}
              />

             {errors.city && (
                <Text style={styles.errorText}>{errors.city}</Text>
              )}
            </View>

            {/* <View style={styles.fieldWrap}>
              <Text style={styles.label}>State</Text>
              <TextInput
                //style={styles.input}
                 style={[
                  styles.input,
                  errors.state && { borderColor: 'red' }
                ]}
                placeholder="Delhi"
                placeholderTextColor="#B0B0B0"
                value={form.state}
                onChangeText={v => handleInput('state', v)}
              />
              {errors.state && (
                <Text style={styles.errorText}>{errors.state}</Text>
              )}
            </View>

            <View style={[styles.fieldWrap,]}>
                <Text style={styles.label}>City</Text>
                <TextInput
                  // style={styles.input}
                  style={[
                    styles.input,
                    errors.city && { borderColor: 'red' }
                  ]}
                  placeholder="New Delhi"
                  placeholderTextColor="#B0B0B0"
                  value={form.city}
                  onChangeText={v => handleInput('city', v)}
                />
                 {errors.city && (
                  <Text style={styles.errorText}>{errors.city}</Text>
                )}
            </View> */}

            <View style={styles.fieldWrap}>
              <Text style={styles.label}>Full Address</Text>
              <TextInput
                style={[styles.input, styles.textarea,errors.fullAddress && { borderColor: 'red'}]}
                placeholder="House no., street, area, landmark..."
                placeholderTextColor="#B0B0B0"
                multiline
                numberOfLines={3}
                value={form.fullAddress}
                onChangeText={v => handleInput('fullAddress', v)}
                textAlignVertical="top"
              />
              {errors.fullAddress && (
                <Text style={styles.errorText}>{errors.fullAddress}</Text>
              )}
            </View>

            <View style={styles.formActions}>
              <TouchableOpacity
                style={[styles.saveBtn, saving && styles.saveBtnDisabled]}
                onPress={handleSave}
                disabled={saving}
              >
                {saving ? (
                  <ActivityIndicator color="#fff" size="small" />
                ) : (
                  <Text style={styles.saveBtnText}>
                    {editingId ? 'Update Address' : 'Save Address'}
                  </Text>
                )}
              </TouchableOpacity>
              <TouchableOpacity style={styles.cancelBtn} onPress={handleCancel}>
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* ── Empty State ── */}
        {addresses.length === 0 && !showForm ? (
          <View style={styles.emptyState}>
            <View style={styles.emptyIconWrap}>
              <Text style={styles.emptyIcon}>📍</Text>
            </View>
            <Text style={styles.emptyTitle}>No addresses saved</Text>
            <Text style={styles.emptySub}>Add a delivery address to get started</Text>
            <TouchableOpacity style={styles.emptyAddBtn} onPress={openAdd}>
              <Text style={styles.emptyAddBtnText}>+ Add Address</Text>
            </TouchableOpacity>
          </View>
        ) : (
          /* ── Address List ── */
          addresses.map(address => (
            <View key={address._id} style={styles.addrCard}>
              <View style={styles.iconWrap}>
                <PinIcon />
              </View>

              <View style={styles.addrBody}>
                <Text style={styles.addrName}>{address.fullName}</Text>
                <Text style={styles.addrPhone}>{address.phone}</Text>
                <Text style={styles.addrText}>
                  {address.fullAddress || address.address},{' '}
                  {address.city}, {address.state} — {address.pincode}
                </Text>
              </View>

              <View style={styles.addrActions}>
                <TouchableOpacity
                  style={[styles.actBtn, styles.editBtn]}
                  onPress={() => openEdit(address)}
                >
                  <Text style={styles.editBtnText}>✎</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.actBtn, styles.delBtn]}
                  onPress={() => handleDelete(address._id)}
                >
                  <Text style={styles.delBtnText}>🗑</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
      </ScrollView>
      
    </KeyboardAvoidingView>
  );
};

export default MyAddressScreen;

// ── styles ─────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#F5F5F7' },

  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F5F5F7',
  },

  // header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 26 : 16,
    paddingBottom: 14,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E5E5EA',
    gap: 10,
  },
  backBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 0.5,
    borderColor: '#E5E5EA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backArrow: { fontSize: 22, color: '#1C1C1E', lineHeight: 26 },
  headerText: { flex: 1 },
  headerTitle: { fontSize: 17, fontWeight: '600', color: '#1C1C1E' },
  headerSub: { fontSize: 12, color: '#8E8E93', marginTop: 1 },
  addBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  addBtnText: { color: '#fff', fontSize: 13, fontWeight: '600' },

  scrollContent: {
    padding: 16,
    paddingBottom: 60,
    gap: 12,
    flexGrow: 1,
  },

  // form card
  formCard: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 14,
    borderWidth: 0.5,
    borderColor: '#C7C7CC',
    marginBottom: 4,
  },
  formHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  formTitle: { fontSize: 15, fontWeight: '600', color: '#1C1C1E' },
  closeBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#F2F2F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeX: { fontSize: 12, color: '#8E8E93', fontWeight: '600' },
  formRow: { flexDirection: 'row', gap: 10 },
  fieldWrap: { marginBottom: 12 },
  halfField: { flex: 1 },
  label: {
    fontSize: 12,
    fontWeight: '500',
    color: '#6B6B6B',
    marginBottom: 5,
  },
  input: {
    borderWidth: 0.5,
    borderColor: '#C7C7CC',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 9,
    fontSize: 13,
    color: '#1C1C1E',
    backgroundColor: '#fff',
  },
  textarea: { height: 72, paddingTop: 9 },
  formActions: { flexDirection: 'row', gap: 10, marginTop: 4 },
  saveBtn: {
    flex: 1,
    // backgroundColor: Colors.primary,
     backgroundColor: Colors.primary,
    borderRadius: 8,
    paddingVertical: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveBtnDisabled: { opacity: 0.6 },
  saveBtnText: { color: '#fff', fontSize: 14, fontWeight: '600' },
  cancelBtn: {
    flex: 1,
    borderWidth: 0.5,
    borderColor: '#C7C7CC',
    borderRadius: 8,
    paddingVertical: 11,
    alignItems: 'center',
  },
  cancelBtnText: { color: '#6B6B6B', fontSize: 14 },

  // empty state
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
  },
  emptyIconWrap: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#EDE9FE',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  emptyIcon: { fontSize: 28 },
  emptyTitle: { fontSize: 17, fontWeight: '600', color: '#1C1C1E', marginBottom: 6 },
  emptySub: { fontSize: 13, color: '#8E8E93', marginBottom: 24 },
  emptyAddBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: 10,
  },
  emptyAddBtnText: { color: '#fff', fontSize: 14, fontWeight: '600' },

  // address card
  addrCard: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 14,
    borderWidth: 0.5,
    borderColor: '#E5E5EA',
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#EDE9FE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addrBody: { flex: 1 },
  addrName: { fontSize: 14, fontWeight: '600', color: '#1C1C1E' },
  addrPhone: { fontSize: 12, color: '#8E8E93', marginTop: 2 },
  addrText: { fontSize: 13, color: '#6B6B6B', marginTop: 5, lineHeight: 19 },
  addrActions: { flexDirection: 'column', gap: 6 },
  actBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    borderWidth: 0.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editBtn: { borderColor: '#C4B5FD', backgroundColor: '#F5F3FF' },
  editBtnText: { fontSize: 15, color: Colors.primary },
  delBtn: { borderColor: '#FECACA', backgroundColor: '#FFF5F5' },
  delBtnText: { fontSize: 14 },
  errorText: {
  color: 'red',
  fontSize: 11,
  marginTop: 4,
  marginLeft: 2,
},
dropdown: {
  borderWidth: 0.5,
  borderColor: '#C7C7CC',
  borderRadius: 8,
  minHeight: 46,
},

dropdownContainer: {
  borderWidth: 0.5,
  borderColor: '#C7C7CC',
  borderRadius: 8,
},

disabledDropdown: {
  backgroundColor: '#eeeeee',
  opacity: 0.7,
},
});