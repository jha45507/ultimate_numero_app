import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { Number_Input } from '../../common/Number_Input';
import { Button, Dropdown_List } from '../../common/input';
import { View, ActivityIndicator, ScrollView, KeyboardAvoidingView, StatusBar, Text, TouchableOpacity, Alert, Platform, Modal, Image } from 'react-native';
import { moderateScale, ms, s, verticalScale } from 'react-native-size-matters';
import { useSelector, useDispatch } from 'react-redux';
import { selectUser, setUser } from '../../store/userSlice';
import axios from 'axios';
import { API } from '@env';
import AsyncStorage from '@react-native-async-storage/async-storage';
import dayjs from "dayjs";
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Styles } from '../../styles/styles';
import { Colors } from '../../common/color';
import { fs } from '../../common/fontSize';
import Icon from '../../common/icons';
import { setNumeroData } from '../../store/numeroDataSlice';
import { setNumeroInsights } from '../../store/numeroInsightsSlice';
import { useFocusEffect } from '@react-navigation/native';
import { Information, Warning } from '../../common/UsingChaldeanSystemDisclaimer';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import GradientButton from '../../common/gradientBtn';

// Validation patterns using regex
const VALIDATION_PATTERNS = {
    fullName: {
        pattern: /^[a-zA-Z\s]{2,100}$/,
        message: 'Name must contain only letters and spaces (2-50 characters)'
    },
    email: {
        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        message: 'Please enter a valid email address'
    },
    phone: {
        pattern: /^[6-9]\d{9}$/,
        message: 'Please enter a valid 10-digit mobile number'
    },
    phone2: {
        pattern: /^[6-9]\d{9}$/,
        message: 'Please enter a valid 10-digit mobile number'
    },
    adharNumber: {
        pattern: /^\d{12}$/,
        message: 'Aadhaar number must be 12 digits'
    },
    passportNumber: {
        pattern: /^[A-Z]{1}[0-9]{7}$/,
        message: 'Passport number format: A1234567'
    },
    drivingLicenseNumber: {
        pattern: /^[A-Z]{2}[0-9]{2}[A-Z0-9]{11}$/,
        message: 'Invalid driving license format'
    },
    houseNumber: {
        pattern: /^[a-zA-Z0-9\s\-\/]{1,20}$/,
        message: 'House number can contain letters, numbers, spaces, - and /'
    },
    spouseName: {
        pattern: /^[a-zA-Z\s]{2,100}$/,
        message: 'Spouse name must contain only letters and spaces (2-50 characters)'
    }
};

const ProfileScreen = ({ navigation, route }) => {
    const dispatch = useDispatch();
    //const user = useSelector(selectUser);
    const user = useSelector((state) => state.user.user);
    const [editMode, setEditMode] = useState(false);
    const [loading, setLoading] = useState(false);
    const [verifyEmail, setVerifyEmail] = useState(false);
    const [status, setStatus] = useState(false);
    const [fieldErrors, setFieldErrors] = useState({});

    const [avatar, setAvatar] = useState(user?.avatar || null);
    const [imageModalVisible, setImageModalVisible] = useState(false);
    
    const openImageModal = () => setImageModalVisible(true);
    const closeImageModal = () => setImageModalVisible(false);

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
        drivingLicenseNumber: user?.userDetails?.drivingLicenseNumber || '',
        housingStatus: user?.userDetails?.housingStatus || '',
        spouseName: user?.userDetails?.spouseName || '',
        spouseDOB: user?.userDetails?.spouseDOB || '',
        dateOfMarriage: user?.userDetails?.dateOfMarriage || '',
        maritalStatus: user?.userDetails?.maritalStatus || '',
    });

    const imagePickerOptions = {
    mediaType: 'photo',
    quality: 0.8,
    includeBase64: false,
    saveToPhotos: true,
};

