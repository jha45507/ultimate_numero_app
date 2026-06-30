import React from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  View,
  KeyboardAvoidingView,
  Platform,
  RefreshControl,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {ScrollView} from 'react-native-gesture-handler';
import {ms} from 'react-native-size-matters';
import { BannerImage } from '../common/images';
import { Banner } from '../common/input';
// import {Banner} from '../common/Tags';

const NewWrap = ({children, heading, indipent, onRefresh, refreshing}) => {
  const insets = useSafeAreaInsets();

  return (
    <SafeAreaView
      style={[styles.safeArea, {paddingBottom: Math.max(insets.bottom, 16)}]}
      edges={['top', 'left', 'right', 'bottom']}>
      <StatusBar
        backgroundColor="black"
        barStyle="light-content"
        hidden={false}
        animated={true}
      />

      <KeyboardAvoidingView
        style={{flex: 1}}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : -20}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
          refreshControl={
             onRefresh ? ( <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />) : null
            // <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }>
          {!indipent && <Banner source={BannerImage} text={heading} />}

          <View style={indipent ? styles.innerView1 : styles.innerView}>
            {children}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: 'white',
  },
  scrollContent: {
    flexGrow: 1,
    backgroundColor: 'white',
  },
  innerView: {
    paddingVertical: ms(20),
    paddingHorizontal: ms(15),
    flex: 1,
    backgroundColor: 'white',
  },
  innerView1: {
    flex: 1,
    backgroundColor: 'white',
  },
});

export default NewWrap;
