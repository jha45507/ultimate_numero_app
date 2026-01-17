import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { moderateScale, ms } from 'react-native-size-matters';

import { Colors } from './color';
import { fs } from './fontSize';
import Icon from './icons';

const HealthCard = ({
  backgroundColor = Colors.white,
  iconType,
  iconName,
  iconColor = Colors.grey,
  iconSize = 20,

  title,
  subtitle,

  titleColor = Colors.grey,
  subtitleColor = Colors.grey,

  titleFontSize = ms(16),
  subtitleFontSize = ms(12),

  titleFontWeight = '700',
  subtitleFontWeight = '500',
}) => {
  return (
    <View style={[styles.container, { backgroundColor }]}>
      {iconName && (
        <Icon
          type={iconType}
          name={iconName}
          size={iconSize}
          color={iconColor}
          style={styles.icon}
        />
      )}

      {(title || subtitle) && (
        <View style={styles.textContainer}>
          {title && (
            <Text
              style={[
                styles.title,
                {
                  color: titleColor,
                  fontSize: titleFontSize,
                  fontWeight: titleFontWeight,
                },
              ]}
            >
              {title}
            </Text>
          )}

          {subtitle && (
            <Text
              style={[
                styles.subtitle,
                {
                  color: subtitleColor,
                  fontSize: subtitleFontSize,
                  fontWeight: subtitleFontWeight,
                },
              ]}
            >
              {subtitle}
            </Text>
          )}
        </View>
      )}
    </View>
  );
};

export default HealthCard;

const styles = StyleSheet.create({
  container: {
    borderRadius: moderateScale(10),
    elevation: 2,
    marginTop: moderateScale(15),
    padding: moderateScale(15),
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: moderateScale(6),
  },
  textContainer: {
    flex: 1,
    paddingHorizontal: moderateScale(6),
  },
  title: {
    // fontSize: fs.sm,
    // fontWeight: '700',
  },
  subtitle: {
    marginTop: moderateScale(2),
  },
});
