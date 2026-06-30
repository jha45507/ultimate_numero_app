import React, { memo } from 'react';
import { View, Text } from 'react-native';
import Icon from '../../../common/icons';

const RatingStars = ({ rating = 0, reviewCount, showCount = true }) => {

  const renderStar = (index) => {
    if (rating >= index) {
      // FULL
      return (
        <Icon
          type="MaterialCommunityIcons"
          name="star"
          size={14}
          color="#FFC107"
        />
      );
    } else if (rating >= index - 0.5) {
      // HALF
      return (
        <View style={{ position: 'relative' }}>
          {/* Empty base */}
          <Icon
            type="MaterialCommunityIcons"
            name="star"
            size={14}
            color="#ddd"
          />
          {/* Half overlay */}
          <View
            style={{
              position: 'absolute',
              width: '50%',
              overflow: 'hidden',
            }}
          >
            <Icon
              type="MaterialCommunityIcons"
              name="star"
              size={14}
              color="#FFC107"
            />
          </View>
        </View>
      );
    } else {
      // EMPTY
      return (
        <Icon
          type="MaterialCommunityIcons"
          name="star"
          size={14}
          color="#ddd"
        />
      );
    }
  };

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      {Array.from({ length: 5 }, (_, i) => (
        <View key={i} style={{ marginRight: 2 }}>
          {renderStar(i + 1)}
        </View>
      ))}

      {showCount && reviewCount !== undefined && (
        <Text style={{ fontSize: 11, color: '#888', marginLeft: 4 }}>
          ({reviewCount})
        </Text>
      )}
    </View>
  );
};

export default memo(RatingStars);