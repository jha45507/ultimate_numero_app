import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from '../common/icons';
import HomeScreen from '../screens/HomeScreen';
import Services from '../screens/Services';
import Learn from '../screens/Learn';
import { Colors } from '../common/color';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const Iconstyle = (type, name, lebal) => {
    return {
        tabBarStyle: { height: 60 },
        tabBarLabel: lebal,
        tabBarIcon: () => <Icon type={type} name={name} size={25} color={Colors.primary} />,
        tabBarLabelStyle: {
            fontSize: 15,
            color: Colors.primary,
            fontWeight: 900,
            marginTop: 5
        },
    }
}

const Bottom = () => {
    const Tab = createBottomTabNavigator();
    const insets = useSafeAreaInsets();
    return (
        <Tab.Navigator screenOptions={{
            headerShown: false,
            tabBarStyle: {
                height: 60 + insets.bottom,
                paddingBottom: insets.bottom,
                backgroundColor: '#fff',
                borderTopColor: '#ccc',
                borderTopWidth: 0.5,
            }
        }}
        >
            <Tab.Screen
                name="HomeScreen"
                component={HomeScreen}
                options={{
                    headerTransparent: true,
                    ...Iconstyle('FontAwesome6', 'house', 'Home'),
                    title: 'Home', // Header title
                }}
            />
            {/* <Tab.Screen
                name="Services"
                component={Services}
                options={Iconstyle('MaterialIcons', 'question-answer', 'Services')}
            /> */}
            {/* <Tab.Screen
                name="Learn"
                component={Learn}
                options={Iconstyle('FontAwesome6', 'book-open-reader', 'Learn')}
            /> */}
        </Tab.Navigator>
    )
}

export default Bottom