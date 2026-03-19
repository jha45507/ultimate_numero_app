import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import { moderateScale } from 'react-native-size-matters';
import { Colors } from '../../../../common/color';
import { imgPlaceholder } from '../../../../common/images';

const VastuListCard = ({
  title,
  subtitle,
  onPress,
  backgroundColor = '#FFFFFF',
  showArrow = true,
  leftText = 'G',
  leftIconName,
  leftIconColor = '#fff',
  leftBgColors = ['#5B86E5', '#8E2DE2'],
//leftBgColors = [Colors.primary, Colors.secondary],
  titleStyle,
  subtitleStyle,
  leftImage, // ✅ NEW PROP
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[styles.container, { backgroundColor }]}
    >
      {/* Left Section */}
      {leftImage ? (
        // <Image source={leftImage} style={styles.leftImage} />
        <Image source={leftImage?.uri ? { uri: leftImage.uri } : imgPlaceholder}
          style={styles.leftImage}
          onError={(e) => {console.log('Image failed, using fallback');}}
        />
      ) : (
        <LinearGradient colors={leftBgColors} style={styles.leftIcon}>
          {leftIconName ? (
            <Icon name={leftIconName} size={20} color={leftIconColor} />
          ) : (
            <Text style={styles.leftText}>{leftText}</Text>
          )}
        </LinearGradient>
      )}

      {/* Title & Subtitle */}
      <View style={styles.textContainer}>
        {title && <Text style={[styles.title, titleStyle]}>{title}</Text>}
        {subtitle && <Text style={[styles.subtitle, subtitleStyle]}>{subtitle}</Text>}
      </View>

      {/* Arrow */}
      {showArrow && (
        <Icon
          name="chevron-forward"
          size={22}
          color="#808080"
          style={styles.arrow}
        />
      )}
    </TouchableOpacity>
  );
};

export default VastuListCard;
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: moderateScale(14),
    borderRadius: moderateScale(16),
    marginVertical: moderateScale(6),
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  leftIcon: {
    width: moderateScale(46),
    height: moderateScale(46),
    borderRadius: moderateScale(23),
    alignItems: 'center',
    justifyContent: 'center',
  },
  leftText: {
    color: Colors.white,
    fontSize: moderateScale(18),
    fontWeight: '800',
  },
  textContainer: {
    flex: 1,
    marginLeft: moderateScale(12),
  },
  title: {
    fontSize: moderateScale(14),
    fontWeight: '600',
    color: '#333',
  },
  subtitle: {
    marginTop: 5,
    fontSize: moderateScale(12),
    color: Colors.text,
  },
  arrow: {
    marginLeft: moderateScale(8),
  },
   leftImage: {
    width: moderateScale(46),
    height: moderateScale(46),
    borderRadius: moderateScale(23),
    resizeMode: 'cover', // or 'contain' for flags
  },
});

