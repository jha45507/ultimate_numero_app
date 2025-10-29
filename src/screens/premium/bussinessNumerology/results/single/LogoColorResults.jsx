import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { ms } from 'react-native-size-matters';
import LinearGradient from 'react-native-linear-gradient';
import Wrapper from '../../../../Wrapper';
import { Colors } from '../../../../../common/color';
import { H2, Para, Spara } from '../../../../../common/TestTag';
import { Circle } from '../../../../../common/input';
import { fs } from '../../../../../common/fontSize';
import { Warning } from '../../../../../common/UsingChaldeanSystemDisclaimer';

const LogoColorResults = ({ route }) => {
    const {
        dateOfBirth = '',
        luckyLogoColor = [],
        psychicNumber = 0,
    } = route.params?.data || {};

    const colorMap = {
        Red: '#EF4444',
        Blue: '#3B82F6',
        'Light Blue': '#93C5FD',
        Green: '#10B981',
        'Light Green': '#6EE7B7',
        Yellow: '#FACC15',
        Orange: '#F97316',
        Purple: '#8B5CF6',
        Pink: '#F472B6',
        Brown: '#92400E',
        White: '#F9FAFB',
        Black: '#111827',
        Gray: '#6B7280',
        Golden: '#D97706',
        Silver: '#D1D5DB',
        Turquoise: '#5EEAD4',
        'Light Brown': '#CA8A04',
        Khakhi: '#B45309',
        'All Shades of Red': '#B91C1C',
    };

    const renderColorCard = ({ item }) => (
        <View style={styles.colorCard}>
            <View style={styles.colorPreviewContainer}>
                <View
                    style={[
                        styles.colorCircle,
                        { backgroundColor: colorMap[item] || '#9CA3AF' },
                    ]}
                />
            </View>
            <Text style={styles.colorName}>{item}</Text>
            <View style={styles.colorDescBox}>
                <Text style={styles.colorDesc}>
                    Perfect for your brand identity and business success
                </Text>
            </View>
        </View>
    );

    return (
        <Wrapper>
            {/* Header Section */}
            <LinearGradient
                colors={[Colors.primary, Colors.secondary]}
                start={{ x: 1, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={styles.header}
            >
                <Text style={styles.headerText}>
                    Lucky brand colors based on your birth date:{' '}
                    <Text style={styles.highlight}>{dateOfBirth}</Text>
                </Text>
            </LinearGradient>

            {/* Numerological Profile */}
            <View style={styles.section}>
                <H2 text="Your Numerological Profile" />
                <View style={styles.profileCard}>
                    <Circle num={psychicNumber} />
                    <Spara
                        text="Your Psychic Number"
                        fw="600"
                        style={{ textAlign: 'center' }}
                    />
                    <Para text="Your lucky logo colors are derived from this core number." />
                </View>
            </View>

            {/* Lucky Colors */}
            <View style={styles.section}>
                <H2 text="Your Lucky Logo Colors" />
                <Para
                    text="These colors will bring positive energy and success to your brand."
                />

                <FlatList
                    data={luckyLogoColor}
                    keyExtractor={(item, index) => index.toString()}
                    renderItem={renderColorCard}
                    numColumns={2}
                    columnWrapperStyle={{ justifyContent: 'space-between' }}
                    contentContainerStyle={{ paddingBottom: ms(10) }}
                />

                <View style={styles.benefitBox}>
                    <Text style={styles.benefitTitle}>Benefits of using these colors:</Text>
                    <Text style={styles.benefitText}>
                        Use these colors in your daily business decisions such as brand design,
                        marketing, or client meetings to enhance success and harmony.
                    </Text>
                </View>
            </View>

            {/* Disclaimer Section */}
            <Warning text="These color recommendations are based on numerological analysis of your birth date and psychic number." />
        </Wrapper>
    );
}

export default LogoColorResults

const styles = {
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: ms(20),
    },
    infoText: {
        fontSize: fs.m,
        textAlign: 'center',
        color: '#374151',
        marginBottom: ms(15),
    },
    button: {
        backgroundColor: Colors.primary,
        paddingVertical: ms(10),
        paddingHorizontal: ms(20),
        borderRadius: ms(8),
    },
    buttonText: {
        color: 'white',
        fontWeight: '600',
        fontSize: fs.m,
    },
    header: {
        borderRadius: ms(8),
        padding: ms(15),
        marginBottom: ms(20),
    },
    headerText: {
        color: 'white',
        fontSize: fs.m,
        textAlign: 'justify',
        lineHeight: ms(22),
        fontWeight: '500',
    },
    highlight: { color: '#33ff00ff', fontWeight: '700' },
    section: { marginBottom: ms(20) },
    profileCard: {
        backgroundColor: '#EFF6FF',
        borderRadius: ms(10),
        padding: ms(15),
        alignItems: 'center',
        marginTop: ms(10),
    },
    colorCard: {
        width: '48%',
        backgroundColor: 'white',
        borderRadius: ms(10),
        padding: ms(10),
        borderWidth: 1,
        borderColor: '#E5E7EB',
        marginBottom: ms(10),
        elevation: 3,
    },
    colorPreviewContainer: { alignItems: 'center', marginBottom: ms(8) },
    colorCircle: {
        width: ms(60),
        height: ms(60),
        borderRadius: ms(30),
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    colorName: {
        fontSize: fs.sl,
        fontWeight: '700',
        color: '#111827',
        textAlign: 'center',
        marginBottom: ms(8),
    },
    colorDescBox: {
        backgroundColor: '#F3F4F6',
        padding: ms(8),
        borderRadius: ms(8),
    },
    colorDesc: {
        fontSize: fs.m,
        color: '#374151',
        textAlign: 'center',
    },
    benefitBox: {
        backgroundColor: '#DCFCE7',
        padding: ms(10),
        borderRadius: ms(8),
        marginTop: ms(10),
    },
    benefitTitle: {
        fontSize: fs.sl,
        color: '#065F46',
        fontWeight: '700',
        marginBottom: ms(6),
    },
    benefitText: {
        fontSize: fs.m,
        color: '#065F46',
        lineHeight: ms(20),
        textAlign: 'justify',
    },
    noteBox: {
        backgroundColor: '#FEF3C7',
        borderRadius: ms(8),
        padding: ms(12),
        marginBottom: ms(25),
    },
    noteText: {
        color: '#92400E',
        fontSize: fs.m,
        lineHeight: ms(20),
    },
};