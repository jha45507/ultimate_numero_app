import React, { useContext, useEffect } from 'react';
import { StyleSheet, Dimensions, StatusBar, View } from 'react-native';
import FastImage from 'react-native-fast-image';
import { SafeAreaView } from 'react-native-safe-area-context';
import { selectIsAuthenticated } from '../../store/userSlice';
import { AuthContext } from '../../functions/AuthContext';
import { useSelector } from 'react-redux';

const { width, height } = Dimensions.get('window');

const logoGif = require('../../../assets/gif/GIF.gif');

const SplashScreen = ({ navigation }) => {
  // const isLoggedInWithUser = useSelector(selectIsAuthenticated);
  // const { isLoggedIn } = useContext(AuthContext);
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Login');
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        backgroundColor="black"
        barStyle="light-content"
        translucent={false}
      />

      <FastImage
        source={logoGif}
        style={styles.image}
        resizeMode={FastImage.resizeMode.contain}
      />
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
    width,
   height: '100%',
  },
});
