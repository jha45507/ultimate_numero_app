import React from 'react'
import { KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { scale, verticalScale } from 'react-native-size-matters';
import { Colors } from '../common/color';
import { UserScreenImage, UserScreenImage1 } from '../common/input';
import { bg1, profile } from '../common/images';
import { StatusBar } from 'react-native';

const Wrap = ({ children, heading }) => {
    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right', 'bottom']}>
                <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    keyboardVerticalOffset={verticalScale(-20)}
                >
                    <ScrollView contentContainerStyle={styles.scrollContainer}>
                        <UserScreenImage source={bg1} />
                        <UserScreenImage1 source={profile} text={heading} />
                        <View style={styles.innerView}>
                            {children}
                        </View>
                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </SafeAreaProvider>
    )
}

export default Wrap

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    scrollContainer: {
        flexGrow: 1,
        paddingBottom: verticalScale(30),
    },
    container: {
        paddingHorizontal: scale(20),
        marginTop: verticalScale(30),
        flex: 1,
        justifyContent: 'flex-start',
    },
    innerView: {
        paddingHorizontal: 20,
        flex: 1,
    }
});