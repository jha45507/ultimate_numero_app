import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    ToastAndroid,
    StyleSheet,
    ScrollView,
} from 'react-native';
import axios from 'axios';
import Modal from 'react-native-modal';
import { moderateScale, ms } from 'react-native-size-matters';
import Wrapper from '../../Wrapper';
import { fs } from '../../../common/fontSize';
import { Button, PremiumText } from '../../../common/input';
import { Number_Input } from '../../../common/Number_Input';
import { API } from '@env';

const ChildLuckyName = ({ navigation }) => {
    const [dob, setDob] = useState('');
    const [names, setNames] = useState(['']);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [luckyLetters, setLuckyLetters] = useState([]);
    const [unluckyLetters, setUnluckyLetters] = useState([]);
    const [isVisible, setIsVisible] = useState(false);
    const [error, setError] = useState(false);

    // ✅ Validate only letters and spaces
    const handleNameChange = (index, value) => {
        const regex = /^[a-zA-Z\s]*$/;
        if (!regex.test(value)) {
            ToastAndroid.show(
                'Please enter a valid name (letters and spaces only).',
                ToastAndroid.SHORT
            );
            return;
        }

        const updated = [...names];
        updated[index] = value;
        setNames(updated);
    };

    const addNameField = () => {
        if (names.length < 10) setNames([...names, '']);
    };

    const removeNameField = (index) => {
        if (names.length > 1) {
            const updated = [...names];
            updated.splice(index, 1);
            setNames(updated);
        }
    };

    // ✅ Fetch Lucky & Unlucky Letters
    const fetchLuckyLetters = async () => {
        if (!dob?.apiDate) {
            setError(true);
            ToastAndroid.show('Please select a valid date of birth.', ToastAndroid.SHORT);
            return;
        }

        try {
            const { data } = await axios.post(`${API}name/lucky-letters`, {
                dateOfBirth: dob.apiDate,
            });

            if (data?.success) {
                setLuckyLetters(data.data.luckyLetters || []);
                setUnluckyLetters(data.data.unluckyLetters || []);
                setIsVisible(true);
            }
        } catch (error) {
            console.log('Error fetching lucky letters:', error);
            ToastAndroid.show('Error fetching lucky letters.', ToastAndroid.SHORT);
        }
    };

    // ✅ Submit Handler
    const handleSubmit = async () => {
        const validNames = names.filter((n) => n.trim() !== '');
        if (!dob || validNames.length === 0) {
            ToastAndroid.show('Please enter DOB and at least one name.', ToastAndroid.SHORT);
            return;
        }

        setIsSubmitting(true);
        try {
            const { data } = await axios.post(`${API}name/lucky-name`, {
                dateOfBirth: dob.apiDate,
                names: validNames,
            });
            if (data?.success) {
                navigation.navigate('ResultOfLuckyName', { data: data.data });
            }
        } catch (error) {
            console.log('Error submitting form:', error);
            ToastAndroid.show('Error submitting form. Try again later.', ToastAndroid.SHORT);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Wrapper>
            <PremiumText
                text={`Find the perfect baby name that aligns with your child’s numerological profile. We suggest names believed to attract happiness, intelligence, and a bright future.\n\nSimply enter your baby’s birth date and a few name options, and we’ll help you choose the most favorable one.`}
            />

            {/* Date of Birth Input */}
            <View style={{ position: 'relative', marginTop: ms(10) }}>
                <Number_Input
                    label="Date of Birth"
                    placeholder="DD-MM-YYYY"
                    max={true}
                    type="dob"
                    onChangeNumber={setDob}
                    value={dob?.apiDate}
                    error={error}
                    importent
                />

                {dob && !error && (
                    <TouchableOpacity
                        onPress={fetchLuckyLetters}
                        style={{ position: 'absolute', bottom: -ms(10), right: 0 }}
                    >
                        <Text
                            style={{
                                fontSize: fs.s,
                                color: 'green',
                                fontWeight: '600',
                            }}
                        >
                            Your Lucky Alphabets
                        </Text>
                    </TouchableOpacity>
                )}
            </View>

            {/* Modal for Lucky / Unlucky Letters */}
            <Modal
                isVisible={isVisible}
                onSwipeComplete={() => setIsVisible(false)}
                swipeDirection={['down']}
                onBackdropPress={() => setIsVisible(false)}
                backdropTransitionOutTiming={0}
                style={styles.modal}
                propagateSwipe
            >
                <View style={styles.content}>
                    <View style={styles.handle} />
                    <ScrollView
                        contentContainerStyle={{ padding: 20 }}
                        showsVerticalScrollIndicator={false}
                    >
                        {luckyLetters.length > 0 && (
                            <View style={styles.luckyBox}>
                                <Text style={styles.luckyTitle}>✨ Lucky Starting Letters</Text>
                                <Text style={styles.luckyDesc}>
                                    These letters are particularly auspicious for your baby's first name:
                                </Text>
                                <View style={styles.letterWrap}>
                                    {luckyLetters.map((l, i) => (
                                        <Text key={i} style={styles.luckyLetter}>
                                            {l.toUpperCase()}
                                        </Text>
                                    ))}
                                </View>
                                <Text style={styles.tipText}>
                                    💡 Tip: Names starting with these letters bring positive energy.
                                </Text>
                            </View>
                        )}

                        {unluckyLetters.length > 0 && (
                            <View style={styles.unluckyBox}>
                                <Text style={styles.unluckyTitle}>⚠️ Avoid These Starting Letters</Text>
                                <Text style={styles.unluckyDesc}>
                                    Avoid starting names with these letters for better numerological harmony:
                                </Text>
                                <View style={styles.letterWrap}>
                                    {unluckyLetters.map((l, i) => (
                                        <Text key={i} style={styles.unluckyLetter}>
                                            {l.toUpperCase()}
                                        </Text>
                                    ))}
                                </View>
                                <Text style={styles.tipText}>
                                    💡 Tip: These letters may create conflicting vibrations.
                                </Text>
                            </View>
                        )}
                    </ScrollView>
                </View>
            </Modal>

            {/* Name Inputs */}
            {names.map((name, index) => (
                <View key={index} style={styles.nameRow}>
                    <Number_Input
                        label={`Full Name ${index + 1}`}
                        placeholder="Enter full name"
                        type="text"
                        onChangeNumber={(value) => handleNameChange(index, value)}
                        value={name}
                        error={false}
                        importent
                        style={{ flex: 1 }}
                    />

                    <View style={{ position: 'absolute', right: ms(5), top: ms(25) }}>
                        {names.length > 1 && (
                            <TouchableOpacity onPress={() => removeNameField(index)}>
                                <Text style={{ color: 'red', fontSize: fs.s, fontWeight: 'bold' }}>Delete</Text>
                            </TouchableOpacity>
                        )}
                    </View>

                </View>
            ))}

            {names.length < 10 && (
                <TouchableOpacity onPress={addNameField} style={styles.addBtn}>
                    <Text style={styles.addBtnText}>+ Add Another Name</Text>
                </TouchableOpacity>
            )}

            <Button onPress={handleSubmit} text="Find Lucky Name" disable={isSubmitting} />
        </Wrapper>
    );
};

export default ChildLuckyName;

const styles = StyleSheet.create({
    nameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: moderateScale(10),
        position: 'relative'
    },
    deleteText: {
        color: 'red',
        fontSize: fs.s,
        fontWeight: 'bold',
        marginLeft: ms(5),
    },
    addBtn: {
        backgroundColor: '#f0f0f0',
        padding: moderateScale(10),
        borderRadius: 8,
        alignItems: 'center',
        marginTop: moderateScale(10),
    },
    addBtnText: {
        color: '#333',
        fontWeight: '500',
    },
    luckyBox: {
        backgroundColor: '#ECFDF5',
        borderColor: '#A7F3D0',
        borderWidth: 1,
        borderRadius: 10,
        padding: moderateScale(12),
        marginTop: moderateScale(15),
    },
    luckyTitle: {
        fontSize: fs.m,
        color: '#047857',
        fontWeight: '700',
    },
    luckyDesc: {
        color: '#065F46',
        fontSize: fs.s,
        marginTop: 4,
    },
    letterWrap: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginTop: 8,
    },
    luckyLetter: {
        backgroundColor: '#D1FAE5',
        color: '#065F46',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 20,
        marginRight: 6,
        marginBottom: 6,
        fontWeight: '600',
    },
    tipText: {
        fontSize: fs.xs,
        color: '#065F46',
        fontStyle: 'italic',
        marginTop: 8,
    },
    unluckyBox: {
        backgroundColor: '#FEF2F2',
        borderColor: '#FECACA',
        borderWidth: 1,
        borderRadius: 10,
        padding: moderateScale(12),
        marginTop: moderateScale(15),
    },
    unluckyTitle: {
        fontSize: fs.m,
        color: '#B91C1C',
        fontWeight: '700',
    },
    unluckyDesc: {
        color: '#7F1D1D',
        fontSize: fs.s,
        marginTop: 4,
    },
    unluckyLetter: {
        backgroundColor: '#FECACA',
        color: '#7F1D1D',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 20,
        marginRight: 6,
        marginBottom: 6,
        fontWeight: '600',
    },
    modal: {
        justifyContent: 'flex-end',
        margin: 0,
    },
    content: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        maxHeight: '70%',
        paddingBottom: 20,
    },
    handle: {
        width: 50,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#ccc',
        alignSelf: 'center',
        marginVertical: 10,
    },
});
