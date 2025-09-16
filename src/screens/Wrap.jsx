// Wrap.js - Enhanced with refresh control support
import React from 'react';
import { KeyboardAvoidingView, Platform, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../common/color';
import { UserScreenImage, UserScreenImage1 } from '../common/input';
import { bg1, profile } from '../common/images';
import { StatusBar } from 'react-native';
import { Styles } from '../styles/styles';
import { ms } from 'react-native-size-matters';

const Wrap = ({ children, heading, refreshControl }) => {
  return (
    <SafeAreaProvider>
      <SafeAreaView
        style={Styles.safeArea}
        edges={['top', 'left', 'right', 'bottom']}
      >
        <StatusBar
          translucent={false}
          backgroundColor={Colors.primary || '#000'}
          barStyle="light-content"
          hidden={false}
          animated={true}
        />
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : -ms(20)}
          style={Styles.keyboardView}
        >
          <ScrollView
            contentContainerStyle={Styles.scrollContainer}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            refreshControl={refreshControl}
          >

            <UserScreenImage source={bg1} />
            <UserScreenImage1 source={profile} text={heading} />
            <View style={Styles.innerView}>{children}</View>

          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default Wrap;
