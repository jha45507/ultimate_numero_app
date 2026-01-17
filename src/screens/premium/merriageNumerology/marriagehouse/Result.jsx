import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { scale, verticalScale, moderateScale, ms } from 'react-native-size-matters';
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
        </Wrapper>
    );
};

export default Result;

const styles = StyleSheet.create({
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
});
