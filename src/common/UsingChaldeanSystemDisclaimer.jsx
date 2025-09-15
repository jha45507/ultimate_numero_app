import { Text, View } from 'react-native';
import React from 'react';
import { moderateScale, scale } from 'react-native-size-matters';
import { H2, Para } from './TestTag';

const UsingChaldeanSystemDisclaimer = () => {
    return (
        <View
            style={{
                backgroundColor: '#FFF9C4', // light yellow
                padding: moderateScale(15),
                borderRadius: moderateScale(10),
                marginTop: moderateScale(20),
                borderWidth: 1,
                borderColor: '#FBC02D', // darker yellow border
                elevation: 2
            }}
        >
            <H2 text="⚠️ Important Notice" />
            <Text
                style={{
                    fontSize: scale(14),
                    color: '#795548', // brown text for contrast
                    lineHeight: 25,
                    textAlign: 'justify',
                    marginTop: moderateScale(10),
                }}
            >
                Our application uses the{' '}
                <Text style={{ fontWeight: 'bold' }}>Chaldean numerology system</Text>{' '}
                for all name-based calculations. Results and interpretations are based
                on this system, which may differ from other numerology methods.
            </Text>
        </View>
    );
};

export default UsingChaldeanSystemDisclaimer;


export const Disclaimer = () => {
    return (
        <View
            style={{
                backgroundColor: '#FFF9C4', // light yellow
                padding: moderateScale(15),
                borderRadius: moderateScale(10),
                marginTop: moderateScale(20),
                borderWidth: 1,
                borderColor: '#FBC02D', // darker yellow border
                elevation: 2
            }}
        >
            {/* <H2 text="⚠️ Important Notice" /> */}
            <Text
                style={{
                    fontSize: scale(14),
                    color: '#795548', // brown text for contrast
                    lineHeight: 25,
                    textAlign: 'justify',
                    marginTop: moderateScale(10),
                }}
            >
                <Text style={{ fontWeight: 'bold' }}>⚠️ Karmic Debt Present:</Text>{' '}
                You have karmic lessons to address from past lives through these numbers.
            </Text>
        </View>
    );
};

export const Nodisclaimer = () => {
    return (
        <View
            style={{
                backgroundColor: '#c6f5e7ff', // light yellow
                padding: moderateScale(15),
                borderRadius: moderateScale(10),
                marginTop: moderateScale(20),
                borderWidth: 1,
                borderColor: '#065f46', // darker yellow border
                elevation: 2
            }}
        >
            <Text
                style={{
                    fontSize: scale(14),
                    color: '#795548', // brown text for contrast
                    lineHeight: 25,
                    textAlign: 'justify',
                    marginTop: moderateScale(10),
                }}
            >
                <Text style={{ fontWeight: 'bold' }}>✓ Clear Path:</Text>{' '}
                You do not carry direct karmic debt numbers, suggesting fewer past-life burdens to resolve.
            </Text>
        </View>
    );
};

export const Info = ({ text }) => {
    return (
        <View
            style={{
                backgroundColor: '#cce4f8ff', // light yellow
                padding: moderateScale(15),
                borderRadius: moderateScale(10),
                marginTop: moderateScale(20),
                borderWidth: 1,
                borderColor: '#689af8ff', // darker yellow border
                elevation: 2
            }}
        >
            <Text
                style={{
                    fontSize: scale(14),
                    color: '#795548', // brown text for contrast
                    lineHeight: 25,
                    textAlign: 'justify',
                    marginTop: moderateScale(10),
                }}
            >
                <Text style={{ fontWeight: 'bold' }}>ⓘ Karmic Wisdom:</Text>{' '}
                {text}
            </Text>
        </View>
    );
};


export const RightResult = ({ text, text1, color }) => {
    return (
        <View
            style={{
                backgroundColor: color ? color : '#c6f5e7ff', // light yellow
                padding: moderateScale(15),
                borderRadius: moderateScale(10),
                marginTop: moderateScale(20),
                borderWidth: 1,
                borderColor: color ? color : '#065f46', // darker yellow border
                elevation: 2
            }}
        >
            <Text
                style={{
                    fontSize: scale(14),
                    color: '#795548', // brown text for contrast
                    lineHeight: 25,
                    textAlign: 'justify',
                    marginTop: moderateScale(10),
                    fontWeight: 'bold'
                }}
            >
                {text}
            </Text>

            <Text
                style={{
                    fontSize: scale(14),
                    color: '#795548', // brown text for contrast
                    lineHeight: 25,
                    textAlign: 'justify',
                    marginTop: moderateScale(10),
                }}
            >
                <Text>{text1}</Text>
            </Text>
        </View>
    );
};