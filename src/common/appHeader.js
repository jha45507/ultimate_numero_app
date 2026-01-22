import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Feather'; // or your icon component
import { Colors } from './color';
import { fs } from './fontSize';


const AppHeader = ({
  title = '',
  showBack = true,
  leftIcon = 'arrow-left',
  rightIcon = null,
  onRightPress,
  titleStyle = {},
  containerStyle = {},
}) => {
  const navigation = useNavigation();

  return (
    <View style={[styles.container, containerStyle]}>
      {/* Left */}
      <View style={styles.side}>
        {showBack && (
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon name={leftIcon} size={22} color="#fff" />
          </TouchableOpacity>
        )}
      </View>

      {/* Title */}
      <View style={styles.center}>
        {!!title && (
          <Text style={[styles.title, titleStyle]} numberOfLines={1}>
            {title}
          </Text>
        )}
      </View>

      {/* Right */}
      <View style={[styles.side, { alignItems: 'flex-end' }]}>
        {rightIcon && (
          <TouchableOpacity onPress={onRightPress}>
            <Icon name={rightIcon} size={22} color="#fff" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default AppHeader;

const styles = StyleSheet.create({
  container: {
    height: 56,
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    elevation: 4,
  },
  side: {
    width: 50,
    justifyContent: 'center',
  },
  center: {
    flex: 1,
    alignItems: 'center',
  },
  title: {
    color: '#fff',
    fontSize: fs.m,
    fontWeight: '600',
  },
});
