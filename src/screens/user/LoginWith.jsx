import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';

export default function LoginWith({ text }) {
    return (
        <View style={{ marginTop: verticalScale(20) }}>
            {/* Divider with Text */}
            <View style={styles.dividerContainer}>
                <View style={styles.line} />
                <Text style={styles.dividerText}>{text}</Text>
                <View style={styles.line} />
            </View>

            {/* Social Buttons */}
            <View style={styles.buttonContainer}>
                <TouchableOpacity style={[styles.button, styles.googleButton]}>
                    <FontAwesome name="google" size={moderateScale(18)} color="#EA4335" />
                    <Text style={styles.buttonText}>Google</Text>
                </TouchableOpacity>

                <TouchableOpacity style={[styles.button, styles.facebookButton]}>
                    <FontAwesome name="facebook" size={moderateScale(18)} color="#1877F2" />
                    <Text style={styles.buttonText}>Facebook</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = {
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: verticalScale(10),
    },
    line: {
        flex: 1,
        height: 1,
        backgroundColor: '#ccc',
    },
    dividerText: {
        marginHorizontal: scale(10),
        color: '#666',
        fontSize: moderateScale(12),
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: scale(10),
    },
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ccc',
        paddingVertical: verticalScale(8),
        paddingHorizontal: scale(12),
        borderRadius: moderateScale(6),
        marginHorizontal: scale(6),
    },
    googleButton: {
        backgroundColor: '#fff',
    },
    facebookButton: {
        backgroundColor: '#fff',
    },
    buttonText: {
        marginLeft: scale(6),
        fontSize: moderateScale(14),
        color: '#333',
    },
};