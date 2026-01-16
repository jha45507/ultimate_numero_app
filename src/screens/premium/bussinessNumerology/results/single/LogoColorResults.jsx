import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { moderateScale, ms } from 'react-native-size-matters';
import LinearGradient from 'react-native-linear-gradient';
import Wrapper from '../../../../Wrapper';
import { Colors } from '../../../../../common/color';
import { H2, Para, Spara } from '../../../../../common/TestTag';
import { Circle } from '../../../../../common/input';
import { fs } from '../../../../../common/fontSize';
import { Warning } from '../../../../../common/UsingChaldeanSystemDisclaimer';
import CommonBox from '../../../../../common/commonBox';
import GradientInfoBox from '../../../../../common/gradientInfoBox';
import CommonCard from '../../../../../common/commonCard';

const LogoColorResults = ({ route }) => {
    const {
        dateOfBirth = '',
        luckyLogoColor = [],
        psychicNumber = 0,
    } = route.params?.data || {};

    // const colorMap = {
    //     Red: '#EF4444',
    //     Blue: '#3B82F6',
    //     'Light Blue': '#93C5FD',
    //     Green: '#10B981',
    //     'Light Green': '#6EE7B7',
    //     Yellow: '#FACC15',
    //     Orange: '#F97316',
    //     Purple: '#8B5CF6',
    //     Pink: '#F472B6',
    //     Brown: '#92400E',
    //     White: '#F9FAFB',
    //     Black: '#111827',
    //     Gray: '#6B7280',
    //     Golden: '#D97706',
    //     Silver: '#D1D5DB',
    //     Turquoise: '#5EEAD4',
    //     'Light Brown': '#CA8A04',
    //     Khakhi: '#B45309',
    //     'All Shades of Red': '#B91C1C',
    // };
    const colorMap = {
        Red: { backgroundColor: '#ef4444' },           // red-500
        Blue: { backgroundColor: '#3b82f6' },          // blue-500
        'Light Blue': { backgroundColor: '#60a5fa' },  // blue-300
        Green: { backgroundColor: '#10b981' },         // green-500
        'Light Green': { backgroundColor: '#86efac' }, // green-300 (approx)
        Yellow: { backgroundColor: '#fde047' },        // yellow-400 (approx)
        Orange: { backgroundColor: '#f97316' },        // orange-500
        Purple: { backgroundColor: '#8b5cf6' },        // purple-500
        Pink: { backgroundColor: '#f472b6' },          // pink-400
        Brown: { backgroundColor: '#b45309' },         // amber-700 (approx brown)
        White: { backgroundColor: '#f3f4f6', borderColor: '#d1d5db' }, // gray-100 + border
        Black: { backgroundColor: '#111827' },         // gray-900
        Gray: { backgroundColor: '#6b7280' },          // gray-500
        Golden: { backgroundColor: '#d4af37' },        // gold-ish
        Silver: { backgroundColor: '#c0c0c0' },        // silver
        Turquoise: { backgroundColor: '#99f6e4' },     // teal-200 (approx)
        'Light Brown': { backgroundColor: '#f59e0b' }, // amber-400 (approx)
        Khakhi: { backgroundColor: '#b59f3b' },        // khaki-ish
        'All Shades of Red': { backgroundColor: '#dc2626' }, // red-600
        };

    // const renderColorCard = ({ item }) => (
    //     <View style={styles.colorCard}>
    //         <View style={styles.colorPreviewContainer}>
    //             <View
    //                 style={[
    //                     styles.colorCircle,
    //                     { backgroundColor: colorMap[item] || '#9CA3AF' },
    //                 ]}
    //             />
    //         </View>
    //         <Text style={styles.colorName}>{item}</Text>
    //         <View style={styles.colorDescBox}>
    //             <Text style={styles.colorDesc}>
    //                 Perfect for your brand identity and business success
    //             </Text>
    //         </View>
    //     </View>
    // );

    return (
        <Wrapper>
            {/* Header Section */}
            {/* <LinearGradient
                colors={[Colors.primary, Colors.secondary]}
                start={{ x: 1, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={styles.header}
            >
                <Text style={styles.headerText}>
                    Lucky brand colors based on your birth date:{' '}
                    <Text style={styles.highlight}>{dateOfBirth}</Text>
                </Text>
            </LinearGradient> */}
             <GradientInfoBox
              highlightText={dateOfBirth}
              text={`Lucky brand colors based on your date of birth:`}
            />

            {/* Owner's Psychic Number */}
            <CommonBox heading={"Your Numerological Profile"}>
                <CommonCard  containerStyle={{justifyContent:'center',alignItems:'center'}} backgroundColor={Colors.bgBlue50} >
                    <Circle num={psychicNumber} title="Psychic Number" />
                    <Para text={'Your lucky logo colors are derived from this core number'} style={{textAlign:'center', color:Colors.textBlue600,fontWeight:'500'}}/>
                </CommonCard>
            </CommonBox>

            {/* Lucky Logo Colors */}
            <CommonBox heading={"Your Lucky Logo Colors"} backgroundColor={Colors.bgGreen50} borderColor={Colors.borderGreen200} >
                 {luckyLogoColor.map((color, index) => {
                  const mapEntry = colorMap[color] || { backgroundColor: '#9ca3af' };
                   return (
                   <CommonCard key={index} containerStyle={{justifyContent:'center',alignItems:'center'}}>
                     <View style={[styles.colorCircle,{ backgroundColor: mapEntry.backgroundColor}]}/>
                        <H2 style={styles.title} text={color} />
                            <CommonCard backgroundColor={Colors.bgGray50} containerStyle={{paddingVertical:0}} >
                                <Para text={'Perfect for your brand identity and business success'} style={{textAlign:'center',fontSize:ms(12),fontWeight:'500',}}/>
                            </CommonCard>
                    </CommonCard>
                    );
                 })}
            
             <CommonCard text={'Benefits of using these colors:'} textStyle={{color:Colors.textGreen800}} backgroundColor= {Colors.bgGreen100} borderColor={Colors.borderGreen300}>
               <Para style={{color:Colors.textGreen700,}} text={`Use these in your daily business decisions such as name choices, colour schemes, important meetings, or branding elements to enhance success and harmony.`}/>
              </CommonCard>    
            </CommonBox>

            {/* Note Section */}
            <Warning text=" These color recommendations are based on numerological analysis of your birth date and psychic number." /> 

            {/* Numerological Profile */}
            {/* <View style={styles.section}>
                <H2 text="Your Numerological Profile" />
                <View style={styles.profileCard}>
                    <Circle num={psychicNumber} />
                    <Para
                        text="Your Psychic Number"
                        fw="600"
                        style={{ textAlign: 'center' }}
                    />
                    <Para text="Your lucky logo colors are derived from this core number." />
                </View>
            </View> */}

            {/* Lucky Colors */}
            {/* <View style={styles.section}>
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
            </View> */}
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
    title: {
        fontSize: moderateScale(20),
        fontWeight: 'bold',
        textAlign: 'center',
        color: Colors.textGreen800,
        marginTop: ms(10),
      },
      colorCircle:{
        width: moderateScale(64),
        height: moderateScale(64),
        borderRadius: moderateScale(32),                           
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 1,
        elevation: 4,                                  
      }
};