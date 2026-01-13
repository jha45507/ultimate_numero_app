import React from 'react'
import { Text, View, FlatList, StyleSheet } from 'react-native'
import { moderateScale, ms, scale, verticalScale } from 'react-native-size-matters'
import { Colors } from '../../common/color'
import { Circle } from '../../common/input'
import { H2, Para } from '../../common/TestTag'
import { useSelector } from 'react-redux'
import { selectNumeroInsights } from '../../store/numeroInsightsSlice'
import Wrapper from '../Wrapper'
import CommonBox from '../../common/commonBox'
import HealthCard from '../../common/healthCard'
import Icon from '../../common/icons'

const TodayPrediction = () => {
    // const date = new Date().toString()?.split(' ')
    // let formate = date[0] + " " + date[1] + " " + date[2] + " " + date[3]

    const insights = useSelector(selectNumeroInsights);
    const today = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    // Extract today's predictions from Redux store
    const todayPredictions = insights?.todayPredictions || {
        number: 0,
        positivePoints: [],
        negativePoints: []
    };
    const antiWithPsychic = todayPredictions.antiWithPsychic || false;

    // Get personal day number, limit positive and negative points to 5
    const personalDayNumber = todayPredictions.number || 0;

    //Points to show
    let predictionPoints;
    let shortDesc;
    if (antiWithPsychic) {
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
                {!predictionPoints.length > 0 ? (   
                    <>
                        {predictionPoints.map((point, index) => (
                            <View key={index} style={{flexDirection: 'row',alignItems: 'center',paddingHorizontal: 10,}}>
                                <Icon type="Entypo" name="check" size={20} color={Colors.textGreen600} style={{ marginRight: 10 }}/>
                                <Para text={point} />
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
                
            {/* <View>
                <Text style={{ fontSize: scale(16), textAlign: 'center', marginBottom: verticalScale(20), fontWeight: 500, color: Colors.secondary }}>
                    {formate}
                </Text>
                <View style={{ elevation: 2, backgroundColor: 'white', padding: moderateScale(15), borderRadius: moderateScale(10) }}>
                    <H2 text="Your Personal Day Number" style={{ textAlign: 'center' }} />
                    <Circle num={personalDayNumber} />
                    <Para text={shortDesc} />
                </View>
            </View>

            <View style={{ marginTop: moderateScale(20) }}>
                <View style={{ elevation: 2, backgroundColor: 'white', padding: moderateScale(15), borderRadius: moderateScale(10) }}>
                    <H2 text="Today's Predictions" />
                    {predictionPoints.length > 0 ? (
                        <FlatList
                            data={predictionPoints}
                            keyExtractor={(_, index) => index.toString()}
                            renderItem={({ item }) => (
                                <View style={{ flexDirection: 'row', alignItems: 'baseline', flexWrap: 'wrap' }}>
                                    <Text style={{ color: "green", fontWeight: '900', fontSize: 20 }}>✓</Text>
                                    <View style={{ flex: 1, marginLeft: moderateScale(10) }}>
                                        <Para text={item} />
                                    </View>
                                </View>
                            )}
                            ItemSeparatorComponent={() => <View style={{ height: moderateScale(0) }} />}
                        />
                    ) : (
                        <View style={{ elevation: 2, backgroundColor: 'white', padding: moderateScale(15), borderRadius: moderateScale(10) }}>
                            <Text style={{ textAlign: 'center' }}>ℹ️</Text>
                            <Para text="Positive predictions will appear here once your profile is complete." />
                        </View>
                    )}
                </View>
            </View> */}
        </Wrapper>
    )
}

export default TodayPrediction
const styles =StyleSheet.create({
       circleBox: { alignItems: "center" },
})