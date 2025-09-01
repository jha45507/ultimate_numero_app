import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { moderateScale, scale, verticalScale } from 'react-native-size-matters';
import Wrapper from '../../Wrapper';
import { H2, Para } from '../../../common/TestTag';
import { loshu2, loshu3, losu } from '../../../common/images';
import { Colors } from '../../../common/color';

const AboutGrid = () => {
    const items = [
        ['Present Numbers', 'Numbers that appear in your grid indicate your natural strengths and talents'],
        ['Missing Numbers', 'Numbers absent from your grid represent areas for growth and learning'],
        ['Repeated Numbers', 'Numbers that appear multiple times show amplified energies in your life'],
        ['Horizontal Planes', 'Represent different life aspects and personality dimensions'],
        ['Vertical Planes', 'Show how you express yourself to the world'],
        ['Diagonal Planes', 'Indicate balance and integration in your life'],
    ];

    return (
        <Wrapper>
            {/* Grid Visualization Section */}
            <View style={styles.card}>
                <H2 text="Lo Shu Grid Visualization" style={styles.centerText} />

                {[loshu2, loshu3, losu].map((img, i) => (
                    <Image
                        key={i}
                        source={img}
                        resizeMode="contain"
                        style={[styles.image, i > 0 && styles.imageSpacing]}
                    />
                ))}

                <Text style={styles.caption}>
                    These visualizations show different ways to understand the Lo Shu Grid. Your personalized grid appears below.
                </Text>
            </View>

            {/* About Section */}
            <View style={styles.card}>
                <H2 text="What is the Lo Shu Grid?" style={styles.centerText} />

                <Para text="The Lo Shu Grid is a unique map of your strengths and challenges, based on your Date of Birth. Each number from 1 to 9 represents a specific trait or aspect of your life." />

                <Para text="In numerology, your personal Lo Shu Grid is created using the digits from your date of birth. Each number placement reveals specific aspects of your personality, strengths, challenges, and life path. The grid helps identify which energies are strong in your life and which areas may need attention or development." />

                <H2 text="Key Features of the Lo Shu Grid:" style={styles.centerText} />

                <View style={styles.bulletContainer}>
                    {items.map(([title, desc], index) => (
                        <View key={index} style={styles.bulletItem}>
                            <Text style={styles.bullet}>{'\u2022'}</Text>
                            <Text style={styles.bulletText}>
                                <Text style={styles.bold}>{title}:</Text> {desc}
                            </Text>
                        </View>
                    ))}
                </View>
            </View>
        </Wrapper>
    );
};

export default AboutGrid;

const styles = StyleSheet.create({
    card: {
        elevation: 2,
        backgroundColor: 'white',
        padding: moderateScale(15),
        borderRadius: moderateScale(10),
        marginTop: moderateScale(20),
    },
    centerText: {
        textAlign: 'center',
    },
    image: {
        width: '100%',
        height: moderateScale(250),
        marginTop: moderateScale(25),
    },
    imageSpacing: {
        marginTop: moderateScale(50),
    },
    caption: {
        fontSize: scale(12),
        fontStyle: 'italic',
        fontWeight: '400',
        textAlign: 'justify',
        marginTop: moderateScale(20),
    },
    bulletContainer: {
        backgroundColor: 'white',
        borderRadius: moderateScale(10),
        padding: moderateScale(12),
        borderWidth: 1,
        borderColor: '#93C5FD',
        marginTop: moderateScale(10),
    },
    bulletItem: {
        flexDirection: 'row',
        marginBottom: verticalScale(10),
    },
    bullet: {
        fontSize: scale(14),
        color: Colors.text,
        marginRight: moderateScale(6),
        fontWeight: 400,
        lineHeight: 25,
        textAlign: 'justify',
    },
    bulletText: {
        fontSize: scale(14),
        color: Colors.text,
        flex: 1,
        fontWeight: 400,
        lineHeight: 25,
        textAlign: 'justify',
    },
    bold: {
        fontWeight: 'bold',
    },
});