import React, { useContext } from 'react'
import { createDrawerNavigator } from '@react-navigation/drawer';
import ProfileScreen from '../screens/profile/Profile';
import Contact from '../screens/profile/Contact';
import { Button } from '../common/input';
import Bottom from './Bottom';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native-gesture-handler';
import { Colors } from '../common/color';
import { Text, TouchableOpacity, View } from 'react-native';
import Icon from '../common/icons';
import LinearGradient from 'react-native-linear-gradient';
import { ms, verticalScale } from 'react-native-size-matters';
import { AuthContext } from '../functions/AuthContext';
import { fs } from '../common/fontSize';
import HomeScreen from '../screens/HomeScreen';
import GradientButton from '../common/gradientBtn';

// Custom header with back arrow
const getScreenOptions = (navigation, route) => ({
    headerTitleStyle: {
        fontSize: fs.l,
        color: 'black',
        marginLeft: ms(20)
    },
    headerStyle: {
        backgroundColor: "ghostwhite",
        height: ms(95)
    },
    headerTintColor: Colors.white,
    // Hide the default drawer toggle (hamburger menu)
    headerLeft: () => (
        <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{
                marginLeft: ms(15),
                padding: ms(5),
            }}
        >
            <Icon
                name="arrow-back"
                type="Ionicons"
                size={ms(24)}
                color='black'
            />
        </TouchableOpacity>
    ),
});

const DrawerNavigation = createDrawerNavigator();

const DrawerButton = ({ title, onPress, type, name }) => {
    return (
        <>
            <TouchableOpacity onPress={onPress} style={{ flexDirection: 'row', alignItems: 'center', marginHorizontal: 20, marginTop: 25 }}>
                <Icon color={Colors.primary} name={name} size={25} type={type} />
                <Text style={{ marginLeft: 20, fontSize: 16, fontWeight: 600 }}>{title}</Text>
            </TouchableOpacity>
            <View style={{ backgroundColor: Colors.background, height: 1, marginTop: 10, marginHorizontal: 20 }}></View>
        </>
    )
}

const Drawer = () => {
    const { logout } = useContext(AuthContext);
    return (
        <DrawerNavigation.Navigator
            screenOptions={{
                headerStyle: {
                    backgroundColor: 'ghostwhite',
                    shadowOpacity: 0,
                    elevation: 2,
                    height: ms(90)
                },
                drawerStyle: {
                    width: '75%'
                },
                headerTitleStyle: {
                    fontSize: fs.sl,
                    color: 'black',
                    marginLeft: ms(20)
                },
            }}
            drawerContent={(props) => (
                <SafeAreaProvider>
                    <SafeAreaView>
                        <ScrollView>
                            <LinearGradient colors={[Colors.primary, Colors.secondary]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
                                <Text style={{ color: "white", fontSize: fs.m, fontWeight: 400, textAlign: 'center', paddingVertical: verticalScale(10) }}>Ultimate Nummerology App</Text>
                            </LinearGradient>
                            {/* <DrawerButton onPress={() => props.navigation.navigate('ProfileScreen')} title="Profile" name="user" type="FontAwesome6" /> */}
                            {/* <DrawerButton onPress={() => props.navigation.navigate('Contact')} title="Contact Us" name="contact-page" type="MaterialIcons" /> */}
                            <GradientButton text="Sign Out" onPress={logout} style={{width:'80%',alignSelf:'center', marginTop:ms(20)}} />
                        </ScrollView>
                    </SafeAreaView>
                </SafeAreaProvider>
            )}
        >
            <DrawerNavigation.Screen
                name="Tabs"
                component={Bottom}
                options={({ route }) => {
                    const routeName = getFocusedRouteNameFromRoute(route) ?? 'HomeScreen';
                    let title;
                    switch (routeName) {
                        case 'HomeScreen':
                            title = 'Home';
                            break;
                        case 'ProfileScreen':
                            title = 'Profile';
                            break;
                        default:
                            title = routeName; // fallback title
                    }
                    return { title };
                }}
            />

            {/* <DrawerNavigation.Screen
                name="ProfileScreen"
                component={ProfileScreen}
                options={({ navigation }) => ({
                    title: 'Profile',
                    ...getScreenOptions(navigation)
                })}
            /> */}

            {/* <DrawerNavigation.Screen
                name="Contact"
                component={Contact}
                options={({ navigation }) => ({
                    title: 'Contact Us',
                    ...getScreenOptions(navigation)
                })}
            /> */}
        </DrawerNavigation.Navigator>
    )
}

export default Drawer