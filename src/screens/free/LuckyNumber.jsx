import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Wrapper from '../Wrapper'
import { H2, Para } from '../../common/TestTag'
import { moderateScale, ms, scale } from 'react-native-size-matters'
import { useSelector } from 'react-redux'
import { sortDatesList } from '../../utils/helper'
import { selectNumeroInsights } from '../../store/numeroInsightsSlice'
import { Circle } from '../../common/input'
import { Colors } from '../../common/color'
import Icon from '../../common/icons'
import { selectUser } from '../../store/userSlice'
import { formatDate } from '../../utils/dateCalculationFunction'
import CommonBox from '../../common/commonBox'
import InfoIconCard from '../../common/infoIconCard'
import VastuListCard from '../premium/vastu/Common/vastuListCard'

const LuckyNumber = () => {
    const insights = useSelector(selectNumeroInsights);
    const sortedLuckyNumbers = sortDatesList(insights?.luckyNumbers);
    const sortedFriendlyShortTerm = sortDatesList(insights?.friendlyShortTerm);
    const sortedFriendlyLongTerm = sortDatesList(insights?.friendlyLongTerm);
    const sortedAntiNumbers = sortDatesList(insights?.antiNumbers);

    const user = useSelector(selectUser);

    // Example data for demonstration - replace with actual data in production
    const fullName = user?.fullName || "John Doe"; // Placeholder
    const dateOfBirth = user?.userDetails?.dob || "1st Jan 1900";

    return (
        <Wrapper>

            <CommonBox containerStyle={{ marginTop: ms(0),}} heading="Your Lucky Numbers" >
                <Para style={{marginVertical: moderateScale(0),}} text={`These dates are lucky for you in every way as they vibrate nicely with Psychic Number as well as with your Destiny Number. You can use them for anything—whether it's a short task or a big life decision. They support you overall. For example: signing a deal, launching something, traveling, or even getting married.`}/>
                {sortedLuckyNumbers?.map((num, index) => (
                <InfoIconCard titleFontWeight="700" subtitleFontWeight="400" titleFontSize={16} subtitleFontSize={12} titleColor={Colors.black} subtitleColor={Colors.text} key={index} leftType="circle" num={num} title={`${num}, ${num + 9}, ${num + 18}, ${num + 27}, ${num + 36}...`} subtitle="For finding more numbers in this series, go on adding 9"/>
                )) || <Para style={{fontSize:ms(14)}} text={`No lucky numbers available`} /> }

                <Para style={{fontWeight:'700',}} text={`Use these dates freely for any purpose. They support your energy.`}/>
                {['Schedule launches, interviews, investments, and travel on lucky dates.','Use lucky numbers for critical codes, IDs, and decisions.','Be observant - when the numbers appear unexpectedly, they often signal green lights from the universe.',`Numbers aren&apos;t random. They're codes - aligned or misaligned. When you operate within your numerical zone of power, resistance drops and results accelerate.`].map((tip, index) => (
                <View key={index} style={{flexDirection: 'row',alignItems: 'center',width:'90%'}}>
                    <Icon type="Entypo" name="check" size={20} color={Colors.textGreen600} style={{ marginRight: 10 }}/>
                    <Para style={{marginVertical:ms(5)}} text={tip} />
                </View>
                ))}
            </CommonBox>

            {/* Short Term lucky Number */}
            {sortedFriendlyShortTerm && sortedFriendlyShortTerm.length > 0 && (
                <CommonBox heading="Numbers Friendly With Psychic Number" >
                    <Para style={{marginVertical: moderateScale(0),marginBottom:moderateScale(10)}} text={`In addition to the above mentioned Overall lucky dates, you can use these dates for your Day-to-Day planning, Routine Daily Work or for short-term actions or Temporary work, like short meetings, temporary projects, or taking a place on rent.`}/>
                    {sortedFriendlyShortTerm?.map((num, index) => (
                    <InfoIconCard leftTextColor={Colors.black} iconBgColor={Colors.bgGreen50} iconColor={Colors.black} titleFontWeight="700" subtitleFontWeight="400" titleFontSize={16} subtitleFontSize={12} titleColor={Colors.black} subtitleColor={Colors.text} key={index} leftType="text" leftText={num} title={`${num}, ${num + 9}, ${num + 18}, ${num + 27}, ${num + 36}...`} subtitle="For finding more numbers in this series, go on adding 9"/>
                    )) || <Para style={{fontSize:ms(14)}} text={`No lucky numbers available`} /> }
                </CommonBox>
            )}

            {/* Long Term lucky Number */}
            {sortedFriendlyLongTerm && sortedFriendlyLongTerm.length > 0 && (
                <CommonBox heading="Numbers Friendly With Destiny Number" >
                    <Para style={{marginVertical: moderateScale(0),marginBottom:moderateScale(10)}} text={`In addition to the above-mentioned Overall lucky dates, you can also use these dates for long-term goals. You can plan big decisions like marriage, buying property, or starting a long-term business on these dates`}/>
                    {sortedFriendlyLongTerm?.map((num, index) => (
                    <InfoIconCard leftTextColor={Colors.black} iconBgColor={Colors.bgGreen50} iconColor={Colors.black} titleFontWeight="700" subtitleFontWeight="400" titleFontSize={16} subtitleFontSize={12} titleColor={Colors.black} subtitleColor={Colors.text} key={index} leftType="text" leftText={num} title={`${num}, ${num + 9}, ${num + 18}, ${num + 27}, ${num + 36}...`} subtitle="For finding more numbers in this series, go on adding 9"/>
                    )) || <Para style={{fontSize:ms(14)}} text={`No lucky numbers available`} /> }
                    <Para style={{fontWeight:'700',}} text={`Use these dates/numbers for life-changing or long-term decisions.`}/>
                </CommonBox>
            )}

            {/* Anti Numbers (Numbers to avoid) */}
            {sortedAntiNumbers && sortedAntiNumbers.length > 0 && (
                <CommonBox heading="Numbers Not Aligned with You" >
                    <Para style={{marginVertical: moderateScale(0),marginBottom:moderateScale(10)}} text={`These dates not favorable for you as they are unfriendly with both your Psychic and Destiny numbers.  They may lead to confusion, delay, or struggle. Try to Avoid using these dates/numbers for any decision or action.`}/>
                    {sortedAntiNumbers?.map((num, index) => (
                    <InfoIconCard leftTextColor={Colors.black} iconBgColor={Colors.bgRed50} iconColor={Colors.black} titleFontWeight="700" subtitleFontWeight="400" titleFontSize={16} subtitleFontSize={12} titleColor={Colors.black} subtitleColor={Colors.text} key={index} leftType="text" leftText={num} title={`${num}, ${num + 9}, ${num + 18}, ${num + 27}, ${num + 36}...`} subtitle="For finding more numbers in this series, go on adding 9"/>
                    )) || <Para style={{fontSize:ms(14)}} text={`No lucky numbers available`} /> }
                </CommonBox>
            )}

            <CommonBox heading={"Your Lucky days"}>
                <Para style={{marginVertical: moderateScale(0),marginBottom:moderateScale(10)}} text={`Lucky days align with your personal vibration and planetary influences. Activities and decisions made on these days have a higher chance of success and positive outcomes.`}/>
                 <VastuListCard
                    title={"Most favorable day(s) of the week"}
                    titleFontSize={moderateScale(12)}
                    subtitle={
                        Array.isArray(insights?.luckyDay) && insights.luckyDay.length > 0
                            ? insights.luckyDay.map((day, index) => (
                                <Para style={{marginVertical:moderateScale(0),color:Colors.black,fontSize: moderateScale(14),}} key={index} text={day + " "}/>
                            ))
                            : 'Not Available'
                        }

                    leftText={`📅`}
                    showArrow={false}
                    titleStyle={{color:Colors.text,fontSize: moderateScale(12),}}
                />
                <Para  text={`Ideal for key decisions, presentations, meetings, and new beginnings.`} />
            </CommonBox>
        </Wrapper>
    )
}
export default LuckyNumber