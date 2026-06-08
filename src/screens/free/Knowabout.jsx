import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Wrapper from '../Wrapper'
import { selectUser } from '../../store/userSlice';
import { useSelector } from 'react-redux';
import { selectNumeroInsights } from '../../store/numeroInsightsSlice';
import Icon from '../../common/icons';
import { moderateScale, ms, scale } from 'react-native-size-matters';
import { Colors } from '../../common/color';
import { Button, Circle, Number } from '../../common/input';
import { H2, Para, ParaHighlight } from '../../common/TestTag';
import { formatDate } from '../../utils/dateCalculationFunction';
import CommonCard from '../../common/commonCard';
import InfoIconCard from '../../common/infoIconCard';
import CommonBox from '../../common/commonBox';
import HealthCard from '../../common/healthCard';

const Knowabout = ({navigation}) => {
    const insights = useSelector(selectNumeroInsights);
    const user = useSelector(selectUser);
    const nameNumber = user?.userDetails?.nameNumber;
    // const psychicNumber = user?.userDetails?.psychicNumber;
    // const destinyNumber = user?.userDetails?.destinyNumber;
    const psychicNumber = insights?.psychicNumber;
    const destinyNumber = insights?.destinyNumber;
    const psychicNumberCharacteristics = insights?.psychicCharacteristics || {};
    const rulingPlanets = insights?.rulingPlanets || {};
    const psychicDestinyRelationship = insights?.nameInterpretation?.psychicWithDestiny || {};

    const fullName = user?.fullName || "John Doe"; // Placeholder
    const dateOfBirth = user?.userDetails?.dob || "1st Jan 1900";

    return (
        <Wrapper>
            <CommonCard containerStyle={{marginTop: moderateScale(0),}}>
                 <View style={[styles.circleRow,{ marginTop: moderateScale(0),}]}>
                    <InfoIconCard iconType="FontAwesome5" iconName="user-alt" title="Full Name" subtitle={fullName}/>
                    <InfoIconCard iconType="Ionicons" iconName="calendar" title="Date of Birth" subtitle={formatDate(dateOfBirth)}/>
                </View>
            </CommonCard>

            <CommonBox heading="Psychic Number" >
                <Para style={{marginVertical: moderateScale(0),}} text={`Psychic Number is Single Number of date of birth of a person. Psychic Number is responsible for our day to day activities and short-term planning such as Going for Meeting, Starting Business for Short Duration, Taking home on rent for few years, etc. Psychic number is also known as Mulank Number or Birth Date Number. If the Date of Birth number is compound number i.e. made up of 2 digits then to find Psychic Number we add up these numbers and reduce into single digit, except 11 & 22 number which are considered as Master Numbers and are not reduced to single digit.`}/>
                <Circle num={psychicNumber}/>
                <ParaHighlight  style={{marginVertical: moderateScale(5),}} textBefore='Your psychic number is ' highlight1={psychicNumber} textBetween={`, which is ruled by `} highlight2={rulingPlanets[psychicNumber]?.name}/>
                <Para style={{marginVertical: moderateScale(0),}} text={rulingPlanets[psychicNumber]?.description}/>
            </CommonBox>

            <CommonBox heading="Destiny Number/Life Path Number" >
                <Para style={{marginVertical: moderateScale(0),}} text={`Destiny Number is sum total of single number of Date number, Month Number & Year Number. Destiny Number is responsible for long term planning, such as Marriage, Buying a Home, Starting a Business for long term, etc. Destiny Number is also known as Conductor Number or Bhagyank number or Life Path Number of a  person. Your moral strength, your innate characteristics, and your predominating states of mind are revealed in the Destiny Number. Destiny does not always work the way one wants. Because destiny is more powerful after the age of thirty-five, one has to start compromising what one wants to have and achieve.`}/>
                <Circle num={destinyNumber}/>
                <ParaHighlight  style={{marginVertical: moderateScale(5),}} textBefore='Your destiny number is ' highlight1={destinyNumber} textBetween={`, which is ruled by `} highlight2={rulingPlanets[destinyNumber]?.name}/>
                <Para style={{marginVertical: moderateScale(0),}} text={rulingPlanets[destinyNumber]?.description}/>
            </CommonBox>

            <CommonBox heading="Relationship Between Your Psychic Number and Destiny Number" >
                {/* <Para style={{marginVertical: moderateScale(0),}} text={insights?.remarkForDOBRelationship}/> */}
                <Para style={{marginVertical: moderateScale(0),}} text={psychicDestinyRelationship ? "You are born as a lucky child as your Psychic Number and Destiny numbers vibrates nicely with each other. Hence, you will have less struggle in your life. You will get more returns with less efforts." :"Your Psychic Number and Destiny numbers vibrates anti with each other. Hence, you will have struggle in your life. You will get less in return with more efforts."}/>
            </CommonBox>

            <CommonBox heading={'Your Strengths'}>
                {psychicNumberCharacteristics?.psychicStrength?.length > 0 ? (
                    <>
                        {psychicNumberCharacteristics.psychicStrength.map((characteristic, index) => (
                            <View key={index} style={{flexDirection: 'row',alignItems: 'center',paddingHorizontal: 0,width:'90%'}}>
                                <Icon type="Entypo" name="check" size={20} color={Colors.textGreen600} style={{ marginRight: 10 }}/>
                                <Para text={characteristic} />
                            </View>
                        ))}
                    </>
                ) : (
                    <HealthCard                     
                        backgroundColor={Colors.bgGray50}
                        iconType="Ionicons"
                        iconName="information-circle-outline"
                        iconColor={Colors.textYellow500}
                        titleColor={Colors.text}
                        titleFontWeight='500'
                        titleFontSize={ms(12)}
                        title={`No characteristics available for your Psychic Number.`}
                    />
                )}
            </CommonBox>

            <CommonBox heading={'Areas to Work On'}>
                {psychicNumberCharacteristics?.psychicAreaToFocus?.length > 0 ? (
                    <>
                        {psychicNumberCharacteristics.psychicAreaToFocus.map((characteristic, index) => (
                            <View key={index} style={{flexDirection: 'row',alignItems: 'center',width:'90%'}}>
                                <Icon type="Entypo" name="check" size={20} color={Colors.textGreen600} style={{ marginRight: 10 }}/>
                                <Para text={characteristic} />
                            </View>
                        ))}
                    </>
                ) : (
                    <HealthCard                     
                        backgroundColor={Colors.bgGray50}
                        iconType="Ionicons"
                        iconName="information-circle-outline"
                        iconColor={Colors.textYellow500}
                        titleColor={Colors.text}
                        titleFontWeight='500'
                        titleFontSize={ms(12)}
                        title={`No characteristics available for your Psychic Number.`}
                    />
                )}
            </CommonBox>
            <CommonBox backgroundColor='#faf5ff' borderColor="#c084fc">
                <Para style={{textAlign:"center",fontSize: scale(13),marginVertical: moderateScale(0),}} text={`Want a complete in-depth numerology analysis?`}/>
                <Para style={{textAlign:"center",marginVertical: moderateScale(10),}}  text={`Get your personalized numerology report covering life path, personality, destiny & more.`}/>
                <Button containerStyle={{marginTop: ms(10),}} text="Get Your Personal Report" onPress={() => navigation.navigate('Drawer', { screen: 'Tabs', params: { screen: 'NumerologyReports' } })}/>
            </CommonBox>

        </Wrapper>
    )
}

export default Knowabout
const styles = StyleSheet.create({
  circleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: moderateScale(20),
  },
});