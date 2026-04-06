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
import NumerologyReports from '../screens/reportsSection/numerology_reports';
import CoursePage from '../screens/courseSection/coursePage';
import { Text } from 'react-native';
import ShopScreen from '../screens/shopSection/shopScreen';

// const Iconstyle = (type, name, lebal) => {
//     return {
//         tabBarLabel: lebal,
//         tabBarIcon: () => <Icon type={type} name={name} size={ms(20)} color={Colors.primary} />,
//         tabBarLabelStyle: {
//             fontSize: fs.s,
//             color: Colors.primary,
//             fontWeight: 500,
//             marginTop: ms(5)
//         },
//     }
// }
const Iconstyle = (type, name, label) => {
  return {
    tabBarLabel: ({ focused }) => (
      <Text
        style={{
          fontSize: fs.s,
          color: focused ? Colors.primary : 'gray',
          fontWeight: '500',
          marginTop: ms(5),
        }}>
        {label}
      </Text>
    ),

    tabBarIcon: ({ focused }) => (
      <Icon
        type={type}
        name={name}
        size={ms(20)}
        color={focused ? Colors.primary : 'gray'}
      />
    ),
  };
};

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
                            route.name === 'NumerologyReports' ||
                            route.name === 'ShopScreen' ||
                            // route.name === 'CoursePage' ||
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
                headerStyle: { height: ms(90) },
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

            <Tab.Screen
                name="NumerologyReports"
                component={NumerologyReports}
                options={Iconstyle('MaterialCommunityIcons', 'book-open-page-variant', 'Reports')}
            />
            <Tab.Screen
                name="ShopScreen"
                component={ShopScreen}
                options={Iconstyle('Ionicons', 'bag-handle', 'Shop')}
            />

            {/* <Tab.Screen
                name="CoursePage"
                component={CoursePage}
                options={Iconstyle('Ionicons', 'bag-handle', 'Course')}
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