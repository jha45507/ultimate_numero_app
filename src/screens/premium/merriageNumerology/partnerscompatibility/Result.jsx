import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { moderateScale, ms, scale } from 'react-native-size-matters';
import Wrapper from '../../../Wrapper';
import { H2, Para, ParaHighlight } from '../../../../common/TestTag';
import { Warning } from '../../../../common/UsingChaldeanSystemDisclaimer';
import { Circle } from '../../../../common/input';
import { Colors } from '../../../../common/color';
import { fs } from '../../../../common/fontSize';
import GradientInfoBox from '../../../../common/gradientInfoBox';
import CommonCard from '../../../../common/commonCard';
import CommonBox from '../../../../common/commonBox';
import StatusBox from '../../../../common/statusBox';

const Result = ({ route }) => {
    const {
        boy = {},
        girl = {},
        compatibilityWeightage = {},
        totalWeightage = 0,
    } = route?.params?.data || {};

    const {
        name: boyName = "",
        dob: boyDateOfBirth = "",
        psychicNumber: boyPsychicNumber = 0,
        destinyNumber: boyDestinyNumber = 0,
        nameNumber: boyNameNumber = 0,
    } = boy;

    const {
        name: girlName = "",
        dob: girlDateOfBirth = "",
        psychicNumber: girlPsychicNumber = 0,
        destinyNumber: girlDestinyNumber = 0,
        nameNumber: girlNameNumber = 0,
    } = girl;

    const {
        psychicNumber: psychicCompatibility = 0,
        destinyNumber: destinyCompatibility = 0,
        nameNumber: nameCompatibility = 0,
    } = compatibilityWeightage;

    const formatDate = (dateString) => {
        if (!dateString) return "N/A";
        return new Date(dateString).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
        });
    };

    const compatibilityPercentage = totalWeightage;
    const isCompatible = totalWeightage >= 60;
    const compatibilityLevel = isCompatible ? "Compatible" : "Not Compatible";

    return (
        <Wrapper>
            <GradientInfoBox
              highlightText={boyName}
              text={`Compatibility analysis between`}
              text2={"and"}
              highlightText2={girlName}
            />           
            <Para text={"Based on numerological analysis of names and birth dates"} style={{textAlign:'center'}}/>
            

            {/* Overall Compatibility Score */}
            <CommonCard text={"Overall Compatibility"} textStyle={{textAlign:"center"}} >
                <StatusBox
                text={compatibilityLevel}
                textColor={isCompatible ? Colors.textGreen700 : Colors.textRed700}
                containerBorderColor={isCompatible ? Colors.borderGreen300 : Colors.borderRed300}
                containerColor={isCompatible ? Colors.bgGreen100 : Colors.bgRed100}
                showIcon={false}
                containerStyle={{ padding:ms(10),marginHorizontal:ms(60) }}
                />
                <Para text={isCompatible ? 'Congratulations! Your compatibility score is above 60%' : 'Your compatibility score is below 60%, indicating challenges that can be worked through'} style={{textAlign:'center'}}/>        
            </CommonCard>

            {/* Individual Profiles */}
            <CommonBox heading={"Individual Numerological Profiles"}>
                {/* Boy's Profile */}
                <CommonCard text={boyName} textStyle={{textAlign:"center"}} backgroundColor={Colors.bgBlue50} >
                    {/* CIRCLE BOXES */}
                    <View style={styles.circleRow}>
                        <Circle num={boyPsychicNumber} title="Psychic Number" />
                        <Circle num={boyDestinyNumber} title="Destiny Number" />
                        <Circle num={boyNameNumber} title="Name Number" />
                    </View>
                    <Para style={{color:Colors.textBlue600,textAlign:'center',}} text={`Born: ${formatDate(boyDateOfBirth)}`}/>  
                </CommonCard>

                {/* Girl's Profile */}
                <CommonCard text={girlName} textStyle={{textAlign:"center",color:Colors.textRed700}} backgroundColor={Colors.bgRed50} >
                    {/* CIRCLE BOXES */}
                    <View style={styles.circleRow}>
                        <Circle num={girlPsychicNumber} title="Psychic Number" />
                        <Circle num={girlDestinyNumber} title="Destiny Number" />
                        <Circle num={girlNameNumber} title="Name Number" />
                    </View>
                    <Para style={{color:Colors.textRed700,textAlign:'center',}} text={`Born: ${formatDate(girlDateOfBirth)}`}/>  
                </CommonCard>
            </CommonBox>

             <CommonBox heading={"Compatibility Analysis"}>
               {/* Detailed Breakdown */}
               <>
                 {/* Psychic Number Compatibility */}  
                <CommonCard text={"Psychic Number"} textStyle={{textAlign:"center",color:Colors.labelColor,fontWeight:'600'}} backgroundColor={compatibilityWeightage.psychicNumber > 0 ? Colors.bgGreen50 : Colors.bgRed50} borderColor={compatibilityWeightage.psychicNumber > 0 ? Colors.borderGreen200 : Colors.borderRed200} >
                    {/* CIRCLE BOXES */}
                    <View style={[styles.circleRow,{justifyContent:'space-evenly'}]}>
                        <Circle num={boyPsychicNumber}  />
                        <Circle num={girlPsychicNumber}  />
                    </View>
                    <StatusBox
                        text={compatibilityWeightage.psychicNumber > 0 ? '✓ Compatible' : '✗ Not Compatible'}
                        textColor={compatibilityWeightage.psychicNumber > 0 ? Colors.textGreen700 : Colors.textRed700}
                        containerBorderColor={compatibilityWeightage.psychicNumber > 0 ? Colors.borderGreen300 : Colors.borderRed300}
                        containerColor={compatibilityWeightage.psychicNumber > 0 ? Colors.bgGreen100 : Colors.bgRed100}
                        showIcon={false}
                        textStyle={{fontSize:fs.s}}
                        containerStyle={{ padding:ms(5), }}
                    />
                </CommonCard>

                 {/* Destiny Number Compatibility */}
                <CommonCard text={"Destiny Number"} textStyle={{textAlign:"center",color:Colors.labelColor,fontWeight:'600'}} backgroundColor={compatibilityWeightage.destinyNumber > 0 ? Colors.bgGreen50 : Colors.bgRed50} borderColor={compatibilityWeightage.destinyNumber > 0 ? Colors.borderGreen200 : Colors.borderRed200} >
                    {/* CIRCLE BOXES */}
                    <View style={[styles.circleRow,{justifyContent:'space-evenly'}]}>
                        <Circle num={boyDestinyNumber}  />
                        <Circle num={girlDestinyNumber}  />
                    </View>
                    <StatusBox
                        text={compatibilityWeightage.destinyNumber > 0 ? '✓ Compatible' : '✗ Not Compatible'}
                        textColor={compatibilityWeightage.destinyNumber > 0 ? Colors.textGreen700 : Colors.textRed700}
                        containerBorderColor={compatibilityWeightage.destinyNumber > 0 ? Colors.borderGreen300 : Colors.borderRed300}
                        containerColor={compatibilityWeightage.destinyNumber > 0 ? Colors.bgGreen100 : Colors.bgRed100}
                        showIcon={false}
                        textStyle={{fontSize:fs.s}}
                        containerStyle={{ padding:ms(5), }}
                    />
                </CommonCard>

                {/* Name Number Compatibility */}
                 <CommonCard text={"Name Number"} textStyle={{textAlign:"center",color:Colors.labelColor,fontWeight:'600'}} backgroundColor={compatibilityWeightage.nameNumber > 0 ? Colors.bgGreen50 : Colors.bgRed50} borderColor={compatibilityWeightage.nameNumber > 0 ? Colors.borderGreen200 : Colors.borderRed200} >
                    {/* CIRCLE BOXES */}
                    <View style={[styles.circleRow,{justifyContent:'space-evenly'}]}>
                        <Circle num={boyNameNumber}  />
                        <Circle num={girlNameNumber}  />
                    </View>
                    <StatusBox
                        text={compatibilityWeightage.nameNumber > 0 ? '✓ Compatible' : '✗ Not Compatible'}
                        textColor={compatibilityWeightage.nameNumber > 0 ? Colors.textGreen700 : Colors.textRed700}
                        containerBorderColor={compatibilityWeightage.nameNumber > 0 ? Colors.borderGreen300 : Colors.borderRed300}
                        containerColor={compatibilityWeightage.nameNumber > 0 ? Colors.bgGreen100 : Colors.bgRed100}
                        showIcon={false}
                        textStyle={{fontSize:fs.s}}
                        containerStyle={{ padding:ms(5), }}
                    />
                </CommonCard>
               </>
               
               {/* Compatibility Message Based on Conditions */}
               <>
               <CommonCard backgroundColor={totalWeightage >= 60 ? Colors.bgGreen50 : Colors.bgRed50} borderColor={totalWeightage >= 60 ? Colors.borderGreen200 : Colors.borderRed200}>
                 {(() => {
                    const psychicMatch = compatibilityWeightage.psychicNumber > 0;
                    const destinyMatch = compatibilityWeightage.destinyNumber > 0;
                    const nameMatch = compatibilityWeightage.nameNumber > 0;
                    // Condition 1: All three match
                     if (psychicMatch && destinyMatch && nameMatch) {
                        return (
                          <>
                            <ParaHighlight
                             highlight1={boyName}
                             highlight2={girlName}
                             textBetween=" and "
                             textAfter=", your Name Numbers, Psychic Numbers, and Destiny Numbers are in complete harmony — and that's truly rare and magical!"
                            />
                            <Para text={`This triple alignment shows a deep, soulmate-level connection. You two share not just emotional intuition and personality traits, but also a perfectly aligned life path.`}/>
                            <Para text={`You think alike, feel alike, and are destined to walk life's journey hand in hand. Your love is filled with understanding, support, and a spiritual bond that goes beyond the material world. This is a blessed union meant for long-term happiness, growth, and fulfillment in every way.`}/>
                          </> 
                        );
                     }

                     // Condition 2: None match
                     if (!psychicMatch && !destinyMatch && !nameMatch) {
                        return (
                          <>
                            <ParaHighlight
                             highlight1={boyName}
                             highlight2={girlName}
                             textBetween=" and "
                             textAfter=", your Name Numbers, Psychic Numbers, and Destiny Numbers do not align, indicating a difficult match."
                            />
                            <Para text={`This combination suggests that you may face frequent misunderstandings, emotional disconnect, and conflicting goals. You may find it challenging to truly get each other or feel supported on your personal paths.`}/>
                            <Para text={`Though there may be attraction or moments of connection, the lack of harmony in all three aspects makes this relationship emotionally and spiritually draining in the long run. The universe may be telling you that your journeys are meant to follow separate paths.`}/>
                          </> 
                        );
                     }

                     // Condition 3: Psychic and Name match, Destiny doesn't
                    if (psychicMatch && nameMatch && !destinyMatch) {
                        return (
                          <>
                            <ParaHighlight
                             highlight1={boyName}
                             highlight2={girlName}
                             textBetween=" and "
                             textAfter=", your Name Number and Psychic Numbers are in sync, but your Destiny Numbers do not align."
                            />
                            <Para text={`You likely share emotional chemistry and natural communication. On a personal and emotional level, you understand each other well and connect deeply.`}/>
                            <Para text={`However, your life goals and long-term directions may differ significantly. Over time, this mismatch can create tension or distance as your paths drift apart.`}/>
                          </>     
                        );
                     }

                      // Condition 4: Psychic and Destiny match, Name doesn't
                     if (psychicMatch && destinyMatch && !nameMatch) {
                        return (
                          <>
                           <ParaHighlight
                             highlight1={boyName}
                             highlight2={girlName}
                             textBetween=" and "
                             textAfter=", your Psychic and Destiny Numbers align beautifully, but your Name Numbers are not in sync."
                            />
                            <Para text={`This means your emotional connection and life paths are very compatible. You likely understand each other deeply and want similar things from life.`}/>
                          </> 
                        );
                     }

                     // Condition 5: Psychic and Name match, Destiny doesn't
                     if (nameMatch && destinyMatch && !psychicMatch) {
                        return (
                          <>
                            <ParaHighlight
                              highlight1={boyName}
                              highlight2={girlName}
                              textBetween=" and "
                              textAfter=", your Name Number and Destiny Numbers match perfectly, but your Psychic Numbers do not align."
                            />
                            <Para text={`You are well-matched in terms of personality compatibility and long-term life goals. You likely share similar values, ambitions, and a mutual understanding of what you want to build together.`}/>
                          </> 
                        );
                     }

                     // Condition 6: Psychic and Name match, Destiny doesn't
                     if (destinyMatch && !psychicMatch && !nameMatch) {
                        return (
                          <>
                            <ParaHighlight
                              highlight1={boyName}
                              highlight2={girlName}
                              textBetween=" and "
                              textAfter=", your Destiny Numbers align strongly, but your Name and Psychic Numbers are not in harmony."
                            />
                            <Para text={`You both have similar life goals and directions, making it easier to build a future together. However, your emotional rhythms and day-to-day personalities may differ, which can lead to misunderstandings or emotional distance.`}/>
                            <Para text={`This relationship has a solid foundation but will need emotional work and a deeper understanding of each other's unique expressions.`}/>
                          </> 
                        );
                     }

                     // Condition 7: Psychic and Name match, Destiny doesn't
                      if (psychicMatch && !destinyMatch && !nameMatch) {
                        return (
                          <>
                            <ParaHighlight
                              highlight1={boyName}
                              highlight2={girlName}
                              textBetween=" and "
                              textAfter=", your Psychic Numbers are in tune, but both your Name and Destiny Numbers do not match."
                            />
                            <Para text={`You share an emotional or spiritual bond that can feel very intense at times. On a heart level, you sense each other deeply. But beyond that emotional connection, your personalities and life paths diverge.`}/>
                            <Para text={`It's a connection that can bring growth and insight, but may be difficult to sustain unless major changes are made to bridge your differences.`}/>
                          </> 
                        );
                     }

                     // Condition 8: Psychic and Name match, Destiny doesn't
                     if (nameMatch && !psychicMatch && !destinyMatch) {
                        return (
                          <>
                            <ParaHighlight
                              highlight1={boyName}
                              highlight2={girlName}
                              textBetween=" and "
                              textAfter=", your Name Numbers match well, but your Psychic and Destiny Numbers are not in alignment."
                            />
                            <Para text={`This means you likely connect well in terms of surface-level compatibility — similar personalities, good communication, and enjoyable chemistry. However, when it comes to emotional depth and future goals, you may find yourselves out of sync.`}/>
                            <Para text={`This could lead to frustration over time if deeper needs aren't met.`}/>
                          </> 
                        );
                     }

                    // Fallback (shouldn't reach here)
                    return null;
                })()}
               </CommonCard>
              </>
             </CommonBox>

            {/* Note Section */}
            <Warning text=" This compatibility analysis is based on numerological principles derived from names and birth dates." />
        </Wrapper>
    );
}

export default Result

const styles = StyleSheet.create({
    circleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: moderateScale(10),
    },
})