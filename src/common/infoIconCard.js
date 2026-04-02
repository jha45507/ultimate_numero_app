import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { moderateScale, scale } from 'react-native-size-matters';
import { Colors } from './color';
import Icon from './icons';
import { Circle } from './input';

const InfoIconCard = ({
  // display type: 'icon' | 'circle' | 'text'
  leftType = 'icon',

  // Icon props
  iconType = 'FontAwesome5',
  iconName = 'user-alt',
  iconColor = Colors.textBlue800,

  // Circle props
  num,

  // Text badge props
  leftText = '',
  leftTextColor = Colors.textBlue800,

  // Common bg
  iconBgColor = Colors.bgBlue50,

  // Text props
  title = '',
  subtitle = '',
  titleColor = Colors.text,
  subtitleColor = Colors.heading,

  // NEW optional font control
  titleFontSize,
  subtitleFontSize,
  titleFontWeight,
  subtitleFontWeight,
}) => {
  const isIcon = leftType === 'icon';

  const renderLeft = () => {
    if (leftType === 'circle') return <Circle num={num} />;

    if (leftType === 'text') {
      return (
        <View style={[styles.iconWrapper, { backgroundColor: iconBgColor }]}>
          <Text style={[styles.badgeText, { color: leftTextColor }]}>
            {leftText}
          </Text>
        </View>
      );
    }

    return (
      <View style={[styles.iconWrapper, { backgroundColor: iconBgColor }]}>
        <Icon
          name={iconName}
          type={iconType}
          color={iconColor}
          size={scale(20)}
        />
      </View>
    );
  };

  return (
    <View
      style={[
        styles.container,
        isIcon && styles.iconContainerLayout, // 👈 special layout
      ]}
    >
      {renderLeft()}

      <View style={styles.textWrapper}>
        <Text
          style={[
            styles.title,
            {
              color: titleColor,
              fontSize: titleFontSize ?? styles.title.fontSize,
              fontWeight: titleFontWeight ?? styles.title.fontWeight,
            },
          ]}
        >
          {title}
        </Text>

        <Text
          style={[
            styles.subtitle,
            {
              color: subtitleColor,
              fontSize: subtitleFontSize ?? styles.subtitle.fontSize,
              fontWeight: subtitleFontWeight ?? styles.subtitle.fontWeight,
            },
          ]}
        >
          {subtitle}
        </Text>
      </View>
    </View>
  );
};

export default InfoIconCard;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Applied only when leftType === 'icon'
  iconContainerLayout: {
    alignItems: 'flex-start',
    maxWidth: '50%',
  },

  iconWrapper: {
    borderRadius: 999,
    minWidth: scale(48),
    minHeight: scale(48),
    alignItems: 'center',
    justifyContent: 'center',
  },

  badgeText: {
    fontSize: scale(14),
    fontWeight: 'bold',
  },

  textWrapper: {
    marginLeft: moderateScale(10),
    maxWidth: '100%',
    flexShrink: 1,

    paddingVertical: moderateScale(10),
  },

  title: {
    fontSize: scale(10),
    fontWeight: '500',
  },

  subtitle: {
    fontSize: scale(12),
    fontWeight: 'bold',
    flexWrap: 'wrap',
    marginTop: moderateScale(2),
  },
});
