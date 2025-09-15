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
import { verticalScale } from 'react-native-size-matters';
import { AuthContext } from '../functions/AuthContext';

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
                },
                drawerStyle: {
                    width: '75%'
                }
            }}

            drawerContent={(props) => (
                <SafeAreaProvider>
                    <SafeAreaView>
                        <ScrollView>
                            <LinearGradient colors={[Colors.primary, Colors.secondary]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
                                <Text style={{ color: "white", fontSize: 20, fontWeight: 600, textAlign: 'center', paddingVertical: verticalScale(20) }}>Ultimate Nummerology App</Text>
                            </LinearGradient>
                            <DrawerButton onPress={() => props.navigation.navigate('ProfileScreen')} title="Profile" name="user" type="FontAwesome6" />
                            {/* <DrawerButton onPress={() => props.navigation.navigate('Contact')} title="Contact Us" name="contact-page" type="MaterialIcons" /> */}
                            <Button text="Sign Out" onPress={logout} />
                        </ScrollView>
                    </SafeAreaView>
                </SafeAreaProvider>
            )}
        >
            <DrawerNavigation.Screen
                name="Tabs"
                component={Bottom}
                options={({ route }) => {
                    const routeName = getFocusedRouteNameFromRoute(route) ?? 'Home';
                    return {
                        title: routeName,
                    };
                }}
            />
            <DrawerNavigation.Screen name="ProfileScreen" component={ProfileScreen} options={{ title: 'Profile' }} />
            <DrawerNavigation.Screen name="Contact" component={Contact} options={{ title: 'Contact Us' }} />
        </DrawerNavigation.Navigator>
    )
}

export default Drawer