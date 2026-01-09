import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { moderateScale, ms, scale } from 'react-native-size-matters';

import Wrapper from '../../../../Wrapper';
import { H2, Para } from '../../../../../common/TestTag';
import { Circle } from '../../../../../common/input';
import { Colors } from '../../../../../common/color';
import { Information, Warning } from '../../../../../common/UsingChaldeanSystemDisclaimer';
import LinearGradient from 'react-native-linear-gradient';
import { fs } from '../../../../../common/fontSize';
import GradientInfoBox from '../../../../../common/gradientInfoBox';
import CommonBox from '../../../../../common/commonBox';
import CommonCard from '../../../../../common/commonCard';
import StatusBox from '../../../../../common/statusBox';

const AddressResults = ({ route }) => {
    const {
        houseNumber = '',
        houseNumbersDigits = [],
        totalSum = 0,
        singleDigitSum = 0,
        destinyNumber = 0,
        isFriendlyWithDestiny = false,
        ownerName = 'Business Owner',
    } = route.params.data || {};

    const businessAddress = houseNumber;
    const addressDigits = houseNumbersDigits;
    const isCompatible = isFriendlyWithDestiny;

    return (
        <Wrapper>
            {/* Header Section */}
            {/* <View style={styles.headerCard}>
                <LinearGradient
                    colors={[Colors.primary, Colors.secondary]}
                    start={{ x: 1, y: 0 }}
                    end={{ x: 0, y: 1 }}
                    style={styles.gradient}
                >
                    <Text style={styles.headerText}>
                        Here's the numerological analysis of your business address:{" "}
                        <Text style={styles.highlight}>{houseNumber}</Text>
                    </Text>
                </LinearGradient>
            </View> */}
             <GradientInfoBox
              highlightText={businessAddress}
              text={`Here's the numerological analysis of your business address:`}
            /> 
            {/* Number Calculation */}
            <CommonBox heading={"Number Calculation"}>
                    <CommonCard containerStyle={{justifyContent:'center',alignItems:'center'}} backgroundColor={Colors.bgGray50} >
                        <H2 text={`Extracted numbers from "${businessAddress}":`} style={styles.h2Calc}/> 
                                  <View style={styles.row}>
                                    {addressDigits.map((d, index) => (
                                      <Text key={index} style={styles.number}>
                                        {d}
                                        {index !== addressDigits.length - 1 && (
                                          <Text style={styles.plus}>
                                            {'  '}+{'  '}
                                          </Text>
                                        )}
                                      </Text>
                                    ))}
                        
                                    <Text style={styles.plus}> = </Text>
                                    <Text style={styles.number}>{totalSum}</Text>
                                  </View>
                                  <H2
                                    text={`Reduced to single digit  =  ${singleDigitSum}`}
                                    style={styles.h2Calc}
                                  />

                    </CommonCard>
                   
                   <Circle num={singleDigitSum} title="Address Number Value" />
            </CommonBox>

            {/* Owner's Numbers */}
            <CommonBox heading={"Owner's Numerological Profile"}>
                <CommonCard text={ownerName} containerStyle={{justifyContent:'center',alignItems:'center'}} backgroundColor={Colors.bgBlue50} >
                    <Circle num={destinyNumber} title="Destiny Number" />
                </CommonCard>
            </CommonBox>

            {/* Overall Compatibility Results */}
            <CommonBox heading={"Business Address Compatibility"} backgroundColor={isCompatible ? Colors.bgGreen50 : Colors.bgRed50} borderColor={isCompatible ? Colors.borderGreen200 : Colors.borderRed200} > 
                <StatusBox
                    text={isCompatible ? 'Perfectly Compatible' : 'Not Compatible'}
                    textColor={isCompatible ? Colors.textGreen700 : Colors.textRed700}
                    containerBorderColor={isCompatible ? Colors.borderGreen300 : Colors.borderRed300}
                    containerColor={isCompatible ? Colors.bgGreen100 : Colors.bgRed100}
                    iconName={isCompatible ? 'check' : 'close'}
                    iconColor={isCompatible ? Colors.textGreen700 : Colors.textRed700}
                    showIcon={true}
                    containerStyle={{ padding:ms(10), }}
                  />
                <Para style={{textAlign:'center',color:isCompatible? Colors.textGreen700 : Colors.textRed700}} text={isCompatible ? "The address supports growth, prosperity, and opportunity. It allows smooth business operations and attracts the right clients." : "The energy of this address may block progress or cause delays. If possible, consider improving the vibration by adding a letter, flat/unit number, or choosing a location that matches your lucky numbers."} />
            </CommonBox>

            {/* Individual Compatibility Analysis */}
            <CommonBox heading={"Detailed Compatibility Analysis"}> 
                <CommonCard text={"Destiny Number Compatibility"} textStyle={{textAlign:'center'}} backgroundColor={isFriendlyWithDestiny ? Colors.bgGreen50 : Colors.bgRed50} >
                  <StatusBox
                    text={isFriendlyWithDestiny ? 'Compatible' : 'Not Compatible'}
                    textColor={isFriendlyWithDestiny ? Colors.textGreen700 : Colors.textRed700}
                    containerBorderColor={isFriendlyWithDestiny ? Colors.borderGreen300 : Colors.borderRed300}
                    containerColor={isFriendlyWithDestiny ? Colors.bgGreen100 : Colors.bgRed100}
                    showIcon={false}
                    containerStyle={{ padding:ms(5), }}
                  />
                <Para style={{textAlign:'center',color:isFriendlyWithDestiny? Colors.textGreen700 : Colors.textRed700}} text={isCompatible ? "Address supports your long-term business goals and success" : "Address may not align with your long-term business vision"} />               
                </CommonCard>
               
            </CommonBox>


            {/* Address Number Calculation */}
            {/* <View style={styles.card}>
                <H2 text="Address Number Calculation" />
                <View style={styles.calcBox}>
                    <Para text={`Extracted numbers from "${houseNumber}" :`} />
                    <View style={styles.rowWrap}>
                        {houseNumbersDigits.map((digit, index) => (
                            <React.Fragment key={index}>
                                <Text style={styles.calcDigit}>{digit}</Text>
                                {index < houseNumbersDigits.length - 1 && (
                                    <Text style={styles.calcSign}>+</Text>
                                )}
                            </React.Fragment>
                        ))}
                        <Text style={styles.calcSign}>=</Text>
                        <Text style={styles.calcDigit}>{totalSum}</Text>
                    </View>
                    <Para text={`Reduced to single digit = ${singleDigitSum}`} style={{ textAlign: 'center' }} />
                    <View style={styles.center}>
                        <Circle num={singleDigitSum} />
                        <Para text="Address Number Value" />
                    </View>
                </View>
            </View> */}

            {/* Owner Numerological Profile */}
            {/* <View style={styles.card}>
                <H2 text="Owner's Numerological Profile" />
                <View style={[styles.ownerCard, { marginTop: ms(10) }]}>
                    <Text style={styles.ownerName}>{ownerName}</Text>
                    <View style={styles.center}>
                        <Circle num={destinyNumber} />
                        <Para style={{ textAlign: 'center' }} text="Destiny Number" />
                    </View>
                </View>
            </View>

          
            <View
                style={[
                    styles.card,
                    isCompatible ? styles.goodBg : styles.badBg,
                ]}
            >
                <H2 text="Business Address Compatibility" />
                <View
                    style={[
                        styles.compatTag,
                        isCompatible ? styles.goodTag : styles.badTag,
                    ]}
                >
                    <Text style={isCompatible ? styles.goodText : styles.badText}>
                        {isCompatible ? 'Perfectly Compatible' : 'Not Compatible'}
                    </Text>
                </View>

                <Para
                    text={
                        isCompatible
                            ? 'The address supports growth, prosperity, and opportunity. It allows smooth business operations and attracts the right clients.'
                            : 'The energy of this address may block progress or cause delays. Consider improving the vibration by adding a letter, flat/unit number, or selecting a location that aligns better with your numbers.'
                    }
                    style={[
                        styles.centerText,
                        isCompatible ? styles.goodText : styles.badText,
                    ]}
                />
            </View>

           
            <View style={styles.card}>
                <H2 text="Detailed Compatibility Analysis" />
                <View
                    style={[
                        styles.detailBox,
                        isFriendlyWithDestiny ? styles.goodBg : styles.badBg, { marginTop: ms(10) }
                    ]}
                >
                    <Text style={styles.detailTitle}>Destiny Number Compatibility</Text>
                    <View
                        style={[
                            styles.detailTag,
                            isFriendlyWithDestiny ? styles.goodTag : styles.badTag,
                        ]}
                    >
                        <Text
                            style={isFriendlyWithDestiny ? styles.goodText : styles.badText}
                        >
                            {isFriendlyWithDestiny ? 'Compatible' : 'Not Compatible'}
                        </Text>
                    </View>
                    <Para
                        text={
                            isFriendlyWithDestiny
                                ? 'Address supports your long-term business goals and success.'
                                : 'Address may not align with your long-term business vision.'
                        }
                        style={[
                            styles.centerText,
                            isFriendlyWithDestiny ? styles.goodText : styles.badText,
                        ]}
                    />
                </View>
            </View> */}

            {/* Note Section */}
            <Warning text=" This analysis considers your numerological compatibility with the business address for optimal success." />
        </Wrapper>
    );
}

