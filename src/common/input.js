import { Image, Text, TouchableOpacity, View } from "react-native"
import LinearGradient from 'react-native-linear-gradient';
import { SelectList } from 'react-native-dropdown-select-list'

import { Style } from "../styles/style";
import { Colors } from "./color";
import { moderateScale, verticalScale } from "react-native-size-matters";

export const Dropdown_List = ({ data, fontSize, color, placeholder, setSelected }) => {
    return (
        <SelectList
            setSelected={(val) => setSelected(val)}
            data={data}
            save="value"
            search={false}
            placeholder={placeholder}
            boxStyles={{ borderWidth: 0, borderBottomWidth: 1, borderRadius: 0 }}
            // boxStyles={{ borderWidth: 0, borderBottomWidth: 1, borderRadius: 0, borderColor: Colors.gray }}
            dropdownStyles={[{ borderWidth: 0, elevation: 3, backgroundColor: 'white' }]}
            dropdownTextStyles={{ fontSize: fontSize, color: color }}
            inputStyles={{ fontSize: fontSize, width: '100%', color: color }}
        />
    )
}

export const UserScreenImage = ({ source }) => {
    return (
        <Image source={source} resizeMode="contain" style={{ width: '100%', height: verticalScale(180) }} />
    )
}

export const UserScreenImage1 = ({ source, text }) => {
    return (
        <View>
            <Text style={{ fontSize: 35, fontWeight: 'bold', textAlign: 'center', marginVertical: 25 }}>{text}</Text>
            <Image source={source} resizeMode="contain" style={{ width: '100%', height: 100 }} />
        </View>
    )
}

export const Button = ({ text, onPress }) => {
    return (
        <TouchableOpacity onPress={onPress} >
            <LinearGradient style={Style.button} colors={[Colors.primary, Colors.secondary]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
                <Text style={Style.buttonText}>{text}</Text>
            </LinearGradient>
        </TouchableOpacity>
    )
}

export const Loading = () => {
    return (
        <LinearGradient
            style={Style.button}
            colors={[Colors.primary, Colors.secondary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
        >
            <Text style={Style.buttonText}>Loading...</Text>
        </LinearGradient>
    )
}

export const LinkText = ({ text, text1, onPress }) => {
    return (
        <TouchableOpacity onPress={onPress} style={{ alignItems: 'center', marginVertical: verticalScale(50) }}>
            <Text style={{ color: '#666', fontSize: moderateScale(18) }}>{text}{' '}
                <Text style={{ color: '#1E90FF', fontSize: moderateScale(18) }} onPress={() => setActiveTab('signup')}>{text1}</Text>
            </Text>
        </TouchableOpacity>
    )
}