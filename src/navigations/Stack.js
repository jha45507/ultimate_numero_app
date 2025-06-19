import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import { createStackNavigator } from '@react-navigation/stack';
import Login from '../screens/user/Login';
import Signup from '../screens/user/Signup';
import Otp from '../screens/user/Otp';
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/profile/Profile';

const StackNavigation = createNativeStackNavigator();
// const StackNavigation = createStackNavigator();

const Stack = () => {
    return (
        <StackNavigation.Navigator>
            <StackNavigation.Screen name="Login" component={Login} options={{ headerShown: false }} />
            <StackNavigation.Screen name="Signup" component={Signup} options={{ headerShown: false }} />
            <StackNavigation.Screen name="OTP" component={Otp} />
            <StackNavigation.Screen name="ProfileScreen" component={ProfileScreen} options={{ headerShown: false }} />
            <StackNavigation.Screen name="HomeScreen" component={HomeScreen} options={{ headerShown: false }} />
        </StackNavigation.Navigator>
    )
}

export default Stack