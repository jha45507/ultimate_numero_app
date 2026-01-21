// components/DrawerRow.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from './icons';

export default function DrawerRow({
  title,
  leftIcon,
  leftIconType="MaterialCommunityIcons",
  rightIcon,
  rightIconType='MaterialCommunityIcons',
  onPress,
  children,
}) {
  return (
    <>
      <TouchableOpacity activeOpacity={0.7} onPress={onPress}>
        <View style={styles.row}>
          <View style={styles.left}>
            {leftIcon && <Icon name={leftIcon} type={leftIconType} size={22} color="#6A1B9A" />}
            <Text style={styles.title}>{title}</Text>
          </View>

          {rightIcon && (
            <Icon name={rightIcon} type={rightIconType} size={22} color="#6A1B9A" />
          )}
        </View>
      </TouchableOpacity>

      {children}

      <View style={styles.divider} />
    </>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  title: {
    fontSize: 16,
    color: '#000',
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E5E5',
    marginHorizontal: 20,
  },
});
