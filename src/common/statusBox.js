import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
//import Icon from 'react-native-vector-icons/MaterialIcons';
import { ms } from 'react-native-size-matters';
import Icon from 'react-native-vector-icons/FontAwesome';
import { Colors } from './color';

const StatusBox = ({
  text,
  showIcon = true,
  iconName = 'check',
  iconSize = 24,

  containerColor = Colors.bgGreen100,
  containerBorderColor = Colors.borderGreen200,
  textColor = Colors.textGreen800,
  iconColor = Colors.textGreen800,

  containerStyle,
  textStyle,
  iconStyle,
}) => {
  if (!text) return null;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: containerColor,
          borderColor: containerBorderColor,
        },
        containerStyle,
      ]}
    >
      {showIcon && (
        <Icon
          name={iconName}
          size={iconSize}
          color={iconColor}
          style={[styles.icon, iconStyle]}
        />
      )}

      <Text style={[styles.text, { color: textColor }, textStyle]}>{text}</Text>
    </View>
  );
};

export default StatusBox;
const styles = StyleSheet.create({
  container: {
    marginTop: ms(10),
    borderRadius: ms(30),
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    padding: ms(15),
    marginHorizontal: ms(30),
    borderWidth: 1,
  },
  text: {
    fontSize: ms(18),
    fontWeight: '600',
  },
  icon: {
    marginRight: ms(10),
  },
});
