import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import { createStackNavigator } from '@react-navigation/stack';
import Login from '../screens/user/Login';
import Signup from '../screens/user/Signup';
import Otp from '../screens/user/Otp';
import Drawer from './Drawer';
import { useSelector } from 'react-redux'
import { selectIsAuthenticated } from '../store/userSlice';

const StackNavigation = createNativeStackNavigator();

const Stack = () => {
    const isLoggedIn = useSelector(selectIsAuthenticated);
    if (isLoggedIn === null) return null;

    return (
        <StackNavigation.Navigator>
            {isLoggedIn ?
                (
                    <>
                        <StackNavigation.Screen name="Drawer" component={Drawer} options={{ headerShown: false }} />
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