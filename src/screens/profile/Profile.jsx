import React, { useState } from 'react';
import Wrap from '../Wrap';
import { Number_Input } from '../../common/Number_Input';
import { Button } from '../../common/input';
import { View, ActivityIndicator } from 'react-native';
import { verticalScale } from 'react-native-size-matters';
import { useSelector } from 'react-redux'
import { selectUser } from '../../store/userSlice';
import axios from 'axios';
import { API } from '@env'

const ProfileScreen = ({ navigation }) => {
    const user = useSelector(selectUser)
    const [editMode, setEditMode] = useState(false);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        fullName: user.fullName || "",
        dob: user.userDetails.dob || "",
        gender: user.userDetails.gender || "",
        phone: user.phone || "",
        phone2: user.phone2 || "",
        email: user.email || "",
        adhar: user.userDetails.adharNumber || "",
        passport: user.userDetails.passportNumber || "",
        houseNumber: user.userDetails.houseNumber || "",
        housingStatus: user.userDetails.housingStatus || "",
        spouseName: user.userDetails.spouseName || "",
        spouseDOB: user.userDetails.spouseDOB || "",
        dateOfMarriage: user.userDetails.dateOfMarriage || ""
    });

    const enableInput = () => setEditMode(true);

    const saveInfo = async () => {
        try {
            const res = await axios.put(API + '/user/details/update', { formData })
            if (res.data.success) {
                navigation.navigate('Tabs', {
                    params: 'HomeScreen'
                })
            }
        } catch (error) {
            console.log(error)
        }
    };

    if (loading) return <ActivityIndicator size="large" style={{ marginTop: 50 }} />;

    return (
        <Wrap heading="Profile Information">
            {!editMode &&
                <View style={{ marginBottom: verticalScale(25) }}>
                    <Button text="Edit" onPress={enableInput} />
                </View>
            }

            <View>
                <Number_Input
                    label="Full Name"
                    placeholder="Enter Your Full Name"
                    type='text'
                    value={formData.fullName}
                    editable={editMode}
                    onChangeNumber={(val) => setFormData({ ...formData, fullName: val })}
                />

                <Number_Input
                    label="Date Of Birth"
                    placeholder="Actual Date of Birth"
                    type='dob'
                    value={formData.dob}
                    editable={editMode}
                    onChangeNumber={(val) => setFormData({ ...formData, dob: val })}
                />

                <Number_Input
                    label="Mobile Number"
                    placeholder="Mobile Number 1"
                    type='number'
                    value={formData.phone}
                    editable={editMode}
                    onChangeNumber={(val) => setFormData({ ...formData, phone: val })}
                />

                <Number_Input
                    label="Alternative Mobile Number"
                    placeholder="Mobile Number 2"
                    type='number'
                    value={formData.phone2}
                    editable={editMode}
                    onChangeNumber={(val) => setFormData({ ...formData, phone2: val })}
                />

                <Number_Input
                    label="Email Address"
                    placeholder="Email Address"
                    type='email'
                    value={formData.email}
                    editable={editMode}
                    onChangeNumber={(val) => setFormData({ ...formData, email: val })}
                />

                <Number_Input
                    label="Gender"
                    placeholder="Gender"
                    type='gender'
                    value={formData.gender}
                    editable={editMode}
                    onChangeNumber={(val) => setFormData({ ...formData, gender: val })}
                />

                <Number_Input
                    label="Adhar Number"
                    placeholder="Adhar Number"
                    type='number'
                    value={formData.adhar}
                    editable={editMode}
                    onChangeNumber={(val) => setFormData({ ...formData, adhar: val })}
                />

                <Number_Input
                    label="Passport Number"
                    placeholder="Passport Number"
                    type='text'
                    value={formData.passport}
                    editable={editMode}
                    onChangeNumber={(val) => setFormData({ ...formData, passport: val })}
                />

                <Number_Input
                    label="House Number"
                    placeholder="House Number"
                    type='text'
                    value={formData.houseNumber}
                    editable={editMode}
                    onChangeNumber={(val) => setFormData({ ...formData, houseNumber: val })}
                />

                <Number_Input
                    label="Housing Status"
                    placeholder="Housing Status"
                    type='text'
                    value={formData.housingStatus}
                    editable={editMode}
                    onChangeNumber={(val) => setFormData({ ...formData, housingStatus: val })}
                />

                <Number_Input
                    label="Spouse Name"
                    placeholder="Spouse Name"
                    type='text'
                    value={formData.spouseName}
                    editable={editMode}
                    onChangeNumber={(val) => setFormData({ ...formData, spouseName: val })}
                />

                <Number_Input
                    label="Spouse Date of Birth"
                    placeholder="Spouse Actual Date of Birth"
                    type='dob'
                    value={formData.spouseDOB}
                    editable={editMode}
                    onChangeNumber={(val) => setFormData({ ...formData, spouseDOB: val })}
                />

                <Number_Input
                    label="Date of Marriage (Even if Divorced)"
                    placeholder="Date of Marriage (Even if Divorced)"
                    type='dob'
                    value={formData.dateOfMarriage}
                    editable={editMode}
                    onChangeNumber={(val) => setFormData({ ...formData, dateOfMarriage: val })}
                />
            </View>

            {editMode &&
                <View>
                    <Button text="Save" onPress={saveInfo} />
                </View>
            }
        </Wrap>
    );
};

export default ProfileScreen;