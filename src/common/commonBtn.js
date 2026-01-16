import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { moderateScale, ms } from 'react-native-size-matters';
import { fs } from './fontSize';
import { Colors } from './color';


const CommonButton = ({
  title,
  onPress,
  backgroundColor = '#f0f0f0', // default stays same
  textColor = "#333",          // default stays same
  style,
  textStyle,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.button,
        { backgroundColor },
        style,
      ]}
    >
      <Text
        style={[
          styles.text,
          { color: textColor },
          textStyle,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default CommonButton;

const styles = StyleSheet.create({
  button: {
    padding: moderateScale(10),
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: moderateScale(20),
    marginBottom: 20,
  },
  text: {
    fontWeight: '500',
    fontSize: ms(16),
  },
});
