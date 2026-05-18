import React from 'react'
import { Text, View, FlatList, StyleSheet } from 'react-native'
import { moderateScale, ms, scale, verticalScale } from 'react-native-size-matters'
import { Colors } from '../../common/color'
import { Button, Circle } from '../../common/input'
import { H2, Para } from '../../common/TestTag'
import { useSelector } from 'react-redux'
import { selectNumeroInsights } from '../../store/numeroInsightsSlice'
import Wrapper from '../Wrapper'
import CommonBox from '../../common/commonBox'
import HealthCard from '../../common/healthCard'
import Icon from '../../common/icons'
import { getTodayDate } from '../../utils/dateCalculationFunction'

const TodayPrediction = ({navigation}) => {
    const insights = useSelector(selectNumeroInsights);
    const today = getTodayDate();

    // Extract today's predictions from Redux store
    const todayPredictions = insights?.todayPredictions || {
        number: 0,
        positivePoints: [],
        negativePoints: []
    };
    // const antiWithPsychic = todayPredictions.antiWithPsychic || false;
    const isLuckyDay = todayPredictions.isLuckyDay || false;

    // Get personal day number, limit positive and negative points to 5
    const personalDayNumber = todayPredictions.number || 0;

    //Points to show
    let predictionPoints;
    let shortDesc;
    if (!isLuckyDay) {
        predictionPoints = todayPredictions?.negativePoints?.slice(0, 5) || [];
        shortDesc = (<Para text={`Your Personal Day Number for ${today} is ${personalDayNumber}, which doesn’t match well with your Psychic Number. It may not be your lucky day—there could be delays or minor setbacks, so take things slow and stay mindful.`}/>);

    } else {
        predictionPoints = todayPredictions?.positivePoints?.slice(0, 5) || [];
        shortDesc = (<Para text={`Your Personal Day Number for ${today} is ${personalDayNumber}, which aligns well with your Psychic Number. It’s a lucky day for you—things are likely to go smoothly, and your efforts may bring good results.`} />);
    }

    return (
        <Wrapper>
            <H2 text={today} style={{color:Colors.labelColor,textAlign:'right'}}/>
            
            <CommonBox heading="Your Personal Day Number" >
                <Circle num={personalDayNumber} style={styles.circleBox}/>
                <Para style={{marginVertical: moderateScale(5),}} text={shortDesc}/>
               
            </CommonBox>

            <CommonBox heading={`Today's Predictions`}>
                {predictionPoints.length > 0 ? (   
                    <>
                        {predictionPoints.map((point, index) => (
                            <View key={index} style={{flexDirection: 'row',alignItems: 'center',paddingHorizontal: 10,}}>
                                <Icon type="Entypo" name="check" size={20} color={Colors.textGreen600} style={{ marginRight: 10 }}/>
                                <Para text={point} style={{width:"95%"}} />
                            </View>
                        ))}
                    </>
                ):(
                   <HealthCard
                        backgroundColor={Colors.bgGray50}
                        iconType="Ionicons"
                        iconName="information-circle-outline"
                        iconColor={Colors.textYellow500}
                        titleColor={Colors.text}
                        titleFontWeight='500'
                        titleFontSize={ms(12)}
                        title={`Positive predictions will appear here once your profile is complete.`}
                    />  
                )}
            </CommonBox>
            <CommonBox backgroundColor='#faf5ff' borderColor="#c084fc">
                <Para style={{textAlign:"center",fontSize: scale(13),marginVertical: moderateScale(0),}} text={`Want to see your complete future roadmap?`}/>
                <Para style={{textAlign:"center",marginVertical: moderateScale(10),}}  text={`Get a detailed 15-year prediction report covering every key area of your life.`}/>
                <Button containerStyle={{marginTop: ms(10),}} text="Get 15-Year Prediction Report" onPress={() => navigation.navigate('Drawer', { screen: 'Tabs', params: { screen: 'NumerologyReports' } })}/>
            </CommonBox>
        </Wrapper>
    )
}

export default TodayPrediction
const styles =StyleSheet.create({
       circleBox: { alignItems: "center" },
})