import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Wrapper from '../../Wrapper'
import { Button, PremiumText, Square } from '../../../common/input'
import { brandName, buisnessLogoColor, businessAddress, career, days, hiring, house, month, start, time, user } from '../../../common/images'
import CommonBox from '../../../common/commonBox'
import { Para } from '../../../common/TestTag'
import { moderateScale, ms, scale } from 'react-native-size-matters'

const Single = ({ navigation }) => {
    return (
        <Wrapper>
            <PremiumText text="Optimize your individual business with numerological insights." />
            <View style={{ flexWrap: 'wrap', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Square
                    onPress={() => navigation.navigate("BrandName")}
                    source={brandName}
                    text="Brand Name Compatibility"
                />
                <Square
                    onPress={() => navigation.navigate("Address")}
                    source={businessAddress}
                    text="Business Address"
                />
                <Square
                    onPress={() => navigation.navigate("LauchDate")}
                    source={time}
                    text="Launch Date"
                />
                <Square
                    onPress={() => navigation.navigate("LogoColor")}
                    source={buisnessLogoColor}
                    text="Logo Color"
                />
                <Square
                    onPress={() => navigation.navigate("Hiring")}
                    source={hiring}
                    text="Hiring"
                />
            </View>
            <CommonBox backgroundColor='#faf5ff' borderColor="#c084fc">
                <Para style={{textAlign:"center",fontSize: scale(13),marginVertical: moderateScale(0),}} text={`Need a complete business numerology report?`}/>
                <Para style={{textAlign:"center",marginVertical: moderateScale(10),}}  text={`Get expert insights on brand name, launch timing, partnerships & financial prospects for your business.`}/>
                <Button containerStyle={{marginTop: ms(10),}} text="Get Business Report" onPress={() => navigation.navigate('Drawer', { screen: 'Tabs', params: { screen: 'NumerologyReports' } })}/>
            </CommonBox>
        </Wrapper>
    )
}

export default Single

const styles = StyleSheet.create({})