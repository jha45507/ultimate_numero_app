// components/shop/commonComponents/ReviewCard.js
import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from '../../../common/icons';
import { ms } from 'react-native-size-matters';
import { Colors } from '../../../common/color';
import RatingStars from './ratingStars';

const ReviewCard = ({ review }) => {
  const initial = review.user?.name?.charAt(0)?.toUpperCase() || 'U';

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', {
      day: 'numeric', month: 'short', year: 'numeric',
    });
  };

  return (
    <View style={styles.card}>
      {/* Top row — avatar + name/date + stars */}
      <View style={styles.topRow}>
        <View style={styles.left}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initial}</Text>
          </View>
          <View>
            <Text style={styles.name}>{review.user?.name || 'Anonymous'}</Text>
            <Text style={styles.date}>{formatDate(review.createdAt)}</Text>
          </View>
        </View>

        {/* Stars */}
       <RatingStars
         rating={review.rating || 4}
         reviewCount={review.reviewCount}
        />
        
        {/* <View style={styles.starsRow}>
          {[1, 2, 3, 4, 5].map(star => (
            <Icon
              key={star}
              type="FontAwesome"
              name={star <= review.rating ? 'star' : 'star-o'}
              size={13}
              color={star <= review.rating ? '#FFC107' : '#ddd'}
              style={{ marginLeft: 2 }}
            />
          ))}
        </View> */}
      </View>

      {/* Comment */}
      <Text style={styles.comment}>{review.comment}</Text>
    </View>
  );
};

export default memo(ReviewCard);

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#eee',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#EDE7F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: ms(13),
    fontWeight: '700',
    color: Colors.primary,
  },
  name: {
    fontSize: ms(12),
    fontWeight: '600',
    color: '#222',
  },
  date: {
    fontSize: ms(10),
    color: '#aaa',
    marginTop: 1,
  },
  starsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  comment: {
    fontSize: ms(12),
    color: '#555',
    lineHeight: 18,
  },
});