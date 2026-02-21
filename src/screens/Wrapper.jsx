import { Image, KeyboardAvoidingView, Platform, RefreshControl, StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import { ScrollView } from 'react-native-gesture-handler'
import { moderateScale, ms, verticalScale } from 'react-native-size-matters'
import { bg1 } from '../common/images'
import { Colors } from '../common/color'

const Wrapper = ({ children, refreshing, onRefresh,backgroundColor= "ghostwhite" }) => {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={[styles.safeArea, { backgroundColor }]} edges={['top', 'left', 'right', 'bottom']}>
        <StatusBar
          translucent={false}
          backgroundColor={Colors.primary || '#000'}
          barStyle="light-content"
          hidden={false}
          animated={true}
        />
        {/* <StatusBar translucent backgroundColor="transparent" barStyle="light-content" /> */}
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={verticalScale(-20)}
          style={{ flex: 1 }}
        >
        {/* <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0} // ✅ positive offset only
        > */}
          <ScrollView
            refreshControl={
              onRefresh ? (
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
              ) : null
            }
            keyboardShouldPersistTaps="handled"   // ✅ important
            showsVerticalScrollIndicator={false}
            //bounces={false}
            //overScrollMode="never"
            contentContainerStyle={styles.scrollContainer}
          >
          {/* <ScrollView
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            contentContainerStyle={styles.scrollContainer}
          > */}
            {/* <Image
              source={bg1}
              resizeMode="contain"
              style={{ width: '100%', height: verticalScale(175), marginTop: verticalScale(-50) }}
            /> */}
            <View style={{ paddingHorizontal: moderateScale(15), marginTop: ms(20) }}>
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
    // backgroundColor: "ghostwhite",
  },
  scrollContainer: {
    flexGrow: 1,
    paddingBottom: verticalScale(120),
  },
  innerView: {
    paddingHorizontal: 20,
  },
})