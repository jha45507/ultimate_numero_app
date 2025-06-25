import { Text, View } from 'react-native';
import React from 'react';
import { moderateScale, scale } from 'react-native-size-matters';
import { Colors } from './color';
import { H2 } from './TestTag';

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
                elevation:2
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