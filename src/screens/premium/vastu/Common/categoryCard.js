import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import { Colors } from '../../../../common/color';


// const CategoryCard = ({ title, subtitle, selectedSpace, onPress }) => {
const CategoryCard = ({
  title,
  subtitle,
  selectedSpace = false,
  onPress,
  borderColor = '#E5E7EB',
  selectedBorderColor = Colors.borderBlue300,
  borderWidth = 1.5,
  selectedBorderWidth = 2,
}) => {    
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
    //   style={[
    //     styles.card,
    //     selectedSpace && styles.selectedCard
    //   ]}
    style={[
        styles.card,
        {
          borderColor: selectedSpace ? selectedBorderColor : borderColor,
          borderWidth: selectedSpace ? selectedBorderWidth : borderWidth,
        },
      ]}
    >
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </TouchableOpacity>
  );
};

export default CategoryCard;

const styles = StyleSheet.create({
  card: {
    flex: 0,
    backgroundColor: Colors.white,
    borderRadius: moderateScale(14),
    paddingHorizontal:moderateScale(10),
    paddingVertical:moderateScale(16),
    borderWidth: 1.5,
    //borderColor: '#E5E7EB',
    justifyContent:"center",alignItems:"left",
    marginRight:10,
    //width:'50%'
    
  },
  selectedCard: {
    borderColor: Colors.borderBlue300,
    borderWidth: 2,
  },
  title: {
    fontSize: moderateScale(20),
    fontWeight: '700',
    color: Colors.heading,
    // marginBottom: moderateScale(6),
  },
  subtitle: {
    fontSize: moderateScale(12),
    color: Colors.text,
    fontWeight:'500',
    width:'100%',
    marginTop: moderateScale(6),
  },
});
