import React from 'react';
import { Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors } from './color';
import { ms } from 'react-native-size-matters';

const GradientInfoBox = ({
  text,
  highlightText,
  text2,
  highlightText2,
  colors = [Colors.primary, Colors.secondary],
  containerStyle,
  textStyle,
  highlightTextStyle,
}) => {
  return (
    <LinearGradient
      colors={colors}
      start={{ x: 1, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={[styles.gradientInfoBox, containerStyle]}
    >
      <Text style={[styles.gradientInfoText, textStyle]}>
        {/* First line */}
        {text}{' '}
        {highlightText ? (
          <Text style={[styles.highlightText, highlightTextStyle]}>
            {highlightText}
          </Text>
        ) : null}
        {/* Second line (optional) */}
        {text2 || highlightText2 ? ' ' : null}
        {text2 ? `${text2}${' '}` : null}
        {highlightText2 ? (
          <Text style={[styles.highlightText, highlightTextStyle]}>
            {highlightText2}
          </Text>
        ) : null}
      </Text>
    </LinearGradient>
  );
};

export default GradientInfoBox;

const styles = StyleSheet.create({
  gradientInfoBox: {
    borderRadius: ms(5),
  },
  gradientInfoText: {
    fontSize: ms(14),
    fontWeight: '500',
    color: Colors.white,
    lineHeight: 20,
    textAlign: 'justify',
    padding: ms(15),
    //letterSpacing:1
  },
  highlightText: {
    fontWeight: 'bold',
    color: Colors.highlightColor,
  },
});
