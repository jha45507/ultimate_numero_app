import React, { useEffect } from 'react';
import SplashScreen from 'react-native-splash-screen';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Stack from './src/navigations/Stack';
import { NavigationContainer } from '@react-navigation/native';
import { Provider } from 'react-redux';
import store from './src/store';
import { AuthProvider } from './src/functions/AuthContext';
import { SocketProvider } from './src/socket/SocketProvider';

export default function App() {
  useEffect(() => {
    setTimeout(() => {
      SplashScreen.hide();
    }, 3000);
  }, []);

  return (
    <GestureHandlerRootView>
      <Provider store={store}>
        <SocketProvider>
        <AuthProvider>
          <NavigationContainer>
            <Stack />
          </NavigationContainer>
        </AuthProvider>
        </SocketProvider>
      </Provider>
    </GestureHandlerRootView>
  );
}
