import React from 'react';
import { View, StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import { H2 } from './TestTag';
import { Colors } from './color';

const CommonCard = ({
  text,
  children,
  backgroundColor = Colors.white,
  textColor = Colors.text,
  containerStyle,
  textStyle,
}) => {
  if (!text && !children) return null;

  return (
    <View style={[styles.container, { backgroundColor }, containerStyle]}>
      {text ? (
        <H2
          text={text}
          style={[styles.text, { color: textColor }, textStyle]}
        />
      ) : null}
      {children}
    </View>
  );
};

export default CommonCard;

const styles = StyleSheet.create({
  container: {
    //padding: moderateScale(15),
    borderRadius: moderateScale(10),
    elevation: 2,
    marginTop: moderateScale(15),
    paddingHorizontal:moderateScale(15),
    paddingVertical:moderateScale(15),
  },
  text: {
    fontSize: 14,
    textAlign: 'justify',
    fontWeight: '500',
    lineHeight: 18,
  },
});
