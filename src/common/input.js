import { Image, ImageBackground, Text, TouchableOpacity, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SelectList } from 'react-native-dropdown-select-list';

import { Style } from '../styles/style';
import { Colors } from './color';
import { moderateScale, ms, scale, verticalScale } from 'react-native-size-matters';
import { H1 } from './TestTag';
import { fs } from './fontSize';
import { Styles } from '../styles/styles';
import Icon from './icons';

export const Dropdown_List = ({
  data,
  placeholder,
  setSelected,
  label
}) => {
  return (
    <View style={[Styles.container]}>
      {label && <Text style={Styles.label}>{label}</Text>}
      <SelectList
        setSelected={val => setSelected(val)}
        data={data}
        save="value"
        search={false}
        placeholder={placeholder}
        boxStyles={{ borderWidth: 1, elevation: 1, backgroundColor: 'white', borderColor: '#ddd', }}
        dropdownStyles={[{ borderWidth: 1, elevation: 1, backgroundColor: 'white', borderColor: '#ddd', }]}
        dropdownTextStyles={{ fontSize: fs.sl, }}
        inputStyles={{ fontSize: fs.sl, width: '100%' }}
      // dropdownShown
      // arrowicon={<Icon color="black" name="down" size={ms(15)} style={{ marginRight: ms(10) }} type="AntDesign" />}
      // closeicon={ }
      />
    </View>
  );
};

export const UserScreenImage = ({ source }) => {
  return (
    <Image
      source={source}
      // resizeMode="cover"
      resizeMode="contain"
      style={{ width: '100%', height: moderateScale(200), margin: 'auto' }}
    />
  );
};

export const UserScreenImage1 = ({ source, text }) => {
  return (
    <View>
      <H1 text={text} />
      <Image
        source={source}
        resizeMode="contain"
        style={{ width: '100%', height: moderateScale(75) }}
      />
    </View>
  );
};

export const Button = ({ text, onPress, disabled = false }) => {
  return (
    <TouchableOpacity onPress={onPress} disabled={disabled}>
      <LinearGradient
        style={Style.button}
        colors={[Colors.primary, Colors.secondary]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <Text style={[Style.buttonText, { opacity: disabled ? 0.5 : 1 }]}>
          {text}
        </Text>
      </LinearGradient>
    </TouchableOpacity>
  );
};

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
  );
};

export const LinkText = ({ text, text1, onPress }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={{ alignItems: 'center', marginVertical: verticalScale(50) }}
    >
      <Text style={{ color: '#666', fontSize: fs.m }}>
        {text} <Text style={{ color: '#1E90FF', fontSize: fs.m }}>{text1}</Text>
      </Text>
    </TouchableOpacity>
  );
};

export const Circle = ({ num, style, style1 }) => {
  return (
    <LinearGradient
      colors={[Colors.primary, Colors.secondary]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={{
        width: moderateScale(60),
        height: moderateScale(60),
        borderRadius: moderateScale(30), // half of width/height
        padding: moderateScale(3), // border thickness
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: moderateScale(10),
        alignSelf: 'center', // replaces margin: 'auto',
        ...style,
      }}
    >
      <View
        style={{
          width: moderateScale(54), // slightly less than outer
          height: moderateScale(54),
          borderRadius: moderateScale(27),
          backgroundColor: 'white',
          alignItems: 'center',
          justifyContent: 'center',
          ...style1,
        }}
      >
        <Text style={{ fontSize: scale(20), fontWeight: '600' }}>{num}</Text>
      </View>
    </LinearGradient>
  );
};

export const Scircle = ({ num, style }) => {
  return (
    <LinearGradient
      colors={[Colors.primary, Colors.secondary]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={{
        width: moderateScale(30),
        height: moderateScale(30),
        borderRadius: moderateScale(15), // half of width/height
        padding: moderateScale(2), // border thickness
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: moderateScale(5),
        alignSelf: 'center', // replaces margin: 'auto',
        ...style,
      }}
    >
      <View
        style={{
          width: moderateScale(26), // slightly less than outer
          height: moderateScale(26),
          borderRadius: moderateScale(13),
          backgroundColor: 'white',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text style={{ fontSize: scale(14), fontWeight: '500' }}>{num}</Text>
      </View>
    </LinearGradient>
  );
};

export const ScreenButton = ({ source, text, onPress }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        alignItems: 'center',
        width: '30%',
        marginVertical: ms(10),
        // marginHorizontal: ms(5),
      }}
    >
      <Image
        source={source}
        // style={{ width: screenWidth * 0.15, height: screenHeight * 0.07 }}
        style={{ width: moderateScale(55), height: moderateScale(55) }}
      />
      <Text
        style={{
          textAlign: 'center',
          fontSize: fs.sm,
          marginTop: ms(5),
          color: Colors.secondary,
          fontWeight: 500,
        }}
      >
        {text}
      </Text>
    </TouchableOpacity>
  );
};

export const Number = ({ num, text }) => {
  return (
    <LinearGradient
      colors={[Colors.primary, Colors.secondary]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={{
        padding: moderateScale(3),
        borderRadius: moderateScale(5),
        marginBottom: moderateScale(10),
        width: '30%',
      }}
    >
      <View
        style={{
          backgroundColor: 'white',
          padding: moderateScale(5),
          borderRadius: moderateScale(5),
        }}
      >
        <Text
          style={{
            fontSize: scale(12),
            fontWeight: '500',
            color: Colors.primary,
            textAlign: 'center',
          }}
        >
          {text}
        </Text>
        <Text
          style={{
            textAlign: 'center',
            fontSize: scale(14),
            fontWeight: '900',
            color: Colors.primary,
          }}
        >
          {num}
        </Text>
      </View>
    </LinearGradient>
  );
};
