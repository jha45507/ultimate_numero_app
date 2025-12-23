import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Wrapper from '../../Wrapper'
import { Circle,PremiumText } from '../../../common/input'
import { H1,H2,Para, } from '../../../common/TestTag'
import { fs } from '../../../common/fontSize'
import Icon from '../../../common/icons'
import { Colors } from '../../../common/color'
import { Warning,LuckyAndAvoid } from '../../../common/UsingChaldeanSystemDisclaimer'
// import Wrapper from '../../../Wrapper'
// import { Circle, PremiumText } from '../../../../common/input'
// import { H1, H2, Para, Spara, Sparac } from '../../../../common/TestTag'
import { moderateScale, ms } from 'react-native-size-matters'
// import { fs } from '../../../../common/fontSize'
// import Icon from '../../../../common/icons'
import LinearGradient from 'react-native-linear-gradient'
// import { Colors } from '../../../../common/color'
// import { LuckyAndAvoid, Warning } from '../../../../common/UsingChaldeanSystemDisclaimer'

const CareerGuidanceResult = ({ route }) => {
    let data = route.params.data
    console.log(route.params.data)
    return (
        <Wrapper>
            <PremiumText text="Based on the date of birth: 27 Sept 2025, here's Rahul 's personalized career guidance." />
            <View style={{ elevation: 4, backgroundColor: 'white', borderRadius: ms(5) }}>
                <Circle num={data?.destinyNumber} />
                <Para text="Destiny Number" style={{ textAlign: 'center' }} />
                <H1 text={data?.title} style={{ textAlign: 'center' }} />
                <Para text={`Governed by Mars`} style={{ textAlign: 'center', marginTop: -ms(10) }} />
            </View>
            <View style={{ elevation: 4, backgroundColor: 'white', borderRadius: ms(5), marginTop: ms(20), padding: ms(15) }}>
                <H2 text="Rahul's Professional Profile" />
                {data?.description?.map((ele,index) =>
                    <View key={index} style={{ flexDirection: 'row', alignItems: 'baseline' }}>
                        <Text style={{ color: 'green', fontWeight: '900', fontSize: fs.sl }}>✓</Text>
                        <View style={{ flex: 1, marginLeft: moderateScale(15) }}>
                            <Para text={ele} />
                        </View>
                    </View>
                )}
            </View>
            <View style={{ elevation: 4, backgroundColor: 'white', borderRadius: ms(5), marginTop: ms(20), padding: ms(15) }}>
                <H2 text="Recommended Career Paths for Rahul" />
                <Para text={`Based on your destiny number ${data?.destinyNumber}, these career paths will align with your natural talents and bring professional fulfillment:`} />
                {data?.careers?.map((ele,index) =>
                    <View key={index} style={{ borderRadius: ms(5) }}>
                        <LinearGradient
                            colors={["#b8ffb8ff", "#eaffeaff"]}
                            start={{ x: 1, y: 0 }}
                            end={{ x: 0, y: 1 }}
                            style={{ padding: ms(20), marginBottom: ms(25), borderColor: "#3fff69ff", borderWidth: 0.5, borderRadius: ms(5) }}
                        >
                            <View style={{ flexDirection: 'row' }}>
                                <Icon color="green" name="dot-fill" size={ms(20)} type="Octicons" />
                                <Text style={{ marginLeft: ms(15), fontSize: fs.sl, fontWeight: 500, color: "#1e6807ff" }}>{ele}</Text>
                            </View>
                            <Para text={`This career path aligns perfectly with your destiny number ${data?.destinyNumber} character`} />
                        </LinearGradient>
                    </View>
                )}
            </View>
            <Warning text={`Career guidance is based on numerological analysis of your destiny number.\n\nWhile Destiny Number provides incredible insights, these are suggestive options, not limitations. His/her unique passions, talents, and personal experiences also shape his/her ideal career. Use this as a guide to explore paths that truly ignite your child's spirit!`} />
        </Wrapper>
    )
}

export default CareerGuidanceResult

const styles = StyleSheet.create({})