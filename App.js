import React, { useEffect } from 'react';
import SplashScreen from 'react-native-splash-screen';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Stack from './src/navigations/Stack';
import { NavigationContainer } from '@react-navigation/native';
import { Provider } from 'react-redux';
import store, { persistor } from './src/store';
import { AuthProvider } from './src/functions/AuthContext';
import { SocketProvider } from './src/socket/SocketProvider';
import { PersistGate } from 'redux-persist/integration/react';
import { Linking } from 'react-native';
import Toast from 'react-native-toast-message';

export default function App() {
  // useEffect(() => {
  //   setTimeout(() => {
  //     SplashScreen.hide();
  //   }, 3000);
  // }, []);
   useEffect(() => {
    const timer = setTimeout(() => SplashScreen.hide(),100);
    return () => clearTimeout(timer);
  }, []);
  //  const linking = {
  //       prefixes: ['https://uat5.jcchaudhry.com/app'], // scheme you'll define in Android/iOS
  //       // prefixes: ['http://localhost:5173/app'], // scheme you'll define in Android/iOS
  //       config: {
  //           screens: {
  //               MyBookingScreen: 'ReportPay/:ReportPay',
  //           },
  //       },
  //   };

  const linking = {
    prefixes: ['https://uat5.jcchaudhry.com/app'],

    config: {
      screens: {
        ReportPay: {
          path: "report-payment",
        },
      },
    },
  };

  return (
    <GestureHandlerRootView>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
        <SocketProvider>
        <AuthProvider>
          <NavigationContainer linking={linking}>
            <Stack />
          </NavigationContainer>
          <Toast />
        </AuthProvider>
        </SocketProvider>
        </PersistGate>
      </Provider>
    </GestureHandlerRootView>
  );
}
