import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from '../common/icons';
import HomeScreen from '../screens/HomeScreen';
import Services from '../screens/Services';
import Learn from '../screens/Learn';
import { Colors } from '../common/color';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ms } from 'react-native-size-matters';
import { fs } from '../common/fontSize';
import ProfileScreen from '../screens/profile/Profile';

const Iconstyle = (type, name, lebal) => {
    return {
        tabBarLabel: lebal,
        tabBarIcon: () => <Icon type={type} name={name} size={ms(20)} color={Colors.primary} />,
        tabBarLabelStyle: {
            fontSize: fs.s,
            color: Colors.primary,
            fontWeight: 500,
            marginTop: ms(5)
        },
    }
}

const Bottom = () => {
    const Tab = createBottomTabNavigator();
    const insets = useSafeAreaInsets();
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarStyle: {
                    display:
                        route.name === 'HomeScreen' ||
                            route.name === 'Services' ||
                            // route.name === 'Learn' ||
                            route.name === 'ProfileScreen'
                            ? 'flex'
                            : 'none',
                    height: 60 + insets.bottom,
                    paddingBottom: insets.bottom,
                    //backgroundColor: 'ghostwhite',
                    backgroundColor:'white',
                    //borderTopColor: '#ccc',
                    //borderTopWidth: 0.5,
                },
                headerStyle: { height: ms(90) }
            })}
        >
            <Tab.Screen
                name="HomeScreen"
                component={HomeScreen}
                options={Iconstyle('Entypo', 'home', 'Home')}
            />

            <Tab.Screen
                name="Services"
                component={Services}
                options={Iconstyle('MaterialIcons', 'question-answer', 'Services')}
            />

            {/* <Tab.Screen
                name="Learn"
                component={Learn}
                options={Iconstyle('FontAwesome6', 'book-open-reader', 'Learn')}
            /> */}

            {/* <Tab.Screen
                name="Report"
                component={Learn}
                options={Iconstyle('FontAwesome6', 'book-open-reader', 'Report')}
            /> */}

            {/* <Tab.Screen
                name="Pricing"
                component={Learn}
                options={Iconstyle('FontAwesome6', 'book-open-reader', 'Pricing')}
            /> */}

            <Tab.Screen
                name="ProfileScreen"
                component={ProfileScreen}
                options={Iconstyle('FontAwesome5', 'user-alt', 'Profile')}
            />
        </Tab.Navigator>
    )
}

export default Bottom