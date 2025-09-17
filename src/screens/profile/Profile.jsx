import React, { useState, useCallback } from 'react';
import { Number_Input } from '../../common/Number_Input';
import { Button, Dropdown_List } from '../../common/input';
import { View, ActivityIndicator, ScrollView, KeyboardAvoidingView, StatusBar, Image, Text, TouchableOpacity } from 'react-native';
import { moderateScale, ms, verticalScale } from 'react-native-size-matters';
import { useSelector, useDispatch } from 'react-redux';
import { selectUser, setUser } from '../../store/userSlice';
import axios from 'axios';
import { API } from '@env';
import AsyncStorage from '@react-native-async-storage/async-storage';
import dayjs from "dayjs";
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Styles } from '../../styles/styles';
import { Colors } from '../../common/color';
import { profile } from '../../common/images';
import { H1 } from '../../common/TestTag';
import LinearGradient from 'react-native-linear-gradient';
import { fs } from '../../common/fontSize';

const ProfileScreen = () => {
    const dispatch = useDispatch();
    const user = useSelector(selectUser);

    const [editMode, setEditMode] = useState(false);
    const [loading, setLoading] = useState(false);

    const [verifyEmail, setVerifyEmail] = useState(false)

    const [formData, setFormData] = useState({
        fullName: user?.fullName || '',
        email: user?.email || '',
        phone: user?.phone || '',
        phone2: user?.phone2 || '',

        dob: user?.userDetails?.dob || '',
        gender: user?.userDetails?.gender || '',
        adharNumber: user?.userDetails?.adharNumber || '',
        passportNumber: user?.userDetails?.passportNumber || '',
        houseNumber: user?.userDetails?.houseNumber || '',
        drivingLicenseNumber: user?.userDetails.drivingLicenseNumber || '',
        housingStatus: user?.userDetails?.housingStatus || '',
        spouseName: user?.userDetails?.spouseName || '',
        spouseDOB: user?.userDetails?.spouseDOB || '',
        dateOfMarriage: user?.userDetails?.dateOfMarriage || '',
    });

    const saveInfo = async () => {
        setLoading(true);
        const token = await AsyncStorage.getItem('token');
        try {
            const res = await axios.put(`${API}user/details/update`, formData, {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (res?.data.success) {
                setFormData({
                    fullName: res.data.user?.fullName || '',
                    email: res.data.user?.email || '',
                    phone: res.data.user?.phone || '',
                    phone2: res.data.user?.phone2 || '',

                    dob: res.data.user.userDetails?.dob || '',
                    gender: res.data.user.userDetails?.gender || '',
                    adharNumber: res.data.user.userDetails?.adharNumber || '',
                    passportNumber: res.data.user.userDetails?.passportNumber || '',
                    houseNumber: res.data.user.userDetails?.houseNumber || '',
                    drivingLicenseNumber: res.data.user.userDetails?.drivingLicenseNumber || '',
                    housingStatus: res.data.user.userDetails?.housingStatus || '',
                    spouseName: res.data.user.userDetails?.spouseName || '',
                    spouseDOB: res.data.user.userDetails?.spouseDOB || '',
                    dateOfMarriage: res.data.user.userDetails?.dateOfMarriage || '',
                })
                dispatch(setUser(res.data.user));
                setEditMode(false);
            }
        } catch (error) {
            console.log(error?.response || error);
        } finally {
            setLoading(false);
        }
    };

    const emailVerify = async () => { }

    if (loading) return <ActivityIndicator size="large" style={{ marginTop: ms(50) }} />;

    return (
        <Wrap>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <H1 text="Profile" />
                {!editMode ? (
                    <TouchableOpacity onPress={() => setEditMode(true)}>
                        <LinearGradient
                            style={{ paddingHorizontal: ms(15), paddingVertical: ms(5), borderRadius: ms(5) }}
                            colors={[Colors.primary, Colors.secondary]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                        >
                            <Text style={{
                                color: 'white',
                                fontSize: fs.sl,
                                fontWeight: 'bold',
                                letterSpacing: 3,
                            }}>
                                Edit
                            </Text>
                        </LinearGradient>
                    </TouchableOpacity>
                ) : (
                    <View style={{ flexDirection: 'row' }}>
                        <TouchableOpacity onPress={() => setEditMode(false)}>
                            <LinearGradient
                                style={{ paddingHorizontal: ms(15), paddingVertical: ms(5), borderRadius: ms(5) }}
                                colors={[Colors.primary, Colors.secondary]}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                            >
                                <Text style={{
                                    color: 'white',
                                    fontSize: fs.sl,
                                    fontWeight: 'bold',
                                    letterSpacing: 3,
                                }}>
                                    Cancel
                                </Text>
                            </LinearGradient>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={saveInfo}>
                            <LinearGradient
                                style={{ paddingHorizontal: ms(15), paddingVertical: ms(5), borderRadius: ms(5), marginLeft: ms(10) }}
                                colors={[Colors.primary, Colors.secondary]}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                            >
                                <Text style={{
                                    color: 'white',
                                    fontSize: fs.sl,
                                    fontWeight: 'bold',
                                    letterSpacing: 3,
                                }}>
                                    Update
                                </Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    </View>
                )}
            </View>
            <LinearGradient
                style={{ padding: ms(20), borderRadius: ms(5) }}
                colors={[Colors.primary, Colors.secondary]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
            >
                <View style={{ flexDirection: 'row' }}>
                    <View>
                        <Text style={{ color: 'white', fontWeight: '500', fontSize: fs.sl }}>{formData?.fullName}</Text>
                        <Text style={{ color: 'white', fontWeight: '500', fontSize: fs.sl }}>{formData?.phone}</Text>
                        <Text style={{ color: 'white', fontWeight: '500', fontSize: fs.sl }}>{formData.email}</Text>
                    </View>
                </View>
            </LinearGradient>
            <View>
                {[
                    { label: 'Full Name', key: 'fullName', type: 'text', placeholder: 'Enter Your Full Name' },
                    { label: 'Email Address', key: 'email', type: 'email', placeholder: 'Email Address' },
                    // { label: 'Mobile Number', key: 'phone', type: 'number', placeholder: 'Mobile Number 1' },
                    { label: 'Alternative Mobile Number', key: 'phone2', type: 'number', placeholder: 'Mobile Number 2' },
                    { label: 'Date Of Birth', key: 'dob', type: 'dob', placeholder: 'Actual Date of Birth' },
                    { label: 'Gender', key: 'gender', type: 'gender', placeholder: 'Gender' },
                    { label: 'Adhar Number', key: 'adharNumber', type: 'number', placeholder: 'Adhar Number' },
                    { label: 'Passport Number', key: 'passportNumber', type: 'text', placeholder: 'Passport Number' },
                    { label: 'House Number', key: 'houseNumber', type: 'text', placeholder: 'House Number' },
                    { label: 'Driving License Number', key: 'drivingLicenseNumber', type: 'text', placeholder: 'Driving License Number' },
                    { label: 'Housing Status', key: 'housingStatus', type: 'dropdown', placeholder: 'Housing Status' },
                    { label: 'Spouse Name', key: 'spouseName', type: 'text', placeholder: 'Spouse Name' },
                    { label: 'Spouse Date of Birth', key: 'spouseDOB', type: 'dob', placeholder: 'Spouse Actual Date of Birth' },
                    { label: 'Date of Marriage (Even if Divorced)', key: 'dateOfMarriage', type: 'dob', placeholder: 'Date of Marriage (Even if Divorced)' },
                ].map((field) => (
                    field.type === 'dropdown' ?
                        <Dropdown_List
                            key={field.key}
                            data={['Rented House', 'Owned House']}
                            placeholder="Select housing status"
                            setSelected={(val) => setFormData({ ...formData, [field.key]: val })}
                            label={field.label}
                            defaultValue={formData.housingStatus}
                            disabled={editMode ? false : true}
                        />
                        :
                        <View key={field.key}>
                            <Number_Input
                                label={field.label}
                                placeholder={field.placeholder}
                                type={field.type}
                                value={
                                    field.type === 'dob'
                                        ? formData[field.key]
                                            ? dayjs(formData[field.key]).format("DD-MM-YYYY")
                                            : "" // empty string if no value
                                        : formData[field.key] ?? ""
                                }
                                editable={editMode}
                                onChangeNumber={(val) =>
                                    setFormData({
                                        ...formData,
                                        [field.key]: field.type === 'dob' ? val?.apiDate || '' : val,
                                    })
                                }
                            />
                            {field.type === 'email' &&
                                (<TouchableOpacity onPress={emailVerify}>
                                    <Text style={{ textAlign: 'right', color: verifyEmail ? Colors.primary : 'red', fontWeight: 'bold' }}>Veify</Text>
                                </TouchableOpacity>)
                            }
                        </View>
                ))}
            </View>
            {editMode && (
                <View style={{ marginBottom: verticalScale(25) }}>
                    <Button text="Update" onPress={saveInfo} />
                </View>
            )}
        </Wrap>
    );
};

export default ProfileScreen;

const Wrap = ({ children, refreshControl }) => {
    return (
        <SafeAreaProvider>
            <SafeAreaView
                style={Styles.safeArea}
                edges={['left', 'right']}
            >
                <StatusBar
                    translucent={false}
                    backgroundColor={Colors.primary || '#000'}
                    barStyle="light-content"
                    hidden={false}
                    animated={true}
                />
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : -ms(20)}
                    style={Styles.keyboardView}
                >
                    <ScrollView
                        contentContainerStyle={Styles.scrollContainer}
                        keyboardShouldPersistTaps="handled"
                        showsVerticalScrollIndicator={false}
                        refreshControl={refreshControl}
                    >
                        <Image
                            source={profile}
                            resizeMode="contain"
                            style={{ width: '100%', height: moderateScale(75), marginTop: ms(25) }}
                        />
                        <View style={Styles.innerView}>{children}</View>
                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </SafeAreaProvider>
    );
};