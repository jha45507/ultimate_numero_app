import { FlatList, Text, View } from 'react-native'
import React from 'react'
import Wrapper from '../Wrapper'
import { selectUser } from '../../store/userSlice';
import { useSelector } from 'react-redux';
import { selectNumeroInsights } from '../../store/numeroInsightsSlice';
import Icon from '../../common/icons';
import { moderateScale, scale } from 'react-native-size-matters';
import { Colors } from '../../common/color';
import { Circle, Number } from '../../common/input';
import { H2, Para } from '../../common/TestTag';
import { formatDate } from '../../utils/dateCalculationFunction';

const Knowabout = () => {
    const insights = useSelector(selectNumeroInsights);
    const user = useSelector(selectUser);
    const nameNumber = user?.userDetails?.nameNumber;
    const psychicNumber = user?.userDetails?.psychicNumber;
    const destinyNumber = user?.userDetails?.destinyNumber;
    const psychicNumberCharacteristics = insights?.psychicCharacteristics || {};
    const rulingPlanets = insights?.rulingPlanets || {};

    // Hardcoded example data for demonstration
    const vitalNumbers = {
        psychicNumber: insights?.psychicNumber || 1,
        destinyNumber: insights?.destinyNumber || 4,
        nameNumberChaldean: nameNumber || 5,
        nameNumberPythagorean: 6,
    };

    return (
        <Wrapper>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{ backgroundColor: Colors.primary, padding: moderateScale(10), borderRadius: moderateScale(25) }}>
                        <Icon color={Colors.secondary} name="user-large" size={scale(20)} style="" type="FontAwesome6" />
                    </View>
                    <View style={{ marginLeft: moderateScale(10) }}>
                        <Text style={{ fontSize: scale(12), fontWeight: 500, color: Colors.text }}>Full Name</Text>
                        <Text style={{ fontSize: scale(14), fontWeight: 'bold', color: Colors.heading }}>{user?.fullName}</Text>
                    </View>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{ backgroundColor: Colors.primary, padding: moderateScale(10), borderRadius: moderateScale(25) }}>
                        <Icon color={Colors.secondary} name="calendar" size={scale(20)} style="" type="Ionicons" />
                    </View>
                    <View style={{ marginLeft: moderateScale(10) }}>
                        <Text style={{ fontSize: scale(12), fontWeight: 500, color: Colors.text }}>Date of Birth</Text>
                        <Text style={{ fontSize: scale(14), fontWeight: 'bold', color: Colors.heading }}>{formatDate(user?.userDetails?.dob)}</Text>
                    </View>
                </View>
            </View>

            <View style={{ elevation: 2, backgroundColor: 'white', padding: moderateScale(15), borderRadius: moderateScale(10), marginTop: moderateScale(20) }}>
                <H2 text="Psychic Number" style={{ textAlign: 'center' }} />

                <Para text="Psychic Number is Single Number of date of birth of a person. Psychic Number is responsible for our day to day activities and short-term planning such as Going for Meeting, Starting Business for Short Duration, Taking home on rent for few years, etc. Psychic number is also known as Mulank Number or Birth Date Number. If the Date of Birth number is compound number i.e. made up of 2 digits then to find Psychic Number we add up these numbers and reduce into single digit, except 11 & 22 number which are considered as Master Numbers and are not reduced to single digit." />

                <Circle num={psychicNumber} />

                <Text
                    style={{
                        fontSize: scale(14),
                        fontWeight: 400,
                        marginVertical: moderateScale(10),
                        color: Colors.text,
                        lineHeight: 25,
                        textAlign: 'justify',
                    }}
                >
                    Your psychic number is{' '}
                    <Text style={{ fontWeight: 'bold' }}>{psychicNumber}</Text>
                    , which is ruled by{' '}
                    <Text style={{ fontWeight: 'bold' }}>{rulingPlanets[psychicNumber]?.name}</Text>
                    .
                </Text>

                <Para text={rulingPlanets[destinyNumber]?.description} />
            </View>

            <View style={{ elevation: 2, backgroundColor: 'white', padding: moderateScale(15), borderRadius: moderateScale(10), marginTop: moderateScale(20) }}>
                <H2 text="Destiny Number/Life Path Number" style={{ textAlign: 'center' }} />

                <Para text="Destiny Number is sum total of single number of Date number, Month Number & Year Number. Destiny Number is responsible for long term planning, such as Marriage, Buying a Home, Starting a Business for long term, etc. Destiny Number is also known as Conductor Number or Bhagyank number or Life Path Number of a  person. Your moral strength, your innate characteristics, and your predominating states of mind are revealed in the Destiny Number. Destiny does not always work the way one wants. Because destiny is more powerful after the age of thirty-five, one has to start compromising what one wants to have and achieve." />

                <Circle num={destinyNumber} />

                <Text
                    style={{
                        fontSize: scale(14),
                        fontWeight: 400,
                        marginVertical: moderateScale(10),
                        color: Colors.text,
                        lineHeight: 25,
                        textAlign: 'justify',
                    }}
                >
                    Your destiny number is{' '}
                    <Text style={{ fontWeight: 'bold' }}>{destinyNumber}</Text>
                    , which is ruled by{' '}
                    <Text style={{ fontWeight: 'bold' }}>{rulingPlanets[destinyNumber]?.name}</Text>
                    .
                </Text>

                <Para text={rulingPlanets[destinyNumber]?.description} />
            </View>

            <View style={{ elevation: 2, backgroundColor: 'white', padding: moderateScale(15), borderRadius: moderateScale(10), marginTop: moderateScale(20) }}>
                <H2 text="Relationship Between Your Psychic Number and Destiny Number" style={{ textAlign: 'center' }} />
                <Para text={insights?.remarkForDOBRelationship} />
            </View>

            <View style={{ elevation: 2, backgroundColor: 'white', padding: moderateScale(15), borderRadius: moderateScale(10), marginTop: moderateScale(20) }}>
                <H2 text="Your Strengths" />
                {psychicNumberCharacteristics?.psychicStrength?.length > 0 ? (
                    <FlatList
                        data={psychicNumberCharacteristics.psychicStrength}
                        keyExtractor={(_, index) => index.toString()}
                        renderItem={({ item }) => (
                            <View style={{ flexDirection: 'row', alignItems: 'baseline', marginBottom: moderateScale(5), flexWrap: 'wrap' }}>
                                <Text style={{ color: "green", fontWeight: '900', fontSize: 20 }}>✓</Text>
                                <View style={{ flex: 1, marginLeft: moderateScale(10) }}>
                                    <Para text={item} />
                                </View>
                            </View>
                        )}
                    />
                ) : (
                    <View style={{ marginTop: moderateScale(10) }}>
                        <Text style={{ textAlign: 'center' }}>ℹ️</Text>
                        <Para text="No characteristics available for your Psychic Number." />
                    </View>
                )}
            </View>

            <View style={{ elevation: 2, backgroundColor: 'white', padding: moderateScale(15), borderRadius: moderateScale(10), marginTop: moderateScale(20) }}>
                <H2 text="Areas to Work On" />
                {psychicNumberCharacteristics?.psychicAreaToFocus?.length > 0 ? (
                    <FlatList
                        data={psychicNumberCharacteristics.psychicAreaToFocus}
                        keyExtractor={(_, index) => index.toString()}
                        renderItem={({ item }) => (
                            <View style={{ flexDirection: 'row', alignItems: 'baseline', marginBottom: moderateScale(5), flexWrap: 'wrap' }}>
                                <Text style={{ color: "green", fontWeight: '900', fontSize: 20 }}>✓</Text>
                                <View style={{ flex: 1, marginLeft: moderateScale(10) }}>
                                    <Para text={item} />
                                </View>
                            </View>
                        )}
                    />
                ) : (
                    <View style={{ marginTop: moderateScale(10) }}>
                        <Text style={{ textAlign: 'center' }}>ℹ️</Text>
                        <Para text="No characteristics available for your Psychic Number." />
                    </View>
                )}
            </View>
        </Wrapper>
    )
}

export default Knowabout