const handleLaunchCamera = async () => {
    closeImageModal();
    try {
        const result = await launchCamera(imagePickerOptions);
         console.log("📸 Camera result:", result); 
        if (result?.assets && result.assets.length > 0) {
            const asset = result.assets[0];
            console.log("Selected camera image asset:", asset);
            console.log("Image URI from camera:", asset.uri);
            setAvatar(asset.uri);
            handleFieldChange('avatar', asset.uri); // keep image uri in formData if you want to submit it
            console.log("Avatar passed to API (formData):", asset.uri);
        }
    } catch (err) {
        console.log('Camera error', err);
        Alert.alert('Error', 'Unable to open camera');
    }
};

const handleLaunchGallery = async () => {
    closeImageModal();
    try {
        const result = await launchImageLibrary(imagePickerOptions);
        console.log("🖼️ Gallery result:", result); 
        if (result?.assets && result.assets.length > 0) {
            const asset = result.assets[0];

             console.log("🖼️ Selected gallery image asset:", asset);
            console.log("🖼️ Image URI from gallery:", asset.uri);
            setAvatar(asset.uri);
            handleFieldChange('avatar', asset.uri); // keep image uri in formData if you want to submit it
            console.log("📤 Avatar passed to API (formData):", asset.uri);
        }
    } catch (err) {
        console.log('Gallery error', err);
        Alert.alert('Error', 'Unable to open gallery');
    }
};

    // Memoized dropdown options
    const dropdownOptions = useMemo(() => ({
        houseStatus: ['Rented House', 'Owned House'],
        maritalStatus: ['Single', 'Married', 'Divorced', 'Widowed']
    }), []);

    // Validate individual field
    const validateField = useCallback((fieldName, value) => {
        if (!value && isRequiredField(fieldName)) {
            return `${getFieldLabel(fieldName)} is required`;
        }

        if (value && VALIDATION_PATTERNS[fieldName]) {
            const { pattern, message } = VALIDATION_PATTERNS[fieldName];
            if (!pattern.test(value.toString().trim())) {
                return message;
            }
        }

        // Date validations
        if (fieldName === 'dob' && value) {
            const birthDate = dayjs(value);
            const today = dayjs();
            const age = today.diff(birthDate, 'year');

            if (birthDate.isAfter(today)) {
                return 'Date of birth cannot be in the future';
            }
            if (age > 120) {
                return 'Please enter a valid date of birth';
            }
        }

        if (fieldName === 'spouseDOB' && value) {
            const spouseBirthDate = dayjs(value);
            const today = dayjs();

            if (spouseBirthDate.isAfter(today)) {
                return 'Spouse date of birth cannot be in the future';
            }
        }

        if (fieldName === 'dateOfMarriage' && value) {
            const marriageDate = dayjs(value);
            const today = dayjs();

            if (marriageDate.isAfter(today)) {
                return 'Date of marriage cannot be in the future';
            }
        }

        return null;
    }, []);

    // Check if field is required
    const isRequiredField = useCallback((fieldName) => {
        const alwaysRequired = ['fullName', 'email', 'dob', 'phone'];
        const marriageRequired = ['spouseName', 'spouseDOB', 'dateOfMarriage'];

        if (alwaysRequired.includes(fieldName)) return true;
        if (formData.maritalStatus !== 'Single' && marriageRequired.includes(fieldName)) return true;

        return false;
    }, [formData.maritalStatus]);

    // Get field label for error messages
    const getFieldLabel = useCallback((fieldName) => {
        const labels = {
            fullName: 'Full Name',
            email: 'Email Address',
            phone: 'Mobile Number',
            phone2: 'Alternative Mobile Number',
            dob: 'Date of Birth',
            gender: 'Gender',
            adharNumber: 'Aadhaar Number',
            passportNumber: 'Passport Number',
            houseNumber: 'House Number',
            drivingLicenseNumber: 'Driving License Number',
            housingStatus: 'Housing Status',
            maritalStatus: 'Marital Status',
            spouseName: 'Spouse Name',
            spouseDOB: 'Spouse Date of Birth',
            dateOfMarriage: 'Date of Marriage'
        };
        return labels[fieldName] || fieldName;
    }, []);

    // Validate all fields
    const validateAllFields = useCallback(() => {
        const errors = {};

        Object.keys(formData).forEach(fieldName => {
            const error = validateField(fieldName, formData[fieldName]);
            if (error) {
                errors[fieldName] = error;
            }
        });

        setFieldErrors(errors);
        return Object.keys(errors).length === 0;
    }, [formData, validateField]);

    // Handle field change with validation
    const handleFieldChange = useCallback((fieldName, value) => {
        setFormData(prev => ({ ...prev, [fieldName]: value }));

        // Clear error for this field and validate
        const error = validateField(fieldName, value);
        setFieldErrors(prev => ({
            ...prev,
            [fieldName]: error
        }));
    }, [validateField]);

    const getUserData = async () => {
        try {
            const token = await AsyncStorage.getItem('token');

            const [response, numeroData] = await Promise.all([
                axios.get(`${API}numero-insights/query`, {
                    headers: {
                        authorization: `Bearer ${token}`,
                    },
                }),
                axios.get(`${API}numero-data`),
            ]);

            if (response?.data.success) {
                dispatch(setNumeroInsights(response?.data?.data));
            }

            if (numeroData?.data.success) {
                dispatch(setNumeroData(numeroData?.data?.data));
            }
        } catch (error) {
            console.log(error.response)
        }
    };

    const saveInfo = async () => {
        if (!validateAllFields()) {
            Alert.alert('Validation Error', 'Please fix all field errors before submitting.');
            return;
        }

        setLoading(true);

        try {
            const token = await AsyncStorage.getItem('token');

            const res = await axios.put(`${API}user/details/update`, formData, {
                headers: { Authorization: `Bearer ${token}` },
            });

            if (res?.data.success) {
                const updatedUser = res.data.user;

                setFormData({
                    fullName: updatedUser?.fullName || '',
                    email: updatedUser?.email || '',
                    phone: updatedUser?.phone || '',
                    phone2: updatedUser?.phone2 || '',
                    dob: updatedUser.userDetails?.dob || '',
                    gender: updatedUser.userDetails?.gender || '',
                    adharNumber: updatedUser.userDetails?.adharNumber || '',
                    passportNumber: updatedUser.userDetails?.passportNumber || '',
                    houseNumber: updatedUser.userDetails?.houseNumber || '',
                    drivingLicenseNumber: updatedUser.userDetails?.drivingLicenseNumber || '',
                    housingStatus: updatedUser.userDetails?.housingStatus || '',
                    spouseName: updatedUser.userDetails?.spouseName || '',
                    spouseDOB: updatedUser.userDetails?.spouseDOB || '',
                    dateOfMarriage: updatedUser.userDetails?.dateOfMarriage || '',
                    maritalStatus: updatedUser.userDetails?.maritalStatus || '',
                });
                dispatch(setUser(updatedUser));
                setEditMode(false);
                setFieldErrors({});
                getUserData()
                setStatus("Profile updated successfully");
            }
        } catch (error) {
            console.log('Save error:', error?.response || error);
            Alert.alert('Error', 'Failed to update profile. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const emailVerify = async () => {
        // Implement email verification logic
    };

    // Memoized field configuration
    const fieldConfig = useMemo(() => [
        { label: 'Full Name', key: 'fullName', type: 'text', placeholder: 'Enter Your Full Name', importent: true },
        { label: 'Mobile Number', key: 'phone', type: 'number', placeholder: 'Mobile Number 1', importent: true },
        { label: 'Email Address', key: 'email', type: 'email', placeholder: 'Email Address', importent: true },
        { label: 'Date Of Birth', key: 'dob', type: 'dob', placeholder: 'Actual Date of Birth', importent: true },
        { label: 'Alternative Mobile Number', key: 'phone2', type: 'number', placeholder: 'Mobile Number 2' },
        { label: 'Gender', key: 'gender', type: 'gender', placeholder: 'Gender', importent: false },
        { label: 'Aadhaar Number', key: 'adharNumber', type: 'number', placeholder: 'Aadhaar Number', importent: false },
        { label: 'Passport Number', key: 'passportNumber', type: 'text', placeholder: 'Passport Number', importent: false },
        { label: 'House Number', key: 'houseNumber', type: 'text', placeholder: 'House Number', importent: false },
        // ...(formData.houseNumber ? [
        //     { label: 'Housing Status', key: 'housingStatus', type: 'dropdown', placeholder: 'Housing Status', importent: false },
        // ] : []),
        { label: 'Driving License Number', key: 'drivingLicenseNumber', type: 'text', placeholder: 'Driving License Number', importent: false },
        { label: 'Marital Status', key: 'maritalStatus', type: 'dropdown', placeholder: 'Marital Status', importent: false },
        ...(formData.maritalStatus !== 'Single' ? [
            { label: 'Spouse Name', key: 'spouseName', type: 'text', placeholder: 'Spouse Name', importent: true },
            { label: 'Spouse Date of Birth', key: 'spouseDOB', type: 'dob', placeholder: 'Spouse Actual Date of Birth', importent: true },
            { label: 'Date of Marriage (Even if Divorced)', key: 'dateOfMarriage', type: 'dob', placeholder: 'Date of Marriage (Even if Divorced)', importent: true },
        ] : [])
    ], [formData.maritalStatus]);

    // Status effect - moved after all hooks
    useEffect(() => {
        if (status) {
            const timer = setTimeout(() => setStatus(false), 1500);
            return () => clearTimeout(timer);
        }
    }, [status]);

    // Focus effect - moved after all hooks
    useFocusEffect(
        useCallback(() => {
            setFormData({
                fullName: user?.fullName || '',
                email: user?.email || '',
                phone: user?.phone || '',
                phone2: user?.phone2 || '',
                dob: user?.userDetails?.dob || '',
                gender: user?.userDetails?.gender || '',
                adharNumber: user?.userDetails?.adharNumber || '',
                passportNumber: user?.userDetails?.passportNumber || '',
                houseNumber: user?.userDetails?.houseNumber || '',
                drivingLicenseNumber: user?.userDetails?.drivingLicenseNumber || '',
                housingStatus: user?.userDetails?.housingStatus || '',
                spouseName: user?.userDetails?.spouseName || '',
                spouseDOB: user?.userDetails?.spouseDOB || '',
                dateOfMarriage: user?.userDetails?.dateOfMarriage || '',
                maritalStatus: user?.userDetails?.maritalStatus || '',
            })
            setEditMode(false)
            setFieldErrors({})
        }, [user, route.params])
    );

    // Loading state handled after all hooks are defined
    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color={Colors.primary} />
            </View>
        );
    }

    return (
        <Wrap>
            {status && (
                <Text style={{
                    textAlign: 'center',
                    marginBottom: ms(20),
                    borderWidth: ms(0.5),
                    paddingVertical: ms(10),
                    borderRadius: ms(5),
                    borderColor: '#065f46',
                    backgroundColor: '#c6f5e7ff',
                    fontSize: fs.m
                }}>
                    {status}
                </Text>
            )}
             <Warning containerStyle={{marginTop: moderateScale(0),}} backgroundColor={Colors.bgBlue50} borderColor={Colors.borderBlue300} showIcon={false} textColor={Colors.text} title='Note: ' titleColor={Colors.text}  text="Fill all the available details for more accurate numerology insights and predictions." />
            {/* <Information text="Fill all the available details for more accurate numerology insights and predictions." /> */}

            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' ,marginTop: moderateScale(10),}}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <TouchableOpacity
                        onPress={openImageModal}
                        activeOpacity={0.8}
                        style={{
                            width: ms(80),
                            height: ms(80),
                            borderRadius: ms(40),
                            borderWidth: ms(3),
                            borderColor: Colors.primary,
                            justifyContent: 'center',
                            alignItems: 'center',
                            overflow: 'hidden',
                            backgroundColor: '#f8fafc'
                        }}
                    >
                        {avatar ? (
                            <Image source={{ uri: avatar }} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
                        ) : (
                            <Icon type="Feather" name="camera" size={ms(28)} color={Colors.primary} />
                        )}
                    </TouchableOpacity>

                    <View style={{ marginLeft: ms(15) }}>
                        <Text style={{ fontSize: ms(20), fontWeight: '700', color: '#0b1220' }}>My Profile</Text>
                        <Text style={{ color: 'gray', fontSize: fs.s, marginTop: ms(4) }}>Updated your personal information</Text>
                     {!editMode ? (
                        <View style={{flexDirection:'row',marginTop:ms(5)}}>
                        <GradientButton
                            text="Edit"
                            width={85}
                            onPress={() => setEditMode(true)}
                            icon={{ type: 'Entypo', name: 'edit', }}
                            />
                        </View>
                ) : (
                    <View style={{ flexDirection: 'row', marginTop: ms(5), }}>
                        <GradientButton
                            text="Cancel"
                            onPress={() => {
                                setEditMode(false);
                                setFieldErrors({});
                            }}
                            icon={{ type: 'MaterialIcons', name: 'cancel', }}
                            style={{ marginRight: ms(10) }} 
                            />
                            <GradientButton
                            text="Update"
                            onPress={saveInfo}
                            icon={{ type: 'MaterialIcons', name: 'save', }}
                            />
                      
                    </View>
                )}
                    
             </View>

                    
                </View>
               
                {/* {!editMode ? (
                    <TouchableOpacity
                        onPress={() => setEditMode(true)}
                        style={{
                            paddingHorizontal: ms(15),
                            paddingVertical: ms(7),
                            borderRadius: ms(3),
                            backgroundColor: Colors.primary,
                            flexDirection: 'row',
                            alignItems: 'center'
                        }}
                    >
                        <Icon type="Entypo" name="edit" size={ms(15)} color="white" />
                        <Text style={{
                            color: 'white',
                            fontSize: fs.m,
                            fontWeight: '500',
                            letterSpacing: 3,
                            marginLeft: ms(15)
                        }}>
                            Edit
                        </Text>
                    </TouchableOpacity>
                ) : (
                    <View style={{ flexDirection: 'row' }}>
                        <TouchableOpacity
                            onPress={() => {
                                setEditMode(false);
                                setFieldErrors({});
                            }}
                            style={{
                                paddingHorizontal: ms(15),
                                paddingVertical: ms(7),
                                borderRadius: ms(3),
                                backgroundColor: Colors.primary,
                                flexDirection: 'row',
                                alignItems: 'center'
                            }}
                        >
                            <Icon type="MaterialIcons" name="cancel" size={ms(15)} color="white" />
                            <Text style={{
                                color: 'white',
                                fontSize: fs.m,
                                fontWeight: '500',
                                letterSpacing: 3,
                                marginLeft: ms(15)
                            }}>
                                Cancel
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={saveInfo}
                            style={{
                                paddingHorizontal: ms(15),
                                paddingVertical: ms(7),
                                borderRadius: ms(3),
                                backgroundColor: Colors.primary,
                                flexDirection: 'row',
                                alignItems: 'center',
                                marginLeft: ms(15)
                            }}
                        >
                            <Icon type="MaterialIcons" name="save" size={ms(15)} color="white" />
                            <Text style={{
                                color: 'white',
                                fontSize: fs.m,
                                fontWeight: '500',
                                letterSpacing: 3,
                                marginLeft: ms(15)
                            }}>
                                Update
                            </Text>
                        </TouchableOpacity>
                    </View>
                )} */}
            </View>

            <View>
                {fieldConfig.map((field) => (
                    field.type === 'dropdown' ? (
                        <View key={field.key}>
                            <Dropdown_List
                                data={field.key === 'maritalStatus' ? dropdownOptions.maritalStatus : dropdownOptions.houseStatus}
                                placeholder={field.key === 'maritalStatus' ? "Select Marital status" : "Select housing status"}
                                setSelected={(val) => handleFieldChange(field.key, val)}
                                label={field.label}
                                defaultValue={formData[field.key]}
                                disabled={!editMode}
                            />
                            {fieldErrors[field.key] && (
                                <Text style={{
                                    color: 'red',
                                    fontSize: fs.s,
                                    marginTop: ms(2),
                                    marginLeft: ms(5)
                                }}>
                                    {fieldErrors[field.key]}
                                </Text>
                            )}
                        </View>
                    ) : (
                        <View key={field.key}>
                            <Number_Input
                                label={field.label}
                                placeholder={field.placeholder}
                                type={field.type}
                                value={
                                    field.type === 'dob'
                                        ? formData[field.key]
                                            ? dayjs(formData[field.key]).format("DD-MM-YYYY")
                                            : ""
                                        : formData[field.key] ?? ""
                                }
                                editable={field.key === 'phone' ? false : editMode}
                                onChangeNumber={(val) =>
                                    handleFieldChange(
                                        field.key,
                                        field.type === 'dob' ? val?.apiDate || '' : val
                                    )
                                }
                                importent={field.importent}
                                error={fieldErrors[field.key]}
                                future={field.key === 'dateOfMarriage' ? true : false}
                                max={field.type === 'dob' && true}
                            />

                            {field.type === 'email' && (
                                <TouchableOpacity onPress={emailVerify}>
                                    <Text style={{
                                        textAlign: 'right',
                                        color: verifyEmail ? Colors.primary : 'red',
                                        fontWeight: 'bold',
                                        fontSize: fs.es
                                    }}>
                                        Verify Email
                                    </Text>
                                </TouchableOpacity>
                            )}

                            {field.key === 'phone' && (
                                <Text style={{
                                    fontWeight: 'bold',
                                    fontSize: fs.es,
                                    color: 'gray',
                                    marginTop: -ms(8)
                                }}>
                                    Mobile Number cannot be updated
                                </Text>
                            )}
                        </View>
                    )
                ))}
            </View>

            {/* {editMode && (
                <View style={{ marginBottom: verticalScale(25) }}>
                    <Button text="Update" onPress={saveInfo} />
                </View>
            )} */}

            <Modal
                visible={imageModalVisible}
                transparent
                animationType="slide"
                onRequestClose={closeImageModal}
            >
                <TouchableOpacity
                    activeOpacity={1}
                    onPress={closeImageModal}
                    style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.35)' }}
                >
                    <View style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        backgroundColor: '#fff',
                        paddingVertical: ms(18),
                        paddingHorizontal: ms(18),
                        borderTopLeftRadius: ms(12),
                        borderTopRightRadius: ms(12)
                    }}>
                        <TouchableOpacity
                            onPress={handleLaunchCamera}
                            style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: ms(12) }}
                        >
                            <Icon type="Feather" name="camera" size={ms(22)} color={Colors.primary} />
                            <Text style={{ marginLeft: ms(12), fontSize: fs.m }}>Camera</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={handleLaunchGallery}
                            style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: ms(12) }}
                        >
                            <Icon type="Feather" name="image" size={ms(22)} color={Colors.primary} />
                            <Text style={{ marginLeft: ms(12), fontSize: fs.m }}>Gallery</Text>
                        </TouchableOpacity>
                    </View>
                </TouchableOpacity>
            </Modal>
        </Wrap>

        
    );
};

export default ProfileScreen;

// Wrap component remains the same
const Wrap = ({ children, refreshControl }) => {
    return (
        <SafeAreaProvider>
            <SafeAreaView
                style={[Styles.safeArea,{backgroundColor:Colors.white}]}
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
                        <View style={Styles.innerView}>{children}</View>
                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </SafeAreaProvider>
    );
};