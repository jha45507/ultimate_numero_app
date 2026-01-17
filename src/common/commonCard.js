import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { moderateScale, scale } from 'react-native-size-matters';
import { Colors } from './color';

const CommonCard = ({
  text,
  children,
  backgroundColor = Colors.white,
  textColor = Colors.heading,
  containerStyle,
  textStyle,
}) => {
  if (!text && !children) return null;

  return (
    <View style={[styles.container, { backgroundColor }, containerStyle]}>
      {text ? (
        <Text style={[styles.text, { color: textColor }, textStyle]}>
          {text}
        </Text>
      ) : null}
      {children}
    </View>
  );
};

export default CommonCard;

const styles = StyleSheet.create({
  container: {
    borderRadius: moderateScale(8),
    elevation: 2,
    marginTop: moderateScale(15),
    paddingHorizontal: moderateScale(15),
    paddingVertical: moderateScale(15),
  },
  text: {
    textAlign: 'justify',
    fontSize: scale(16),
    fontWeight: '500',
  },
});
