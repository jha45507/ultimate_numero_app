import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from './icons';
import { Colors } from './color';
import { moderateScale, ms } from 'react-native-size-matters';
import { fs } from './fontSize';

export default function GradientButton({
  text,
  onPress,
  disabled = false,
  icon,
  //colors = ['#00c6ff', '#8a2bee'],
  colors = [Colors.primary, Colors.secondary],
  start = { x: 0, y: 0 },
  end = { x: 1, y: 0 },
  opacity = 1,
  width,
  fontSize =ms(14),
  color = '#fff',
  fontWeight = '600',
  style,
}) {
  const textOpacity = disabled ? 0.5 : opacity;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
      style={[styles.auto, width ? { width } : null, style]}
    >
      <LinearGradient
        colors={colors}
        start={start}
        end={end}
        style={styles.gradient}
      >
        <View style={styles.row}>
          {icon?.type && icon?.name ? (
            <Icon
              type={icon.type}
              name={icon.name}
              size={icon.size || 14}
              color={icon.color || '#fff'}
              style={{ marginRight: 10 }}
            />
          ) : null}

          {/* Render icon if provided */}
          {/* {icon && (
            <Icon
              type={icon.type}
              name={icon.name}
              size={icon.size || 18}
              color={icon.color || '#fff'}
              style={{ marginRight: 5 }}
            />
          )}
           */}

          <Text
            numberOfLines={1}
            style={{ color, fontSize, opacity: textOpacity, fontWeight }}
          >
            {text}
          </Text>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  auto: {
    alignSelf: 'flex-start',
    marginBottom:ms(10),
  },
  gradient: {
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: moderateScale(10),
  },
});
