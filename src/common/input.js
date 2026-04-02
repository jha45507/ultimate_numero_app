import { Dimensions, Image, ImageBackground, Pressable, Text, TouchableOpacity, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SelectList } from 'react-native-dropdown-select-list';

import { Style } from '../styles/style';
import { Colors } from './color';
import { moderateScale, ms, scale, verticalScale } from 'react-native-size-matters';
import { BannerHeading, H1 } from './TestTag';
import { fs } from './fontSize';
import { Styles } from '../styles/styles';
import Icon from './icons';
import { useState } from 'react';
import { Number_Input } from './Number_Input';

export const Dropdown_List = ({
  data,
  placeholder,
  setSelected,
  label,
  defaultValue, // Default selected value
  disabled = false
}) => {
  const [selectedValue, setSelectedValue] = useState(defaultValue || '');

  const handleSelection = (val) => {
    if (disabled) return; // Prevent selection when disabled
    setSelectedValue(val);
    setSelected(val);
  };

  // Custom arrow icon with margin from right side
  const renderArrowIcon = () => (
    <View style={{ marginRight: ms(0) }}>
      <Icon
        color={disabled ? Colors.gray || "#999" : "black"}
        name="down"
        size={ms(15)}
        type="AntDesign"
      />
    </View>
  );

  if (disabled) {
    // Render a disabled version that looks like SelectList but isn't interactive
    return (
      <View style={[Styles.container]}>
        {label && <Text style={Styles.label}>{label}</Text>}
        <TouchableOpacity
          style={[
            {
              borderWidth: 1,
              elevation: 1,
              backgroundColor: disabled ? "#f3f3f3ff" : '#fff',
              borderColor: '#ddd',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingHorizontal: 12,
              paddingVertical: 11,
              borderRadius: ms(7)
            }
          ]}
          disabled={true}
          activeOpacity={1}
        >
          <Text style={{
            fontSize: fs.sl,
            flex: 1,
            // color: Colors.gray || '#999'
          }}>
            {selectedValue || placeholder}
          </Text>
          {renderArrowIcon()}
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={[Styles.container]}>
      {label && <Text style={Styles.label}>{label}</Text>}
      <SelectList
        setSelected={handleSelection}
        data={data}
        save="value"
        search={false}
        placeholder={placeholder}
        defaultOption={{ key: selectedValue, value: selectedValue }}
        boxStyles={{
          borderWidth: 1,
          elevation: 1,
          backgroundColor: 'white',
          borderColor: '#ddd',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
        dropdownStyles={[{
          borderWidth: 1,
          elevation: 1,
          backgroundColor: 'white',
          borderColor: '#ddd',
        }]}
        dropdownTextStyles={{
          fontSize: fs.sm,
        }}
        inputStyles={{
          fontSize: fs.sm,
          flex: 1,
        }}
        arrowicon={renderArrowIcon()}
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

export const Button = ({ text, onPress, disabled = false,loading = false,containerStyle }) => {
  const isDisabled = disabled || loading;
  const handlePress = () => {
    if (loading) return; // 🔒 block click internally
    onPress && onPress();
  };
  return (
    <TouchableOpacity onPress={handlePress} disabled={isDisabled} activeOpacity={0.8}>
      <LinearGradient
        style={[Style.button, containerStyle]}
        colors={[Colors.primary, Colors.secondary]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        {/* <Text style={Style.buttonText}> */}
        <Text style={[Style.buttonText, { opacity: disabled ? 0.5 : 1 }]}>
          {loading ? 'Loading...' : text}
        </Text>
        {/* <Text style={[Style.buttonText, { opacity: disabled ? 0.5 : 1 }]}>
          {text}
        </Text> */}
      </LinearGradient>
    </TouchableOpacity>
  );
};

export const LoginButton = ({ text, onPress, disabled = false,containerStyle }) => {
  return (
    <TouchableOpacity onPress={onPress} disabled={disabled}>
      <LinearGradient
        style={[Style.button, containerStyle]}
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

export const Loading = ({containerStyle}) => {
  return (
    <LinearGradient
      style={[Style.button,containerStyle]}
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

export const Circle = ({ num, style, style1,title,titleStyle}) => {
  return (
     <View style={{ alignItems: 'center' }}>
    <LinearGradient
      colors={[Colors.primary, Colors.secondary]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={{
        width: moderateScale(60),
        height: moderateScale(60),
        borderRadius: moderateScale(40), // half of width/height
        //padding: moderateScale(3), // border thickness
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
          margin: 4,
          ...style1,
        }}
      >
        <Text style={{ fontSize: scale(20), fontWeight: '600' }}>{num}</Text>
      </View>
    </LinearGradient>
    {title ? (
        <Text
          style={{
            fontSize: fs.s,
            fontWeight: '500',
            marginTop: 5,
            color: Colors.black,
            width: moderateScale(90),
            textAlign: 'center',
            ...titleStyle,
          }}
        >
          {title}
        </Text>
      ) : null}
    </View>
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
        borderRadius: moderateScale(40), // half of width/height
        //padding: moderateScale(2), // border thickness
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: moderateScale(8),
        alignSelf: 'center', // replaces margin: 'auto',
        ...style,
      }}
    >
      <View
        style={{
          width: moderateScale(25), // slightly less than outer
          height: moderateScale(25),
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
        width: '33.33%',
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
          color: Colors.primary,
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
        //padding: moderateScale(1),
        borderRadius: moderateScale(10),
        marginBottom: moderateScale(10),
        width: '30%',
      }}
    >
      <View
        style={{
          backgroundColor: Colors.white,
          padding: moderateScale(5),
          borderRadius: moderateScale(10),
          margin: 4,
          justifyContent: 'center',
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

export const Square = ({ text, source, onPress }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={{
        alignItems: 'center',
        width: '45%',
        height: ms(140),
        marginTop: ms(25),
        elevation: 2,
        backgroundColor: 'white',
        padding: ms(20),
        borderRadius: ms(7),
        // shadowColor: "#000",
        // shadowOpacity: 0.1,
        // shadowRadius: 4,
      }}
    >
      <Image
        source={source}
        style={{ width: moderateScale(55), height: moderateScale(55) }}
      />
      <Text
        style={{
          textAlign: 'center',
          fontSize: fs.m,
          marginTop: ms(5),
          color: Colors.primary,
          fontWeight: 500,
          marginTop: ms(10)
        }}
      >
        {text}
      </Text>
    </TouchableOpacity>
  )
}

export const PremiumText = ({ text,containerStyle = {},textStyle = {}, onPress,}) => {
  const Wrapper = onPress ? Pressable : View;
  return (
    <Wrapper onPress={onPress} style={[  { backgroundColor: 'white', borderRadius: ms(5), elevation: 5, marginBottom: ms(15), borderRadius: ms(5), }, containerStyle]}>
      <LinearGradient
        colors={[Colors.primary, Colors.secondary]}
        start={{ x: 1, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={{ borderRadius: ms(5) }}
      >
        <Text style={[{color: 'white', fontSize: ms(13), textAlign: 'left', padding: ms(15), lineHeight: ms(20), fontWeight: "500" }, textStyle]}>
          {text}
        </Text>
      </LinearGradient>
    </Wrapper>
  )
}

// export const PremiumTextWithName = ({ text }) => {
//   return (
//     <View style={{ backgroundColor: 'white', borderRadius: ms(5), elevation: 5, marginBottom: ms(15), borderRadius: ms(5) }}>
//       <LinearGradient
//         colors={[Colors.primary, Colors.secondary]}
//         start={{ x: 1, y: 0 }}
//         end={{ x: 0, y: 1 }}
//         style={{ borderRadius: ms(5) }}
//       >
//         <Text style={{ color: 'white', fontSize: fs.m, textAlign: 'justify', padding: ms(15), lineHeight: ms(22), fontWeight: 500 }}>
//           {text}
//         </Text>
//       </LinearGradient>
//     </View>
//   )
// }

export const PremiumForm = ({ data, onPress, process,buttonText = 'Submit', }) => {
  return (
    <View style={{ elevation: 2, backgroundColor: 'white', padding: ms(20), borderRadius: ms(5) }}>
      {data?.map((ele) =>
        <Number_Input
          key={ele.label}
          label={ele.label}
          placeholder={ele.placeholder}
          type={ele.type}
          onChangeNumber={ele.state}
          value={ele.value}
          importent={ele.importent}
          error={ele.error}
          editable={ele.editable}
          onlyFutureDate={ele.onlyFutureDate}
          max={ele.max}
          ref={ele.ref}
        />
      )}
      <Button text={buttonText} onPress={onPress} loading={process} disabled={process}/>
      {/* {process ? <Loading /> : <Button text={buttonText} onPress={onPress} />} */}
    </View>
  )
}

export const ResultLuckyDate = ({ day, month, date, year }) => {
  return (
    <LinearGradient
      colors={['#8aec8aff', '#f5f4adff']}
      start={{ x: 1, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={{ padding: ms(25), borderWidth: ms(2), borderColor: '#ffc977ff', elevation: 2, borderRadius: ms(5), marginBottom: ms(50) }}
    >
      <View style={{ position: 'relative' }}>
        <Text
          style={{
            textAlign: 'right',
            color: 'white',
            fontWeight: '600',
            fontSize: fs.m,
            backgroundColor: '#ffc977ff',
            position: 'absolute',
            top: -ms(40),
            right: -ms(10),
            borderRadius: ms(25),
            paddingVertical: ms(5),
            paddingHorizontal: ms(15),
          }}
        >
          Lucky
        </Text>
      </View>
      <Text style={{ textAlign: 'left', fontSize: fs.sl, color: Colors.primary, fontWeight: '600', marginTop: ms(5) }}>{day}</Text>
      <Text style={{ textAlign: 'left', fontSize: fs.sl, color: Colors.primary, fontWeight: '600', marginTop: ms(5) }}>{month}</Text>
      <Text style={{ textAlign: 'left', fontSize: fs.sl, color: Colors.primary, fontWeight: '600', marginTop: ms(5) }}>{date}, {year}</Text>
    </LinearGradient>
  )
}

export const Banner = ({ source, text }) =>
    <ImageBackground style={{width: '100%',justifyContent: 'center',alignItems: 'center',height: Dimensions.get('window').height / 2.5,marginTop: ms(-100),}} resizeMode="cover" source={source}>
        <BannerHeading text={text} />
    </ImageBackground>

export const LuckyLatters = ({ l, c, b, bc,br = 5,w = 40,h= 40,fsx = fs.sl, }) => {
  return (
    <View
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: b,
        // width: ms(50),
        // height: ms(50),
        width: ms(w),
        height: ms(h),
        elevation: 2,
        borderWidth: 0.5,
        borderColor: bc,
        //borderRadius: ms(5),
        borderRadius: ms(br),
        margin: ms(7)
      }}
    >
      <Text
        style={{
          color: c,
          // fontSize: fs.sl,
          fontSize: fsx, 
          fontWeight: '600'
        }}
      >{l}
      </Text>
    </View>
  )
}