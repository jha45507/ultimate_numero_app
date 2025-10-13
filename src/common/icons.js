import React from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import Octicons from 'react-native-vector-icons/Octicons';
import Foundation from 'react-native-vector-icons/Foundation';

const iconMap = { Ionicons, FontAwesome, MaterialIcons, AntDesign, Feather, FontAwesome6, Entypo, FontAwesome5, MaterialCommunityIcons, SimpleLineIcons, Octicons, Foundation };

export default function Icon({ type, name, size, color, style }) {
    const VectorIcon = iconMap[type];
    return <VectorIcon name={name} size={size} color={color} style={style} />;
}