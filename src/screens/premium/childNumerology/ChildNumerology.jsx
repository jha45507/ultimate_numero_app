import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Wrapper from '../../Wrapper'
import { career, child, childLuckyDob, dates, days, luckyAlphabets, luckyName, name, nameCompatibility, numbers, relationship, user } from '../../../common/images'
import { Button, PremiumText, Square } from '../../../common/input'
import { moderateScale, ms, scale } from 'react-native-size-matters'
import CommonBox from '../../../common/commonBox'
import { Para } from '../../../common/TestTag'

const ChildNumerology = ({ navigation }) => {
    return (
        <Wrapper>
            <PremiumText text="Explore your child's bright future through numbers! Your child's name and birth date reveal their hidden talents. Give your child the best start in life with the Ultimate Numerology App." />
            {/* Know Child Lucky Name */}
            <View style={{ flexWrap: 'wrap', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Square
                    onPress={() => navigation.navigate("DateOfBirth")}
                    source={childLuckyDob}
                    text="Find Lucky Date of Birth"
                />
                <Square
                    onPress={() => navigation.navigate("Alphabets")}
                    source={luckyAlphabets}
                    text="Lucky Alphabets"
                />
                <Square
                    onPress={() => navigation.navigate("ChildLuckyName")}
                    source={luckyName}
                    text="Find Lucky Name"
                />
                <Square
                    onPress={() => navigation.navigate("NameCorrectionChild")}
                    source={nameCompatibility}
                    text="Name Correction"
                />
                <Square
                    onPress={() => navigation.navigate("CareerGuidance")}
                    source={career}
                    text="Career Guidance"
                />
            </View>
            <CommonBox backgroundColor='#faf5ff' borderColor="#c084fc">
                <Para style={{textAlign:"center",fontSize: scale(13),marginVertical: moderateScale(0),}} text={`Want a comprehensive child numerology report?`}/>
                <Para style={{textAlign:"center",marginVertical: moderateScale(10),}}  text={`Get a detailed report with lucky names, career paths, and life guidance tailored for your child.`}/>
                <Button containerStyle={{marginTop: ms(10),}} text="Get Child Report" onPress={() => navigation.navigate('Drawer', { screen: 'Tabs', params: { screen: 'NumerologyReports' } })}/>
            </CommonBox>
        </Wrapper>
    )
}

export default ChildNumerology

const styles = StyleSheet.create({})