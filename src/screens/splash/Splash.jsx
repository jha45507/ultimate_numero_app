// import React, { useEffect } from 'react';
// import {Image, StyleSheet, Dimensions } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';

// const { width, height } = Dimensions.get('window');

// //const splashImg = require('../../../assets/images/png/screen_image.png');
// const logoGif = require('../../../assets/gif/GIF.gif');

// const SplashScreen = ({ navigation }) => {
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       navigation.replace('Login');
//     }, 90000);
//     return () => clearTimeout(timer);
//   }, [navigation]);

//   return (
//     <SafeAreaView style={styles.container}>
//       <Image
//         source={logoGif}
//         style={styles.image}
//         resizeMode="contain"
//       />
//     </SafeAreaView>
//   );
// };

// export default SplashScreen;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: 'red',
//   },
//   image: {
//     width: width,
//     height: '100%',
//   },
// });

import React, { useEffect } from 'react';
import {
  Image,
  StyleSheet,
  Dimensions,
  StatusBar,
  View,
} from 'react-native';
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
        backgroundColor="black"   // Android
        barStyle="light-content"  // iOS & Android
        translucent={false}
      />

      {/* ✅ Full Screen GIF */}
      <Image
        source={logoGif}
        style={styles.image}
        resizeMode="contain" // 🔥 FULL SCREEN (no white space)
        //resizeMethod='stretch'
      />
    </SafeAreaView>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black', // important for status bar & loading
  },
  image: {
    width: width,
    height: '100%',
  },
});


// import React, { useEffect, useRef } from 'react';
// import {
//   Image,
//   StyleSheet,
//   Dimensions,
//   Animated,
//   View,
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';

// const { width, height } = Dimensions.get('window');

// const splashImg = require('../../../assets/images/png/splashImg.png');
// const logoImg = require('../../../assets/images/png/logoImg.png');

// const SplashScreen = ({ navigation }) => {
//   // 🔹 Animation refs
//   const fadeAnim = useRef(new Animated.Value(0)).current;
//   const scaleAnim = useRef(new Animated.Value(0.1)).current;

//   useEffect(() => {
//   Animated.parallel([
//     Animated.timing(fadeAnim, {
//       toValue: 1,
//       duration: 1500,
//       useNativeDriver: true,
//     }),
//     Animated.spring(scaleAnim, {
//       toValue: 1,
//       friction: 5,
//       useNativeDriver: true,
//     }),
//   ]).start();

//     // 🔹 Navigate after splash
//     const timer = setTimeout(() => {
//       navigation.replace('Login');
//     }, 50000);

//     return () => clearTimeout(timer);
//   }, [navigation]);

//   return (
//     <SafeAreaView style={styles.container}>
//       {/* 🔹 Top 40% Logo */}
//       <Animated.View
//         style={[
//           styles.logoContainer,
//           {
//             opacity: fadeAnim,
//             transform: [{ scale: scaleAnim }],
//           },
//         ]}
//       >
//         <Image
//           source={logoImg}
//           style={styles.logo}
//           resizeMode="contain"
//         />
//       </Animated.View>

//       {/* 🔹 Bottom 60% Image (No Stretch) */}
//       <View style={styles.splashContainer}>
//         <Image
//           source={splashImg}
//           style={styles.splashImage}
//           resizeMode="contain"
//         />
//       </View>
//     </SafeAreaView>
//   );
// };

// export default SplashScreen;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#FFFFFF',
//   },

//   // 🔹 Top 40%
//   logoContainer: {
//     flex: 0.4,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   logo: {
//     width: width * 0.35,
//     height: width * 0.35,
//   },

//   // 🔹 Bottom 60%
//   splashContainer: {
//     flex: 0.6,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   splashImage: {
//     width: '100%',
//     height: '100%',
//   },
// });
