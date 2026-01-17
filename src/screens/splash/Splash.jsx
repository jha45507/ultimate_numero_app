import React, { useEffect } from 'react';
import { Image, StyleSheet, Dimensions, StatusBar, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const logoGif = require('../../../assets/gif/GIF.gif');

const SplashScreen = ({ navigation }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Login');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <SafeAreaView style={styles.container}>
      {/* ✅ Status Bar Black */}
      <StatusBar
        backgroundColor="black" // Android
        barStyle="light-content" // iOS & Android
        translucent={false}
      />

      {/* ✅ Full Screen GIF */}
      <Image source={logoGif} style={styles.image} resizeMode="contain" />
    </SafeAreaView>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  image: {
    width: width,
    height: '100%',
  },
});
