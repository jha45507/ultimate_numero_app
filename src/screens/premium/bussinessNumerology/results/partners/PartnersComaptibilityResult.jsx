import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Wrapper from '../../../../Wrapper';
import { H2, H3, Para, Spara } from '../../../../../common/TestTag';
import { Circle } from '../../../../../common/input';
import { moderateScale, ms, scale } from 'react-native-size-matters';
import { Warning } from '../../../../../common/UsingChaldeanSystemDisclaimer';
import { fs } from '../../../../../common/fontSize';
import GradientInfoBox from '../../../../../common/gradientInfoBox';
import CommonBox from '../../../../../common/commonBox';
import CommonCard from '../../../../../common/commonCard';
import StatusBox from '../../../../../common/statusBox';
import { Colors } from '../../../../../common/color';

const PartnersComaptibilityResult = ({ route }) => {
    const data = route.params.data || {};
    const {
        partner1,
        partner2,
        isHighlyCompatible,
        nameNumberCompatibility,
        psychicNumberCompatibility,
        destinyNumberCompatibility,
    } = data;

    const formatDate = (dateString) => {
        if (!dateString) return '—';
        const parsed = new Date(dateString);
        if (Number.isNaN(parsed.getTime())) return dateString;
        return parsed.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const summaryMessage = isHighlyCompatible
        ? `${partner1.name} and ${partner2.name} exhibit outstanding compatibility for a thriving business alliance.`
        : `${partner1.name} and ${partner2.name} can build a successful partnership by nurturing alignment intentionally.`;

    return (
        <Wrapper>
            <CommonBox heading={"Compatibility Overview"} containerStyle={{alignItems:'center'}}>
                {/*Partner1 Profile */}
                <StatusBox
                        text={isHighlyCompatible ? 'Highly Compatible' : 'Not Compatible'}
                        textColor={isHighlyCompatible ? Colors.textGreen700 : Colors.textYellow500}
                        containerBorderColor={isHighlyCompatible ? Colors.borderGreen300 : Colors.borderYellow200}
                        containerColor={isHighlyCompatible ? Colors.bgGreen100 : Colors.bgYellow100}
                        showIcon={false}
                
                        containerStyle={{ padding:ms(5),paddingHorizontal:ms(20),marginHorizontal: ms(0) }}
                    />
                <Para text={summaryMessage} style={{textAlign:'center',fontSize: scale(10),}}/>
                <CommonCard text={partner1.name} textStyle={{textAlign:"center"}} backgroundColor={Colors.bgBlue50} >
                    <Para style={{color:Colors.textBlue600,textAlign:'center',}} text={`Born: ${formatDate(partner1.dateOfBirth)}`}/>  
                    {/* CIRCLE BOXES */}
                    <View style={styles.circleRow}>
                        <Circle num={partner1.nameNumber} title="Name Number" />
                        <Circle num={partner1.psychicNumber} title="Psychic Number" />
                        <Circle num={partner1.destinyNumber} title="Destiny Number" />
                    </View>
                    
                </CommonCard>

                {/* Partner1 Profile */}
                <CommonCard text={partner2.name} textStyle={{textAlign:"center",color:Colors.textRed700}} backgroundColor={Colors.bgRed50} >
                    <Para style={{color:Colors.textRed700,textAlign:'center',}} text={`Born: ${formatDate(partner2.dateOfBirth)}`}/>  
                    {/* CIRCLE BOXES */}
                    <View style={styles.circleRow}>
                        <Circle num={partner2.nameNumber} title="Name Number" />
                        <Circle num={partner2.psychicNumber} title="Psychic Number" />
                        <Circle num={partner2.destinyNumber} title="Destiny Number" />
                    </View>
                </CommonCard>
            </CommonBox>

            <CommonBox heading={"Number Alignment insights"}>
                {/* Name Number */}
                <CommonCard text={'Name Numbers'} textStyle={{textAlign:"center"}}  backgroundColor={nameNumberCompatibility ? Colors.bgGreen50 : Colors.bgYellow50}>
                     <Para style={{textAlign:'center',fontWeight:'500'}} text={`${partner1.name.split(' ')[0]}: ${partner1?.nameNumber} | ${partner2.name.split(' ')[0]}: ${partner2?.nameNumber}`}/>
                     <StatusBox
                        text={nameNumberCompatibility ? 'Aligned' : 'Not Aligned'}
                        textColor={Colors.black}
                        containerColor={Colors.white}
                        containerBorderColor={Colors.borderGray200}
                        showIcon={false}
                        textStyle={{fontSize:ms(14)}}
                        containerStyle={{ padding:ms(5),paddingHorizontal:ms(0),marginHorizontal: ms(100),marginTop: ms(0),}}
                     />
                     <Para  style={{textAlign:'center',fontWeight:'500'}} text={nameNumberCompatibility ? `Name Number vibrate nicely with each other.` : `Name Number does not vibrate nicely, suggesting potential challenges.`}/>
                </CommonCard>
                {/* Psychic Number */}
                 <CommonCard text={'Psychic Numbers'} textStyle={{textAlign:"center"}}  backgroundColor={psychicNumberCompatibility ? Colors.bgGreen50 : Colors.bgYellow50}>
                     <Para style={{textAlign:'center',fontWeight:'500'}} text={`${partner1.name.split(' ')[0]}: ${partner1?.psychicNumber} | ${partner2.name.split(' ')[0]}: ${partner2?.psychicNumber}`}/>
                     <StatusBox
                        text={psychicNumberCompatibility ? 'Aligned' : 'Not Aligned'}
                        textColor={Colors.black}
                        containerColor={Colors.white}
                        containerBorderColor={Colors.borderGray200}
                        showIcon={false}
                        textStyle={{fontSize:ms(14)}}
                        containerStyle={{ padding:ms(5),paddingHorizontal:ms(0),marginHorizontal: ms(90),marginTop: ms(0),}}
                     />
                     <Para  style={{textAlign:'center',fontWeight:'500'}} text={psychicNumberCompatibility ? `Psychic Number vibrate nicely with each other.` : `Psychic Number show a lack of alignment, suggesting potential challenges.`}/>
                </CommonCard>

                {/* Destiny Number */}
                <CommonCard text={'Destiny Numbers'} textStyle={{textAlign:"center"}}  backgroundColor={destinyNumberCompatibility ? Colors.bgGreen50 : Colors.bgYellow50}>
                     <Para style={{textAlign:'center',fontWeight:'500'}} text={`${partner1.name.split(' ')[0]}: ${partner1?.destinyNumber} | ${partner2.name.split(' ')[0]}: ${partner2?.destinyNumber}`}/>
                     <StatusBox
                        text={destinyNumberCompatibility ? 'Aligned' : 'Not Aligned'}
                        textColor={Colors.black}
                        containerColor={Colors.white}
                        containerBorderColor={Colors.borderGray200}
                        showIcon={false}
                        textStyle={{fontSize:ms(14)}}
                        containerStyle={{ padding:ms(5),paddingHorizontal:ms(0),marginHorizontal: ms(90),marginTop: ms(0),}}
                     />
                     <Para  style={{textAlign:'center',fontWeight:'500'}} text={destinyNumberCompatibility ? `Destiny Number vibrate nicely with each other. So, they will have strong long term relationship.` : `Destiny Number show a lack of alignment, suggesting potential challenges.`}/>
                </CommonCard>

            </CommonBox>
            {/* Note Section */}
            <Warning text=" Numerology uncovers energetic alignment, while long-term success still hinges on trust, shared vision, and consistent execution." />
        </Wrapper>
    );
}

export default PartnersComaptibilityResult

const styles = StyleSheet.create({
    circleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: moderateScale(10),
    },
});