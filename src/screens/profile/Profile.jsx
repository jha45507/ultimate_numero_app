import React, { useState } from 'react';
import Wrap from '../Wrap';
import { Number_Input } from '../../common/Number_Input';
import { Button } from '../../common/input';
import { View, ActivityIndicator } from 'react-native';
import { verticalScale } from 'react-native-size-matters';
import { useSelector } from 'react-redux'
import { selectUser } from '../../store/userSlice';

const ProfileScreen = () => {
    const userDetails = useSelector(selectUser)
    console.log(userDetails)
    const [editMode, setEditMode] = useState(false);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        name: userDetails.fullName || "",
        dob: userDetails.dob || "",
        gender: userDetails.gender || "",
        mobile1: userDetails.phone || "",
        mobile2: userDetails.phone2 || "",
        email: userDetails.email || "",
        // adhar: userDetails || "",
        // passport: userDetails || "",
        house: userDetails.houseNumber || "",
        house_statue: userDetails.housingStatus || "",
        spouseName: userDetails.spouseName || "",
        spouseDob: userDetails.spouseDOB || "",
        dom: userDetails.dateOfMarriage || ""
    });

    const enableInput = () => setEditMode(true);

    const saveInfo = async () => {
        console.log("Saving data:", formData);
        setEditMode(false);
        // Your save logic here...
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
                    value={formData.name}
                    editable={editMode}
                    onChangeNumber={(val) => setFormData({ ...formData, name: val })}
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
                    value={formData.mobile1}
                    editable={editMode}
                    onChangeNumber={(val) => setFormData({ ...formData, mobile1: val })}
                />

                <Number_Input
                    label="Alternative Mobile Number"
                    placeholder="Mobile Number 2"
                    type='number'
                    value={formData.mobile2}
                    editable={editMode}
                    onChangeNumber={(val) => setFormData({ ...formData, mobile2: val })}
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

                {/* <Number_Input
                    label="Adhar Number"
                    placeholder="Adhar Number"
                    type='number'
                    value={formData.adhar}
                    editable={editMode}
                    onChangeNumber={(val) => setFormData({ ...formData, adhar: val })}
                /> */}

                {/* <Number_Input
                    label="Passport Number"
                    placeholder="Passport Number"
                    type='text'
                    value={formData.passport}
                    editable={editMode}
                    onChangeNumber={(val) => setFormData({ ...formData, passport: val })}
                /> */}

                <Number_Input
                    label="House Number"
                    placeholder="House Number"
                    type='text'
                    value={formData.house}
                    editable={editMode}
                    onChangeNumber={(val) => setFormData({ ...formData, house: val })}
                />

                <Number_Input
                    label="Housing Status"
                    placeholder="Housing Status"
                    type='text'
                    value={formData.house_statue}
                    editable={editMode}
                    onChangeNumber={(val) => setFormData({ ...formData, house_statue: val })}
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
                    value={formData.spouseDob}
                    editable={editMode}
                    onChangeNumber={(val) => setFormData({ ...formData, spouseDob: val })}
                />

                <Number_Input
                    label="Date of Marriage (Even if Divorced)"
                    placeholder="Date of Marriage (Even if Divorced)"
                    type='dob'
                    value={formData.dom}
                    editable={editMode}
                    onChangeNumber={(val) => setFormData({ ...formData, dom: val })}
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