export default AddressResults


const styles = StyleSheet.create({
    headerText: {
        color: 'white',
        fontSize: fs.m,
        textAlign: 'justify',
        lineHeight: ms(22),
        fontWeight: '500',
    },
    gradient: { borderRadius: ms(5), paddingVertical: ms(15), paddingHorizontal: ms(15) },
    headerCard: {
        backgroundColor: 'white',
        borderRadius: ms(5),
        elevation: 5,
        marginBottom: ms(15),
    },
    centerContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        padding: ms(20),
    },
    button: {
        backgroundColor: Colors.primary,
        paddingVertical: ms(10),
        paddingHorizontal: ms(20),
        borderRadius: ms(8),
        marginTop: ms(10),
    },
    buttonText: { color: '#fff', fontWeight: '600' },

    headerBox: { alignItems: 'center', marginBottom: ms(15) },
    highlight: {
        fontSize: fs.m,
        color: 'rgba(9, 255, 0, 1)', fontWeight: '600'
    },

    card: {
        backgroundColor: '#fff',
        borderRadius: ms(10),
        padding: ms(15),
        marginBottom: ms(15),
        elevation: 3,
    },
    calcBox: { marginTop: ms(10) },
    subText: { textAlign: 'center', color: '#555', marginBottom: ms(10) },
    rowWrap: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
    calcDigit: { fontSize: ms(18), fontWeight: '600', color: Colors.primary },
    calcSign: { fontSize: ms(18), color: '#555', marginHorizontal: ms(4) },

    ownerCard: {
        backgroundColor: '#EFF6FF',
        borderRadius: ms(8),
        padding: ms(10),
        alignItems: 'center',
    },
    ownerName: { color: '#1E3A8A', fontWeight: '600', fontSize: ms(16), marginBottom: ms(8) },

    center: { alignItems: 'center' },
    circleLabel: { marginTop: ms(6), fontSize: ms(12), color: '#333' },

    compatTag: {
        alignSelf: 'center',
        borderRadius: ms(25),
        paddingHorizontal: ms(16),
        paddingVertical: ms(8),
        marginTop: ms(10),
    },
    goodBg: { backgroundColor: '#ECFDF5' },
    badBg: { backgroundColor: '#FEF2F2' },
    goodTag: { backgroundColor: '#D1FAE5' },
    badTag: { backgroundColor: '#FECACA' },
    goodText: { color: '#166534' },
    badText: { color: '#991B1B' },
    centerText: { textAlign: 'center', marginTop: ms(8) },

    detailBox: { borderRadius: ms(8), padding: ms(12), marginTop: ms(10) },
    detailTitle: { fontWeight: '600', fontSize: ms(14), textAlign: 'center' },
    detailTag: {
        alignSelf: 'center',
        borderRadius: ms(20),
        paddingHorizontal: ms(10),
        paddingVertical: ms(5),
        marginVertical: ms(8),
    },


    calcBox: {
        elevation: 2,
        backgroundColor: 'white',
        padding: moderateScale(15),
        borderRadius: moderateScale(10),
        marginTop: moderateScale(20),
      },
      centerText: { textAlign: 'center' },
    
      row: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        marginTop: moderateScale(20),
        rowGap: ms(10),
        // backgroundColor: '#f4f4f4ff',
        // padding: ms(30),
        //borderRadius: ms(10),
      },
      column: {
        flexDirection: 'column',
        justifyContent: 'center',
        marginTop: moderateScale(20),
        backgroundColor: '#f4f4f4ff',
        padding: ms(15),
        borderRadius: ms(10),
      },
      number: {
        fontSize: scale(24),
        fontWeight: '700',
        color: Colors.black,
      },
      plus: {
        fontSize: scale(22),
        fontWeight: '400',
        color: 'grey',
      },
      h2Calc: {
        textAlign: 'center',
        color: Colors.text,
        marginTop: moderateScale(10),
        fontWeight: '500',
        fontSize:ms(16),
      },
      circleRow: {
                flexDirection: 'row',
                justifyContent: 'space-evenly',
                alignItems: 'center',
                marginTop: moderateScale(10),
            },
             textContainer: {
            flex: 0,
            paddingHorizontal: moderateScale(6),
        
          },
          title: {
           color: Colors.black,
           fontSize: fs.sm,
           fontWeight: '700',
          },
          subtitle: {
            marginTop: moderateScale(2),
            color: Colors.text,
            fontSize: fs.s,
            fontWeight: '400',
          },
          leftIcon: {
            width: moderateScale(46),
            height: moderateScale(46),
            borderRadius: moderateScale(23),
            alignItems: 'center',
            justifyContent: 'center',
          },
          leftText: {
            //color: Colors.white,
            fontSize: moderateScale(18),
            fontWeight: '800',
          },
});