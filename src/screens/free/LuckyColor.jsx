import React from 'react';
import { View, Text } from 'react-native';
import { useSelector } from 'react-redux';
import { moderateScale, ms, scale } from 'react-native-size-matters';

import Wrapper from '../Wrapper';
import { selectNumeroInsights } from '../../store/numeroInsightsSlice';
import { H2, Para, ParaHighlight } from '../../common/TestTag';
import { Colors } from '../../common/color';
import CommonBox from '../../common/commonBox';
import Icon from '../../common/icons';

const colorMap = {
    Red: '#f44336',
    Blue: '#2196f3',
    'Light Blue': '#90caf9',
    Green: '#4caf50',
    'Light Green': '#a5d6a7',
    Yellow: '#ffeb3b',
    Orange: '#ff9800',
    Purple: '#9c27b0',
    Pink: '#f06292',
    Brown: '#8d6e63',
    White: '#f5f5f5',
    Black: '#212121',
    Gray: '#9e9e9e',
    Golden: '#ffd700',
    Silver: '#c0c0c0',
    Turquoise: '#40e0d0',
    'Light Brown': '#bcaaa4',
    Khakhi: '#bdb76b',
    'All Shades of Red': '#d32f2f',
};

const boxStyle = {
    backgroundColor: 'white',
    padding: moderateScale(15),
    borderRadius: moderateScale(10),
    elevation: 2,
    marginBottom: moderateScale(20),
    // marginTop: moderateScale(20),
};

const LuckyColor = () => {
    const insights = useSelector(selectNumeroInsights);
    const psychicNumber = insights?.psychicNumber || 0;
    const luckyColors = insights?.luckyColour || [];
    const { name: planetName } = insights?.rulingPlanets?.[psychicNumber] || {};

    return (
        <Wrapper>
            {/* Summary Card */}
            {/* Introduction */}
            <CommonBox containerStyle={{ marginTop: ms(0),paddingVertical:ms(0)}}>
                <ParaHighlight  textBefore='Based on your Psychic Number ' highlight1={psychicNumber} textAfter={` (Ruled by ${planetName}), the following colors are calibrated to enhance your productivity, decision-making, and emotional alignment.`} />
            </CommonBox>
            <CommonBox heading={"Your Lucky Colors"}>
                <Para style={{marginVertical: moderateScale(0),}} text={`Lucky colors are specific to your numerological profile and can enhance your energy vibration.These colors resonate with your personal frequency and can attract positive energies when used in your daily life.`}/>
                 <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: moderateScale(20) }}>
                    {luckyColors.length > 0 ? (
                        luckyColors.map((color, index) => {
                            const bgColor = colorMap[color] || color.toLowerCase();
                            return (
                                <View key={index} style={{ alignItems: 'center', marginRight: moderateScale(15),}}>
                                    <View
                                        style={{
                                            width: moderateScale(64),
                                            height: moderateScale(64),
                                            borderRadius: moderateScale(32),
                                            backgroundColor: bgColor,
                                            shadowColor: '#000',
                                            shadowOffset: { width: 0, height: 2 },
                                            shadowOpacity: 0.2,
                                            shadowRadius: 3,
                                            elevation: 4,
                                            marginBottom: moderateScale(10),
                                        }}
                                    />
                                    <Para style={{marginVertical: moderateScale(0),textAlign:'center'}} text={color} />
                                </View>
                            );
                        })
                    ) : (
                        <Para style={{marginVertical: moderateScale(0),fontSize:ms(14)}} text={`No lucky colors available`} />
                    )}
                </View>
            </CommonBox>
            
            {/* Tips Card */}
            <CommonBox heading={'How to Maximize Impact'}>
                        {['Align key activities with your lucky days.','Wear or carry your power colours during crucial engagements.','Avoid conflicting colours/days when clarity and confidence matter most.',].map((tip, index) => (
                            <View key={index} style={{flexDirection: 'row',alignItems: 'center',paddingHorizontal: 0,width:'90%'}}>
                                <Icon type="Entypo" name="check" size={20} color={Colors.textGreen600} style={{ marginRight: 10 }}/>
                                <Para text={tip} />
                            </View>
                        ))}
            </CommonBox>
            {/* <View style={boxStyle}>
                <Text
                    style={{
                        fontSize: scale(14),
                        color: Colors.text,
                        lineHeight: 25,
                        textAlign: 'justify',
                        marginVertical: moderateScale(10),
                    }}
                >
                    Based on your Psychic Number{' '}
                    <Text style={{ fontWeight: 'bold' }}>{psychicNumber}</Text>{' '}
                    (Ruled by <Text style={{ fontWeight: 'bold' }}>{planetName}</Text>), the
                    following colors are calibrated to enhance your productivity,
                    decision-making, and emotional alignment.
                </Text>
            </View> */}

            {/* Lucky Colors Card */}
            {/* <View style={boxStyle}>
                <H2 text="Your Lucky Color" />
                <Para text="Lucky colors are specific to your numerological profile and can enhance your energy vibration. These colors resonate with your personal frequency and can attract positive energies when used in your daily life." />

                <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: moderateScale(10) }}>
                    {luckyColors.length > 0 ? (
                        luckyColors.map((color, index) => {
                            const bgColor = colorMap[color] || color.toLowerCase();
                            return (
                                <View key={index} style={{ alignItems: 'center', marginRight: moderateScale(12), marginBottom: moderateScale(12) }}>
                                    <View
                                        style={{
                                            width: moderateScale(64),
                                            height: moderateScale(64),
                                            borderRadius: moderateScale(32),
                                            backgroundColor: bgColor,
                                            shadowColor: '#000',
                                            shadowOffset: { width: 0, height: 2 },
                                            shadowOpacity: 0.2,
                                            shadowRadius: 3,
                                            elevation: 4,
                                            marginBottom: moderateScale(6),
                                        }}
                                    />
                                    <Text style={{ fontSize: moderateScale(12), fontWeight: '500', textAlign: 'center' }}>{color}</Text>
                                </View>
                            );
                        })
                    ) : (
                        <Text style={{ fontSize: scale(13), color: '#999' }}>No lucky colors available</Text>
                    )}
                </View>
            </View> */}

            {/* Tips Card */}
            {/* <View style={boxStyle}>
                <H2 text="How to Maximize Impact" />
                {[
                    'Align key activities with your lucky days.',
                    'Wear or carry your power colours during crucial engagements.',
                    'Avoid conflicting colours/days when clarity and confidence matter most.',
                ].map((tip, i) => (
                    <View key={i} style={{ flexDirection: 'row', alignItems: 'baseline', paddingRight: moderateScale(15) }}>
                        <Text style={{ color: 'green', fontWeight: '900', fontSize: 20 }}>✓</Text>
                        <Para text={tip} style={{ marginLeft: 10 }} />
                    </View>
                ))}
            </View> */}
        </Wrapper>
    );
};

export default LuckyColor;