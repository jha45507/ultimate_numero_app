import React, { useContext } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import { createStackNavigator } from '@react-navigation/stack';
import Login from '../screens/user/Login';
import Signup from '../screens/user/Signup';
import Otp from '../screens/user/Otp';
import Drawer from './Drawer';
import { useSelector } from 'react-redux'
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

const StackNavigation = createNativeStackNavigator();

const Stack = () => {
    const { isLoggedIn } = useContext(AuthContext);
    const isLoggedInWithUser = useSelector(selectIsAuthenticated);

    if (isLoggedInWithUser === null && isLoggedIn === undefined) return null;

    return (
        <StackNavigation.Navigator>
            {isLoggedIn && isLoggedInWithUser ?
                (
                    <>
                        <StackNavigation.Screen name="Drawer" component={Drawer} options={{ headerShown: false }} />

                        <StackNavigation.Screen
                            options={{ title: "Today's Prediction" }}
                            name="TodayPrediction"
                            component={TodayPrediction}
                        />
                        <StackNavigation.Screen
                            options={{ title: "Monthly Prediction" }}
                            name="MonthlyPrediction"
                            component={MonthlyPrediction}
                        />

                        <StackNavigation.Screen
                            options={{ title: "Yearly Prediction" }}
                            name="YearlyPrediction"
                            component={YearlyPrediction}
                        />

                        <StackNavigation.Screen
                            options={{ title: "Name Comaptibility" }}
                            name="NameComaptibility"
                            component={NameCompatibility}
                        />

                        <StackNavigation.Screen
                            options={{ title: "Lucky Colors" }}
                            name="LuckyColor"
                            component={LuckyColor}
                        />

                        <StackNavigation.Screen
                            options={{ title: "About yourself" }}
                            name="Knowabout"
                            component={Knowabout}
                        />

                        <StackNavigation.Screen
                            options={{ title: "Lucky Number" }}
                            name="LuckyNumber"
                            component={LuckyNumber}
                        />
                        <StackNavigation.Screen
                            options={{ title: "Lo Shu Grid" }}
                            name="LoshuGrid"
                            component={LoshuGrid}
                        />

                        <StackNavigation.Screen
                            options={{ title: "About Lo Shu Grid" }}
                            name="AboutGrid"
                            component={AboutGrid}
                        />
                    </>
                )
                :
                (
                    <>
                        <StackNavigation.Screen name="Login" component={Login} options={{ headerShown: false }} />
                        <StackNavigation.Screen name="Signup" component={Signup} options={{ headerShown: false }} />
                        <StackNavigation.Screen name="OTP" component={Otp} />
                    </>
                )
            }
        </StackNavigation.Navigator>
    )
}

export default Stack