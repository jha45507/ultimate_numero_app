import React, { useContext } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from '../screens/user/Login';
import Drawer from './Drawer';
import { useSelector } from 'react-redux';
import { selectIsAuthenticated } from '../store/userSlice';
import TodayPrediction from '../screens/free/TodayPrediction';
import MonthlyPrediction from '../screens/free/MonthlyPrediction';
import YearlyPrediction from '../screens/free/YearlyPrediction';
import { AuthContext } from '../functions/AuthContext';
import NameCompatibility from '../screens/free/NameCompatibility';
import LuckyColor from '../screens/free/LuckyColor';
import Knowabout from '../screens/free/Knowabout';
import LuckyNumber from '../screens/free/LuckyNumber';
import LoshuGrid from '../screens/free/LoshuGrid';
import AboutGrid from '../screens/free/loshugridComponents/AboutGrid';
import Karmic from '../screens/free/Karmic';
import Adhar from '../screens/free/Adhar';
import Passport from '../screens/free/Passport';
import Driving from '../screens/free/Driving';
import { fs } from '../common/fontSize';

const StackNavigation = createNativeStackNavigator();

const Stack = () => {
  const { isLoggedIn } = useContext(AuthContext);
  const isLoggedInWithUser = useSelector(selectIsAuthenticated);

  if (isLoggedInWithUser === null && isLoggedIn === undefined) return null;

  return (
    <StackNavigation.Navigator
      screenOptions={{
        headerTitleStyle: { fontSize: fs.sl },  // custom font size
      }}
    >
      {isLoggedIn && isLoggedInWithUser ? (
        <>
          <StackNavigation.Screen
            name="Drawer"
            component={Drawer}
            options={{ headerShown: false }}
          />

          <StackNavigation.Screen
            options={{ title: "Today's Prediction" }}
            name="TodayPrediction"
            component={TodayPrediction}
          />
          <StackNavigation.Screen
            options={{ title: 'Monthly Prediction' }}
            name="MonthlyPrediction"
            component={MonthlyPrediction}
          />

          <StackNavigation.Screen
            options={{ title: 'Yearly Prediction' }}
            name="YearlyPrediction"
            component={YearlyPrediction}
          />

          <StackNavigation.Screen
            options={{ title: 'Name Comaptibility' }}
            name="NameComaptibility"
            component={NameCompatibility}
          />

          <StackNavigation.Screen
            options={{ title: 'Lucky Colors' }}
            name="LuckyColor"
            component={LuckyColor}
          />

          <StackNavigation.Screen
            options={{ title: 'About yourself' }}
            name="Knowabout"
            component={Knowabout}
          />

          <StackNavigation.Screen
            options={{ title: 'Lucky Number' }}
            name="LuckyNumber"
            component={LuckyNumber}
          />
          <StackNavigation.Screen
            options={{ title: 'Lo Shu Grid' }}
            name="LoshuGrid"
            component={LoshuGrid}
          />

          <StackNavigation.Screen
            options={{ title: 'About Lo Shu Grid' }}
            name="AboutGrid"
            component={AboutGrid}
          />

          <StackNavigation.Screen
            options={{ title: 'Karmic Dept' }}
            name="Karmic"
            component={Karmic}
          />

          <StackNavigation.Screen
            options={{ title: 'Adhaar Number Analysis' }}
            name="Adhar"
            component={Adhar}
          />

          <StackNavigation.Screen
            options={{ title: 'Passport Number Analysis' }}
            name="Passport"
            component={Passport}
          />

          <StackNavigation.Screen
            options={{ title: 'Driving Number Analysis' }}
            name="Driving"
            component={Driving}
          />
        </>
      ) : (
        <StackNavigation.Screen
          name="Login"
          component={Login}
          options={{ headerShown: false }}
        />
      )}
    </StackNavigation.Navigator>
  );
};

export default Stack;