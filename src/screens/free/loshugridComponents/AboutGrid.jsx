import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import { useNavigation } from '@react-navigation/native';
import InsightLayout from '../InsightLayout'; // Assuming this is adapted for React Native

const AboutGrid = () => {
    const navigation = useNavigation();

    return (
        <InsightLayout title="About Lo Shu Grid">
            <ScrollView contentContainerStyle={{ padding: moderateScale(16) }}>
                {/* Visualization Section */}
                <View
                    style={{
                        padding: moderateScale(12),
                        borderRadius: moderateScale(10),
                        borderWidth: 1,
                        borderColor: '#BFDBFE',
                        marginBottom: verticalScale(16),
                    }}
                >
                    <Text
                        style={{
                            fontSize: moderateScale(18),
                            fontWeight: 'bold',
                            marginBottom: verticalScale(10),
                        }}
                    >
                        Lo Shu Grid Visualization
                    </Text>

                    <View
                        style={{
                            flexDirection: 'row',
                            flexWrap: 'wrap',
                            justifyContent: 'space-around',
                            marginVertical: verticalScale(16),
                        }}
                    >
                        <Image
                            source={require('../../assets/loshugrid/loshugrid1.png')}
                            style={{
                                width: scale(100),
                                height: scale(100),
                                resizeMode: 'contain',
                                margin: moderateScale(8),
                            }}
                        />
                        <Image
                            source={require('../../assets/loshugrid/loshugrid3.png')}
                            style={{
                                width: scale(100),
                                height: scale(100),
                                resizeMode: 'contain',
                                margin: moderateScale(8),
                            }}
                        />
                        <Image
                            source={require('../../assets/loshugrid/loshugird2.png')}
                            style={{
                                width: scale(100),
                                height: scale(100),
                                resizeMode: 'contain',
                                margin: moderateScale(8),
                            }}
                        />
                    </View>

                    <Text
                        style={{
                            color: '#4B5563',
                            fontStyle: 'italic',
                            textAlign: 'center',
                        }}
                    >
                        These visualizations show different ways to understand the Lo Shu Grid.
                        Your personalized grid appears below.
                    </Text>
                </View>

                {/* About Section */}
                <View
                    style={{
                        padding: moderateScale(16),
                        borderRadius: moderateScale(12),
                        borderWidth: 1,
                        borderColor: '#BFDBFE',
                        backgroundColor: '#EEF2FF',
                        marginBottom: verticalScale(16),
                    }}
                >
                    <Text
                        style={{
                            fontSize: moderateScale(18),
                            fontWeight: 'bold',
                            marginBottom: verticalScale(10),
                        }}
                    >
                        What is the Lo Shu Grid?
                    </Text>

                    <Text
                        style={{
                            fontSize: moderateScale(14),
                            color: '#374151',
                            textAlign: 'justify',
                            marginBottom: verticalScale(8),
                        }}
                    >
                        The Lo Shu Grid is a unique map of your strengths and challenges, based on your Date of Birth. Each number from 1 to 9 represents a specific trait or aspect of your life.
                    </Text>

                    <Text
                        style={{
                            fontSize: moderateScale(14),
                            color: '#374151',
                            textAlign: 'justify',
                            marginBottom: verticalScale(12),
                        }}
                    >
                        In numerology, your personal Lo Shu Grid is created using the digits from your date of birth. Each number placement reveals specific aspects of your personality, strengths, challenges, and life path.
                        The grid helps identify which energies are strong in your life and which areas may need attention or development.
                    </Text>

                    <View
                        style={{
                            backgroundColor: 'white',
                            borderRadius: moderateScale(10),
                            padding: moderateScale(12),
                            borderWidth: 1,
                            borderColor: '#93C5FD',
                        }}
                    >
                        <Text
                            style={{
                                fontWeight: 'bold',
                                color: '#1E40AF',
                                marginBottom: verticalScale(8),
                            }}
                        >
                            Key Features of the Lo Shu Grid:
                        </Text>

                        {[
                            ['Present Numbers', 'Numbers that appear in your grid indicate your natural strengths and talents'],
                            ['Missing Numbers', 'Numbers absent from your grid represent areas for growth and learning'],
                            ['Repeated Numbers', 'Numbers that appear multiple times show amplified energies in your life'],
                            ['Horizontal Planes', 'Represent different life aspects and personality dimensions'],
                            ['Vertical Planes', 'Show how you express yourself to the world'],
                            ['Diagonal Planes', 'Indicate balance and integration in your life'],
                        ].map(([title, desc], index) => (
                            <Text
                                key={index}
                                style={{
                                    fontSize: moderateScale(13),
                                    color: '#1F2937',
                                    marginBottom: verticalScale(6),
                                }}
                            >
                                <Text style={{ fontWeight: 'bold' }}>{title}:</Text> {desc}
                            </Text>
                        ))}
                    </View>
                </View>

                {/* Navigation Button */}
                <View style={{ alignItems: 'center', marginTop: verticalScale(12), marginBottom: verticalScale(40) }}>
                    <TouchableOpacity
                        onPress={() => navigation.navigate('LoShuGridPage')}
                        style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            paddingHorizontal: scale(24),
                            paddingVertical: verticalScale(12),
                            backgroundColor: '#2563EB',
                            borderRadius: moderateScale(10),
                            elevation: 3,
                        }}
                    >
                        <Text style={{ color: 'white', fontSize: moderateScale(14), fontWeight: '600' }}>
                            View Your Personal Lo Shu Grid
                        </Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </InsightLayout>
    );
};

export default AboutGrid;