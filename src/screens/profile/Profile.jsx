import React, { useState, useCallback } from 'react';
import Wrap from '../Wrap';
import { Number_Input } from '../../common/Number_Input';
import { Button, Dropdown_List } from '../../common/input';
import { View, ActivityIndicator, ScrollView, RefreshControl } from 'react-native';
import { ms, verticalScale } from 'react-native-size-matters';
import { useSelector, useDispatch } from 'react-redux';
import { selectUser, setUser } from '../../store/userSlice';
import axios from 'axios';
import { API } from '@env';
import AsyncStorage from '@react-native-async-storage/async-storage';
import dayjs from "dayjs";

const ProfileScreen = () => {
    const dispatch = useDispatch();
    const user = useSelector(selectUser);

    const [editMode, setEditMode] = useState(false);
    const [loading, setLoading] = useState(false);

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

    const enableInput = () => setEditMode(true);

    const fetchUserDetails = useCallback(async () => {
        // setRefreshing(true);
        const token = await AsyncStorage.getItem('token');
        try {
            const res = await axios.get(`${API}user/details/`, {
                headers: { Authorization: `Bearer ${token}` },
            });

            if (res.data.success) {
                dispatch(setUser(res.data.userDetails));
                setFormData({
                    dob: res.data.userDetails?.dob || '',
                    gender: res.data.userDetails?.gender || '',
                    adharNumber: res.data.userDetails?.adharNumber || '',
                    passportNumber: res.data.userDetails?.passportNumber || '',
                    houseNumber: res.data.userDetails?.houseNumber || '',
                    drivingLicenseNumber: res.data.userDetails?.drivingLicenseNumber || '',
                    housingStatus: res.data.userDetails?.housingStatus || '',
                    spouseName: res.data.userDetails?.spouseName || '',
                    spouseDOB: res.data.userDetails?.spouseDOB || '',
                    dateOfMarriage: res.data.userDetails?.dateOfMarriage || '',
                });
            }
        } catch (error) {
            console.log(error?.response || error);
        } finally {
            // setRefreshing(false);
        }
    }, [dispatch]);

    const saveInfo = async () => {
        setLoading(true);
        const token = await AsyncStorage.getItem('token');
        try {
            const res = await axios.put(`${API}user/details/update`, formData, {
                headers: { Authorization: `Bearer ${token}` },
            });
            console.log(res)
            if (res?.data.success) {
                // setFormData({
                //     fullName: res.data.user?.fullName || '',
                //     email: res.data.user?.email || '',
                //     phone: res.data.user?.phone || '',
                //     phone2: res.data.user?.phone2 || '',
                // })
                dispatch(setUser(res.data.user));
                setEditMode(false);
                await fetchUserDetails(); // refresh after update
            }
        } catch (error) {
            console.log(error?.response || error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <ActivityIndicator size="large" style={{ marginTop: ms(50) }} />;

    return (
        <Wrap heading="Profile Information">
            <ScrollView>
                <View style={{ marginBottom: verticalScale(25) }}>
                    {!editMode ? (
                        <Button text="Edit" onPress={enableInput} />
                    ) : (
                        <Button text="Update" onPress={saveInfo} />
                    )}
                </View>
                {/* displayDate / apiDate */}
                <View>
                    {[
                        { label: 'Full Name', key: 'fullName', type: 'text', placeholder: 'Enter Your Full Name' },
                        { label: 'Email Address', key: 'email', type: 'email', placeholder: 'Email Address' },
                        { label: 'Mobile Number', key: 'phone', type: 'number', placeholder: 'Mobile Number 1' },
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
                                data={['Rented House', 'Owned House']}
                                placeholder="Select housing status"
                                setSelected={(val) => setFormData({ ...formData, [field.key]: val })}
                                label={field.label}
                            />
                            :
                            <Number_Input
                                key={field.key}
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
                    ))}
                </View>

                {editMode && (
                    <View style={{ marginBottom: verticalScale(25) }}>
                        <Button text="Update" onPress={saveInfo} />
                    </View>
                )}
            </ScrollView>
        </Wrap>
    );
};

export default ProfileScreen;
