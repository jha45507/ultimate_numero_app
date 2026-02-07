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

export default function App() {
  // useEffect(() => {
  //   setTimeout(() => {
  //     SplashScreen.hide();
  //   }, 3000);
  // }, []);
   useEffect(() => {
    const timer = setTimeout(() => SplashScreen.hide(), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <GestureHandlerRootView>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
        <SocketProvider>
        <AuthProvider>
          <NavigationContainer>
            <Stack />
          </NavigationContainer>
        </AuthProvider>
        </SocketProvider>
        </PersistGate>
      </Provider>
    </GestureHandlerRootView>
  );
}
