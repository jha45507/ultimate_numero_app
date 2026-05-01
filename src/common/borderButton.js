import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import Icon from '../common/icons'; // path adjust kar lena
import { Colors } from '../common/color';
import { ms } from 'react-native-size-matters';

const BorderButton = ({
  title,
  onPress,
  icon,
  style,
  textStyle,
  disabled = false,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.btn,
        disabled && styles.disabled,
        style,
      ]}
    >
      {icon && (
        <Icon
          type={icon.type}
          name={icon.name}
          size={icon.size || 14}
          color={disabled ? '#999' : Colors.primary}
          style={{ marginRight: ms(5) }}
        />
      )}

      <Text
        style={[
          styles.text,
          disabled && { color: '#999' },
          textStyle,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default BorderButton;

const styles = StyleSheet.create({
  btn: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.2,
    borderColor: Colors.primary,
    borderRadius: 8,
    paddingVertical: ms(8),
    backgroundColor: '#fff',
  },
  text: {
    color: Colors.primary,
    fontSize: ms(12),
    fontWeight: '600',
  },
  disabled: {
    borderColor: '#ccc',
    backgroundColor: '#f5f5f5',
  },
});