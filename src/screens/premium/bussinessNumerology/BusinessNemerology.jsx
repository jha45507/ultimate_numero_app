import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Wrapper from '../../Wrapper'
import { PremiumText } from '../../../common/input'
import Icon from '../../../common/icons'
import { moderateScale, ms } from 'react-native-size-matters'
import { H2, Para } from '../../../common/TestTag'
import { inPartnership, singlePerson } from '../../../common/images'

const BusinessNemerology = ({ navigation }) => {
    return (
        <Wrapper>
            <PremiumText text="Choose your business structure to get personalized numerological guidance." />
            <View style={{ alignItems: 'center', padding: ms(20) }}>
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => navigation.navigate('Single')}
                    style={{ backgroundColor: 'white', elevation: 4, borderRadius: ms(10), padding: ms(20) }}
                >
                    {/* <View style={{ margin: 'auto', backgroundColor: 'lightblue', width: 75, height: 75, borderRadius: ms(50) }}>
                        <Icon color='blue' name="user-alt" size={ms(30)} type="FontAwesome5" style={{ margin: 'auto' }} />
                    </View> */}
                    <Image source={singlePerson} style={{ width: moderateScale(55), height: moderateScale(55),alignSelf:'center' }}/>
                    <H2 text="Single Person" style={{ marginTop: ms(15), textAlign: 'center' }} />
                    <Para style={{textAlign:'center'}} text="Individual business ownership with sole decision-making authority" />
                </TouchableOpacity>

                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => navigation.navigate('Partners')}
                    style={{ backgroundColor: 'white', elevation: 4, borderRadius: ms(10), padding: ms(20), marginTop: ms(35) }}
                >
                    {/* <View style={{ margin: 'auto', backgroundColor: 'lightblue', width: 75, height: 75, borderRadius: ms(50) }}>
                        <Icon color='blue' name="users" size={ms(30)} type="FontAwesome" style={{ margin: 'auto' }} />
                    </View> */}
                    <Image source={inPartnership} style={{ width: moderateScale(55), height: moderateScale(55),alignSelf:'center' }}/>
                    <H2 text="In Partnership" style={{ marginTop: ms(15), textAlign: 'center' }} />
                    <Para style={{textAlign:'center'}} text="Business with multiple partners sharing responsibilities and decision" />
                </TouchableOpacity>
            </View>
        </Wrapper>
    )
}

export default BusinessNemerology

const styles = StyleSheet.create({})