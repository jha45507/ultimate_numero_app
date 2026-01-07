import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { scale, verticalScale, moderateScale, ms } from 'react-native-size-matters';
import LinearGradient from 'react-native-linear-gradient';
import Wrapper from '../../../Wrapper';
import { Circle, Scircle } from '../../../../common/input';
import { fs } from '../../../../common/fontSize';
import { Colors } from '../../../../common/color';
import { H2, Para, ParaHighlight } from '../../../../common/TestTag';
import { Warning } from '../../../../common/UsingChaldeanSystemDisclaimer';
import GradientInfoBox from '../../../../common/gradientInfoBox';
import CommonBox from '../../../../common/commonBox';
import CommonCard from '../../../../common/commonCard';
import StatusBox from '../../../../common/statusBox';
import Icon from '../../../../common/icons';

const Result = ({ route }) => {
    const {
        houseNumber = '',
        houseNumbersDigits = [],
        totalSum = 0,
        singleDigitSum = 0,
        husbandPsychicNumber = 0,
        husbandDestinyNumber = 0,
        wifePsychicNumber = 0,
        wifeDestinyNumber = 0,
        isFriendlyWithPsychic = false,
        isFriendlyWithDestiny = false,
        isFriendlyWithBoth = false,
        // housingStatus = ''
    } = route.params?.data || {};

    const {housingStatus} = route.params || {};
    console.log('Housing Status:', housingStatus);

    const compatibilityStyles = useMemo(
        () => ({
            bg: isFriendlyWithBoth ? '#ecfdf5' : '#fff1f2',
            text: isFriendlyWithBoth ? 'Perfect for Married Life' : 'Requires Attention',
            color: isFriendlyWithBoth ? '#065f46' : '#991b1b',
            border: isFriendlyWithBoth ? '#bbf7d0' : '#fecaca',
            emoji: isFriendlyWithBoth ? '✓' : '✕',
        }),
        [isFriendlyWithBoth]
    );

    return (
        <Wrapper>
            {/* Header */}
            {/* <LinearGradient
                colors={[Colors.primary, Colors.secondary]}
                start={{ x: 1, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={styles.gradient}
            >
                <Text style={styles.headerText}>
                    Here's the numerological analysis for house number{' '}
                    <Text style={styles.highlight}>{houseNumber}</Text> for your married life
                </Text>
            </LinearGradient> */}

            <GradientInfoBox
              highlightText={houseNumber}
              text={`Here's the numerological analysis for house number`}
              text2={"for your married life"}
            />           

            {/* Current Name Compatibility Analysis */}
            <CommonBox heading={"Number Calculation"}>
                    <CommonCard containerStyle={{justifyContent:'center',alignItems:'center'}} backgroundColor={Colors.bgGray50} >
                        <H2 text={`Extracted numbers from ${houseNumber}:`} style={styles.h2Calc}/> 
                                  <View style={styles.row}>
                                    {houseNumbersDigits.map((d, index) => (
                                      <Text key={index} style={styles.number}>
                                        {d}
                                        {index !== houseNumbersDigits.length - 1 && (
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
                   
                   <Circle num={singleDigitSum} title="House Number Value" />
                   {/* <StatusBox
                        text={isCompatible ? 'Current Name is Compatible' : 'Current Name is Not Compatible'}
                        textColor={isCompatible ? Colors.textGreen700 : Colors.textRed700}
                        containerBorderColor={
                        isCompatible ? Colors.borderGreen300 : Colors.borderRed300
                        }
                        containerColor={isCompatible ? Colors.bgGreen100 : Colors.bgRed100}
                        showIcon={false}
                        containerStyle={{marginHorizontal: ms(0),padding: ms(10),}}
                    /> */}
            </CommonBox>

           {/* Partners' Numbers */}
           <CommonBox heading={"Partners' Numerological Profile"}>
                {/* Boy's Profile */}
                <CommonCard text={"Husband"} textStyle={{textAlign:"center"}} backgroundColor={Colors.bgBlue50} >
                    {/* CIRCLE BOXES */}
                    <View style={styles.circleRow}>
                        <Circle num={husbandPsychicNumber} title="Psychic Number" />
                        <Circle num={husbandDestinyNumber} title="Destiny Number" />
                    </View>
                </CommonCard>

                {/* Girl's Profile */}
                <CommonCard text={"Wife"} textStyle={{textAlign:"center",color:Colors.textRed700}} backgroundColor={Colors.bgRed50} >
                    {/* CIRCLE BOXES */}
                    <View style={styles.circleRow}>
                        <Circle num={wifePsychicNumber} title="Psychic Number" />
                        <Circle num={wifeDestinyNumber} title="Destiny Number" />
                    </View>
                </CommonCard>
            </CommonBox>

            <CommonBox heading={`House Compatibility Analysis - ${housingStatus} Property`} backgroundColor={(housingStatus === 'Rented' ? isFriendlyWithPsychic : isFriendlyWithDestiny) ? Colors.bgGreen50 : Colors.bgRed50} borderColor={(housingStatus === 'Rented' ? isFriendlyWithPsychic : isFriendlyWithDestiny) ? Colors.borderGreen200 : Colors.borderRed200}>
                   <StatusBox
                        text={(housingStatus === 'Rented' ? isFriendlyWithPsychic : isFriendlyWithDestiny) ? '✓ Compatible House Number' : '✗ Not Compatible'}
                        textColor={(housingStatus === 'Rented' ? isFriendlyWithPsychic : isFriendlyWithDestiny) ? Colors.textGreen700 : Colors.textRed700}
                        containerBorderColor={
                        (housingStatus === 'Rented' ? isFriendlyWithPsychic : isFriendlyWithDestiny) ? Colors.borderGreen300 : Colors.borderRed300
                        }
                        containerColor={(housingStatus === 'Rented' ? isFriendlyWithPsychic : isFriendlyWithDestiny) ? Colors.bgGreen100 : Colors.bgRed100}
                        showIcon={false}
                        containerStyle={{marginHorizontal:ms(0)}}
                    />

                    {housingStatus === 'Rented' ? (
                        // RENTED HOUSE LOGIC
                        isFriendlyWithPsychic ? (
                            <>
                                <CommonCard backgroundColor={Colors.bgGreen100}>
                                    <H2 text={`Perfect Emotional Match for Your Rented Home`} style={{color:Colors.textGreen700,textAlign:'center'}}/>   
                                    <ParaHighlight
                                        style={{color:Colors.textGreen700}} 
                                        textBefore={`The total of your rented house number comes to `}
                                        highlight1={singleDigitSum}
                                        textAfter={`, which does not align with your Psychic Numbers (${husbandPsychicNumber} and ${wifePsychicNumber}).\n\nThis home is a great emotional match for you both. It promotes:`}
                                    />
                                    <View >
                                        {
                                        ["Emotional comfort","Harmonious communication","A calm, loving atmosphere"].map((ele) => (
                                        <View style={{ flexDirection: 'row', alignItems: 'center' }} key={ele}>
                                            <Icon color={Colors.textGreen700} name="dot-single" size={ms(30)} type="Entypo" />
                                            <Text style={{ fontSize: fs.sm, fontWeight: 400, color: Colors.textGreen700 }}>{ele}</Text>
                                        </View>
                                        ))
                                        }
                                    </View>
                                    <Para text={`It's the kind of environment where love naturally grows and feels safe. This is a lucky rented space for your relationship journey.`} style={{color:Colors.textGreen700,fontWeight:'700'}}/>
                                
                                </CommonCard>
                            </>    
                        ) : (
                            <>
                                <CommonCard backgroundColor={Colors.bgRed100}>
                                    <H2 text={`Emotional Mismatch in Your Rented Home`} style={{color:Colors.textRed700,textAlign:'center'}}/>   
                                    <ParaHighlight
                                        style={{color:Colors.textRed700}} 
                                        textBefore={`The total of your rented house number comes to `}
                                        highlight1={singleDigitSum}
                                        textAfter={`, which beautifully aligns with your Psychic Numbers (${husbandPsychicNumber} and ${wifePsychicNumber}).\n\nThis energetic mismatch can create emotional friction, mood swings, and a general feeling of restlessness within the space. Over time, it may lead to misunderstandings or an unsettled home environment.`}
                                    />
                                    
                                    <Para text={`Such a home might not support the emotional balance and warmth needed for a peaceful relationship.`} style={{color:Colors.textRed700,fontWeight:'700'}}/>
                                
                                </CommonCard>
                                <CommonCard backgroundColor={Colors.bgBlue50} >
                                    <View style={{flexDirection:'row',alignItems:'center',gap:moderateScale(6),}}>
                                        <Icon name='info-with-circle' type='Entypo' size={moderateScale(18)} color={Colors.textBlue600} />  
                                        <H2 text="Recommendations:" style={{color:Colors.textBlue600}}/>
                                    </View>
                                    
                                    <Para text={`Look for a rented house with a number that resonates more naturally with your Psychic Numbers (${husbandPsychicNumber} and ${wifePsychicNumber}).`} style={{color:Colors.textBlue600}}/>
                                    <Para text={`This will create an emotionally nurturing space and promote peace, bonding, and joy in your married life.`} style={{color:Colors.textBlue600,fontWeight:'700'}}/>
                            
                            </CommonCard>
                            </>
                        )
                    ) : (
                        // OWNED HOUSE LOGIC
                        isFriendlyWithDestiny ? (
                             <>
                                <CommonCard backgroundColor={Colors.bgGreen100}>
                                    <H2 text={`Powerful Destiny Alignment for Your Owned Home`} style={{color:Colors.textGreen700,textAlign:'center'}}/>   
                                    <ParaHighlight
                                        style={{color:Colors.textGreen700}} 
                                        textBefore={`The total of your owned house number comes to `}
                                        highlight1={singleDigitSum}
                                        textAfter={`, which aligns with your Destiny Numbers (${husbandDestinyNumber} and ${wifeDestinyNumber}).\n\nThis is a very fortunate home for your married life—it supports:`}
                                    />
                                    <View >
                                        {
                                        ["Shared ambitions","Long-term stability","Growth in love and finances","A deeply aligned life journey"].map((ele) => (
                                        <View style={{ flexDirection: 'row', alignItems: 'center' }} key={ele}>
                                            <Icon color={Colors.textGreen700} name="dot-single" size={ms(30)} type="Entypo" />
                                            <Text style={{ fontSize: fs.sm, fontWeight: 400, color: Colors.textGreen700 }}>{ele}</Text>
                                        </View>
                                        ))
                                        }
                                    </View>
                                    <Para text={`This owned property will nurture your relationship and support your shared destiny beautifully.`} style={{color:Colors.textGreen700,fontWeight:'700'}}/>
                                
                                </CommonCard>
                            </>    
                        ) : (
                            <>
                            <CommonCard backgroundColor={Colors.bgRed100}>
                              <ParaHighlight
                                style={{color:Colors.textRed700}} 
                                textBefore={`The total of your owned house number is `}
                                highlight1={singleDigitSum}
                                textAfter={`, which does not align with your Destiny Numbers (${husbandDestinyNumber} and ${wifeDestinyNumber}).\n\nThis number may bring instability, unexpected challenges, or tension around shared goals. It could make it harder to stay aligned on long-term plans or feel grounded in your relationship vision.`}
                              />
                            </CommonCard>

                            <CommonCard backgroundColor={Colors.bgBlue50} >
                                <View style={{flexDirection:'row',alignItems:'center',gap:moderateScale(6),}}>
                                    <Icon name='info-with-circle' type='Entypo' size={moderateScale(18)} color={Colors.textBlue600} />  
                                    <H2 text="Recommendations:" style={{color:Colors.textBlue600}}/>
                                </View>
                                
                                <Para text={`Look for a house number that supports your Destiny path and resonates with your Destiny Numbers (${husbandDestinyNumber} and ${wifeDestinyNumber}).`} style={{color:Colors.textBlue600}}/>
                                <Para text={`Such a number enhances your long-term alignment, financial stability, and shared growth as a couple.`} style={{color:Colors.textBlue600,fontWeight:'700'}}/>
                            
                            </CommonCard>

                            </>
                        )
                      )}
            </CommonBox>

            {/* Note Section */}
            <Warning text={` This analysis considers both partners numerological compatibility with the house number for married life.\n\nWhile numerology provides valuable guidance for creating harmonious living spaces, also consider practical factors like location, budget, amenities, and personal preferences when choosing your marital home.`} />

            {/* Number Calculation */}
            {/* <H2 text="Number Calculation" style={styles.sectionHeader} />
            <View style={styles.card}>
                <Para text={`Extracted numbers from ${houseNumber}:`} style={{ textAlign: 'center' }} />
                <View style={styles.rowWrap}>
                    {houseNumbersDigits.map((digit, index) => (
                        <React.Fragment key={index}>
                            <Para text={digit} />
                            {index < houseNumbersDigits.length - 1 && <Para text=" + " />}
                        </React.Fragment>
                    ))}
                    <Para text={` = ${totalSum}, Reduced to single digit = ${singleDigitSum}`} />
                </View>

                <View style={styles.centerRow}>
                    <Para text="House Number Value" style={styles.centerText} />
                    <Scircle num={singleDigitSum} />
                </View>
            </View> */}

            {/* Partners' Numbers */}
            {/* <H2 text="Partners' Numerological Profile" style={styles.sectionHeader} />

            <View>
               
                <View style={[styles.partnerBox, styles.husbandBox]}>
                    <Text style={[styles.partnerTitle, styles.husbandText]}>Husband</Text>
                    <View style={styles.partnerNumbersRow}>
                        <View>
                            <Circle num={husbandPsychicNumber} />
                            <Para text="Psychic Number" />
                        </View>
                        <View>
                            <Circle num={husbandDestinyNumber} />
                            <Para text="Destiny Number" />
                        </View>
                    </View>
                </View>

              
                <View style={[styles.partnerBox, styles.wifeBox]}>
                    <Text style={[styles.partnerTitle, styles.wifeText]}>Wife</Text>
                    <View style={styles.partnerNumbersRow}>
                        <View>
                            <Circle num={wifePsychicNumber} />
                            <Para text="Psychic Number" />
                        </View>
                        <View>
                            <Circle num={wifeDestinyNumber} />
                            <Para text="Destiny Number" />
                        </View>
                    </View>
                </View>
            </View> */}

            {/* Overall Compatibility */}
            {/* <H2 text="Overall House Compatibility for Marriage" style={styles.sectionHeader} />
            <View style={[styles.compatibilityBox, { backgroundColor: compatibilityStyles.bg, borderColor: compatibilityStyles.border }]}>
                <View style={styles.centerRow}>
                    <View style={[styles.compatibilityPill, { backgroundColor: compatibilityStyles.bg, borderColor: compatibilityStyles.border }]}>
                        <Text style={[styles.compatibilityText, { color: compatibilityStyles.color }]}>
                            {compatibilityStyles.emoji} {compatibilityStyles.text}
                        </Text>
                    </View>
                </View>

                {isFriendlyWithBoth ? (
                    <View>
                        <Text style={[styles.smallPara, styles.successText]}>
                            Excellent! House number {houseNumber} (sum = {singleDigitSum}) is perfectly compatible with both partners’ numerological profiles for married life.
                        </Text>
                        <View style={[styles.benefitsBox, styles.successBg]}>
                            <Text style={[styles.benefitsHeading, styles.successText]}>Benefits for married life:</Text>
                            {[
                                'Promotes harmony and understanding between partners',
                                'Supports financial prosperity and stability',
                                'Enhances family growth and happiness',
                                'Creates positive energy flow for both partners',
                                'Excellent foundation for a successful marriage',
                            ].map((text, i) => (
                                <View key={i} style={styles.benefitItem}>
                                    <Text style={[styles.benefitBullet, styles.successText]}>✓</Text>
                                    <Text style={[styles.smallPara, styles.successText]}>{text}</Text>
                                </View>
                            ))}
                        </View>
                    </View>
                ) : (
                    <View>
                        <Text style={[styles.smallPara, styles.errorText]}>
                            House number {houseNumber} (sum = {singleDigitSum}) may not provide optimal harmony for your married life based on your combined numerological profiles.
                        </Text>
                        <View style={[styles.benefitsBox, styles.errorBg]}>
                            <Text style={[styles.benefitsHeading, styles.errorText]}>Potential challenges:</Text>
                            {[
                                'May require extra effort to maintain marital harmony',
                                'Could affect financial stability and growth',
                                'Might create energy imbalances between partners',
                                "May not fully support both partners' life goals",
                            ].map((text, i) => (
                                <View key={i} style={styles.benefitItem}>
                                    <Text style={[styles.benefitBullet, styles.errorText]}>⚠</Text>
                                    <Text style={[styles.smallPara, styles.errorText]}>{text}</Text>
                                </View>
                            ))}
                        </View>
                    </View>
                )}
            </View> */}

            {/* Individual Compatibility */}
            {/* <H2 text="Individual Compatibility Analysis" style={styles.sectionHeader} />
            <View>
                <View style={[styles.individualBox, isFriendlyWithPsychic ? styles.successBg : styles.errorBg]}>
                    <Text style={styles.individualHeading}>Psychic Number Compatibility</Text>
                    <View style={styles.centerRow}>
                        <View style={[styles.pill, isFriendlyWithPsychic ? styles.successBg : styles.errorBg]}>
                            <Text style={[styles.pillText, { color: isFriendlyWithPsychic ? '#065f46' : '#991b1b' }]}>
                                {isFriendlyWithPsychic ? 'Compatible' : 'Not Compatible'}
                            </Text>
                        </View>
                    </View>
                    <Text style={[styles.smallPara, { color: isFriendlyWithPsychic ? '#065f46' : '#7f1d1d' }]}>
                        {isFriendlyWithPsychic
                            ? 'House number supports your immediate needs and daily harmony.'
                            : 'House number may not align with your immediate emotional needs.'}
                    </Text>
                </View>

                <View style={[styles.individualBox, isFriendlyWithDestiny ? styles.successBg : styles.errorBg]}>
                    <Text style={styles.individualHeading}>Destiny Number Compatibility</Text>
                    <View style={styles.centerRow}>
                        <View style={[styles.pill, isFriendlyWithDestiny ? styles.successBg : styles.errorBg]}>
                            <Text style={[styles.pillText, { color: isFriendlyWithDestiny ? '#065f46' : '#991b1b' }]}>
                                {isFriendlyWithDestiny ? 'Compatible' : 'Not Compatible'}
                            </Text>
                        </View>
                    </View>
                    <Text style={[styles.smallPara, { color: isFriendlyWithDestiny ? '#065f46' : '#7f1d1d' }]}>
                        {isFriendlyWithDestiny
                            ? 'House number supports your long-term goals and life purpose.'
                            : 'House number may not align with your long-term aspirations.'}
                    </Text>
                </View>
            </View> */}

            {/* Final Recommendation */}
            {/* <H2 text="Final Recommendation" style={styles.sectionHeader} />
            <View style={[styles.finalBox, { backgroundColor: compatibilityStyles.bg, borderColor: compatibilityStyles.border }]}>
                <Text style={[styles.finalHeading, { color: compatibilityStyles.color }]}>
                    {isFriendlyWithBoth ? 'Highly Recommended for Marriage' : 'Consider Alternative Options'}
                </Text>
                <Text style={[styles.smallPara, { color: compatibilityStyles.color }]}>
                    {isFriendlyWithBoth
                        ? `House number ${houseNumber} creates perfect harmony between both partners and will support a prosperous, happy married life.`
                        : `Consider exploring other house options that provide better compatibility for optimal marital harmony.`}
                </Text>
            </View> */}

            
        </Wrapper>
    );
};

export default Result;

const styles = StyleSheet.create({
    gradient: { borderRadius: ms(5), paddingVertical: ms(15), paddingHorizontal: ms(15) },
    headerText: { color: '#fff', fontSize: fs.m, textAlign: 'justify', lineHeight: ms(22), fontWeight: '500' },
    highlight: { color: '#3fff86ff', fontWeight: '700' },
    sectionHeader: { marginVertical: ms(15) },
    card: { backgroundColor: '#fff', elevation: 4, padding: ms(10), borderRadius: ms(10) },
    rowWrap: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
    centerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
    centerText: { textAlign: 'center', marginRight: ms(10) },
    smallPara: { fontSize: fs.sm, lineHeight: ms(20), textAlign: 'justify' },
    partnerBox: { padding: ms(10), borderRadius: ms(10), borderWidth: 1, elevation: 4 },
    husbandBox: { backgroundColor: '#eff6ff', borderColor: '#dbeafe', marginBottom: ms(15) },
    wifeBox: { backgroundColor: '#fff1f2', borderColor: '#fecaca' },
    partnerTitle: { fontSize: fs.m, fontWeight: '600', textAlign: 'center', marginBottom: verticalScale(8) },
    partnerNumbersRow: { flexDirection: 'row', justifyContent: 'space-evenly', alignItems: 'center' },
    husbandText: { color: '#1e3a8a' },
    wifeText: { color: '#9f1239' },
    compatibilityBox: { padding: ms(10), borderRadius: ms(10), borderWidth: 1, elevation: 4 },
    compatibilityPill: { paddingHorizontal: moderateScale(16), paddingVertical: moderateScale(8), borderRadius: 999, borderWidth: 1 },
    compatibilityText: { fontWeight: '600', fontSize: fs.m },
    benefitsBox: { padding: ms(10), borderRadius: ms(8) },
    benefitsHeading: { fontSize: fs.m, fontWeight: '600', marginBottom: verticalScale(8) },
    benefitItem: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: verticalScale(6) },
    benefitBullet: { marginRight: scale(8), fontSize: moderateScale(16), width: moderateScale(20), textAlign: 'center' },
    individualBox: { padding: moderateScale(12), borderRadius: moderateScale(10), borderWidth: 1, marginBottom: ms(15), elevation: 4 },
    individualHeading: { fontSize: fs.m, fontWeight: '600', textAlign: 'center', marginBottom: verticalScale(8) },
    pill: { paddingHorizontal: moderateScale(10), paddingVertical: moderateScale(6), borderRadius: 999 },
    pillText: { fontWeight: '600', fontSize: fs.m },
    finalBox: { padding: moderateScale(12), borderRadius: moderateScale(10), borderWidth: 1, elevation: 4 },
    finalHeading: { fontSize: moderateScale(16), fontWeight: '700', textAlign: 'center', marginBottom: ms(6) },
    successText: { color: '#065f46' },
    errorText: { color: '#7f1d1d' },
    successBg: { backgroundColor: '#ecfdf5', borderColor: '#bbf7d0' },
    errorBg: { backgroundColor: '#fff1f2', borderColor: '#fecaca' },
    mobileNumberText: {
    fontWeight: 'bold',
    color: Colors.text,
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
