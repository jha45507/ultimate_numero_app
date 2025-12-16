import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ms } from 'react-native-size-matters';
import { Colors } from './color';

const CommonBox = ({
  heading,
  children,
  borderColor = Colors.borderGray300,
  backgroundColor = Colors.white,
  containerStyle,
  titleStyle,
  titleColor = Colors.heading,
}) => {
  return (
    <View
      style={[
        styles.container,
        { borderColor, backgroundColor },
        containerStyle,
      ]}
    >
      {heading ? (
        <Text style={[styles.heading, { color: titleColor }, titleStyle]}>
          {heading}
        </Text>
      ) : null}

      {children}
    </View>
  );
};

export default CommonBox;
const styles = StyleSheet.create({
  container: {
    elevation: 4,
    padding: ms(15),
    marginTop: ms(20),
    borderRadius: ms(5),
    borderWidth: 0.5,
  },
  heading: {
    fontSize: ms(16),
    fontWeight: '600',
    marginBottom: ms(10),
    textAlign: 'left',
  },
});
