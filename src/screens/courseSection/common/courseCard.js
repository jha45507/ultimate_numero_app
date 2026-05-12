// components/CourseCard.js
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from 'react-native';
import { ms } from 'react-native-size-matters';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Colors } from '../../../common/color';

const CourseCard = ({
  image,
  title,
  subtitle,
  author,
  updatedAt,
  access,
  rating,
  price,
  oldPrice,
  onPress,
  duration,
  cardStyle,
  // isEnrolled 
}) => {
  return (
    <TouchableOpacity activeOpacity={0.8} onPress={onPress} style={[styles.card, cardStyle]}>
      {/* Image */}
      {/* <Image source={image} style={styles.image} resizeMode='stretch' /> */}
       <View>
        <Image source={image} style={styles.image} resizeMode='stretch' />

        {/* Course Direction Badge */}
        {duration && (
          <View style={styles.durationBadge}>
            <Text style={styles.durationText}>{duration}</Text>
          </View>
        )}
      </View>

      <View style={styles.content}>
        {/* Title */}
        <Text style={styles.title}>{title}</Text>

        {/* Subtitle */}
        <Text style={styles.subtitle}>{subtitle}</Text>

        {/* Info Row */}
        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Icon name="account-outline" size={ms(14)} color={Colors.text} />
            <Text style={styles.infoText}>{author}</Text>
          </View>

          <View style={styles.infoItem}>
            <Icon name="calendar-outline" size={ms(14)} color={Colors.text} />
            <Text style={styles.infoText}>{updatedAt}</Text>
          </View>
        </View>

        <View style={styles.infoItem}>
          <Icon name="clock-outline" size={ms(14)} color={Colors.text} />
          <Text style={styles.infoText}>{access}</Text>
        </View>

        {/* Rating & Price */}
        <View style={styles.bottomRow}>
          {/* <View style={styles.rating}>
            <Icon name="star" size={ms(14)} color="#F4C430" />
            <Text style={styles.ratingText}>{rating}</Text>
          </View> */}
            <View style={styles.rating}>
            {Array.from({ length: 5 }).map((_, index) => (
                <Icon
                key={index}
                name="star"
                size={ms(14)}
                color={index < Math.floor(rating) ? '#F4C430' : '#ccc'}
                />
            ))}
            <Text style={styles.ratingText}>{rating.toFixed(1)}</Text>
            </View>


          <View style={styles.priceRow}>
            <Text style={styles.price}>{price}</Text>
            {oldPrice && (
              <Text style={styles.oldPrice}>{oldPrice}</Text>
            )}
          </View>
          {/* <View style={styles.priceRow}>
            <Text style={[styles.price,isEnrolled && styles.enrolledPrice,]}>{price}</Text>
            {!isEnrolled && oldPrice && (
              <Text style={styles.oldPrice}>₹{oldPrice}</Text>
            )}
          </View> */}
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default CourseCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: ms(16),
    overflow: 'hidden',
    marginVertical: ms(12),
    // iOS shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,

  // Android shadow
  elevation: 5,

  },
  image: {
    width: '100%',
    height: ms(160),
  },
  content: {
    padding: ms(14),
  },
  title: {
    fontSize: ms(16),
    fontWeight: '700',
    color: Colors.black,
  },
  subtitle: {
    fontSize: ms(12),
    color: Colors.text,
    marginVertical: ms(6),
  },
  infoRow: {
    flexDirection: 'row',
    marginTop: ms(0),
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: ms(14),
    marginTop: ms(8),
  },
  infoText: {
    fontSize: ms(12),
    color: Colors.text,
    marginLeft: ms(6),
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: ms(12),
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    marginLeft: ms(4),
    fontSize: ms(13),
    fontWeight: '600',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  price: {
    fontSize: ms(16),
    fontWeight: '700',
    color: Colors.black,
  },
  oldPrice: {
    fontSize: ms(13),
    color: Colors.gray,
    textDecorationLine: 'line-through',
    marginLeft: ms(8),
  },
  durationBadge: {
    position: 'absolute',
    top: ms(10),
    right: ms(10),
    backgroundColor: Colors.labelColor, // grey background
    paddingVertical: ms(4),
    paddingHorizontal: ms(12),
    borderRadius: ms(20), // oval shape
  },
  durationText: {
    color: Colors.white,
    fontSize: ms(12),
    fontWeight: '600',
  },
  enrolledPrice: {
    color: Colors.textGreen600, // or Colors.success
  },
});
