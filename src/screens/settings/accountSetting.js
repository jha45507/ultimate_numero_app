import React, { useState } from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { moderateScale, ms, scale, verticalScale } from 'react-native-size-matters'
import Wrapper from '../Wrapper'
import { H2, Para } from '../../common/TestTag'
import { Colors } from '../../common/color'
import CommonBox from '../../common/commonBox'
import Icon from '../../common/icons'
import GradientButton from '../../common/gradientBtn'

const AccountSetting = ({navigation}) => {
    const handleAccessProfile = () => {
        navigation.navigate('Drawer', {
            screen: 'Tabs',
            params: {
            screen: 'ProfileScreen',
            },
        });
        };
    return (
        <Wrapper>
            <H2 text={"Account Settings"} style={{color:Colors.labelColor,textAlign:'left'}}/>
            <Para text={"Manage your personal information and account preferences"}/>
             {/* Current Plan Card */}
            <CommonBox heading="Account Information">
                <Para style={{marginVertical: moderateScale(5),}} text={`Update your personal details, contact information, and preferences`}/>
              

                <View style={styles.column}>
                    <Text style={styles.label}>Profile Management</Text>
                    <Text style={styles.value}>Edit your name, bio, and profile picture</Text>
                </View>
                <View style={styles.column}>
                    <Text style={styles.label}>Contact Information</Text>
                    <Text style={styles.value}>Update email, phone number, and address</Text>
                </View>
                <View style={styles.column}>
                    <Text style={styles.label}>Birth Details</Text>
                    <Text style={styles.value}>Manage date of birth and location for accurate calculations</Text>
                </View>
                 <View style={styles.column}>
                    <Text style={styles.label}>Preferences</Text>
                    <Text style={styles.value}>Set language, timezone, and display preferences</Text>
                </View>
                <GradientButton style={{marginBottom:0,marginTop:ms(20)}} width="100%" icon={{ type: 'FontAwesome', name: 'pencil', }} size={15} text={"EDIT PROFILE"} onPress={handleAccessProfile}/>
            </CommonBox>

        </Wrapper>
    )
}

export default AccountSetting
const styles =StyleSheet.create({
    circleBox: { alignItems: "center" },
    column: {
    flexDirection: 'column',
    //justifyContent: 'space-between',
    //alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f1f1',
  },
  label: {
    fontSize: 13,
    fontWeight: '500',
    color: '#6b7280', // gray-600
  },
  value: {
    fontSize: 12,
    fontWeight: '400',
    color: Colors.text,
  },
})