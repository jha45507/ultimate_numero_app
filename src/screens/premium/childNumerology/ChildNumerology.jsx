import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Wrapper from '../../Wrapper'
import { Information } from '../../../common/UsingChaldeanSystemDisclaimer'
import { moderateScale, ms } from 'react-native-size-matters'
import { fs } from '../../../common/fontSize'
import { Colors } from '../../../common/color'
import { career, child, dates, days, name, numbers, relationship, user } from '../../../common/images'
import { Para } from '../../../common/TestTag'
import { PremiumText, Square } from '../../../common/input'
import LinearGradient from 'react-native-linear-gradient'

const ChildNumerology = ({ navigation }) => {
    return (
        <Wrapper>
            <PremiumText text="Explore your child's bright future through numbers! Your child's name and birth date reveal their hidden talents. Give your child the best start in life with the Ultimate Numerology App." />
            {/* Know Child Lucky Name */}
            <View style={{ flexWrap: 'wrap', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Square
                    onPress={() => navigation.navigate("DateOfBirth")}
                    source={child}
                    text="Find Lucky Date of Birth"
                />
                <Square
                    onPress={() => navigation.navigate("Alphabets")}
                    source={dates}
                    text="Lucky Alphabets"
                />
                <Square
                    onPress={() => navigation.navigate("ChildLuckyName")}
                    source={relationship}
                    text="Name Suggestion"
                />
                <Square
                    onPress={() => navigation.navigate("NameCorrectionChild")}
                    source={name}
                    text="Name Correction"
                />
                <Square
                    onPress={() => navigation.navigate("CareerGuidance")}
                    source={career}
                    text="Career Guidance"
                />
            </View>
        </Wrapper>
    )
}

export default ChildNumerology

const styles = StyleSheet.create({})