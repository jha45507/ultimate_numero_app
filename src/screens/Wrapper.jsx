import { Image, KeyboardAvoidingView, Platform, StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import { ScrollView } from 'react-native-gesture-handler'
import { moderateScale, verticalScale } from 'react-native-size-matters'
import { bg1 } from '../common/images'
import { Colors } from '../common/color'

const Wrapper = ({ children }) => {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right', 'bottom']}>
        <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={verticalScale(-20)}
          style={{ flex: 1 }}
        >
          <ScrollView contentContainerStyle={styles.scrollContainer}>
            <Image
              source={bg1}
              resizeMode="contain"
              style={{ width: '100%', height: verticalScale(175), marginTop: verticalScale(-50) }}
            />
            <View style={{ paddingHorizontal: moderateScale(15) }}>
              {children}
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

export default Wrapper

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingBottom: verticalScale(30),
  },
  innerView: {
    paddingHorizontal: 20,
  },
})