import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { moderateScale, ms } from 'react-native-size-matters';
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

            {/* Lucky Colors */}
            {/* <View style={styles.section}>
                <FlatList
                    data={luckyLogoColor}
                    keyExtractor={(item, index) => index.toString()}
                    renderItem={renderColorCard}
                    numColumns={2}
                    columnWrapperStyle={{ justifyContent: 'space-between' }}
                    contentContainerStyle={{ paddingBottom: ms(10) }}
                />
            </View> */}
        </Wrapper>
    );
}

export default LogoColorResults

const styles = {
    section: { marginBottom: ms(20) },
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