import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

const PricingCard = ({
  planId,
  title,
  price,
  originalPrice,
  discount,
  duration,
  features,
  popular,
  color,
  handlePayment,
  loading,
}) => {
  return (
    <View style={[styles.card, popular && styles.popularCard]}>
      <View style={[styles.header, { backgroundColor: color }]}>
        {popular && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>MOST POPULAR</Text>
          </View>
        )}

        <Text style={styles.title}>{title}</Text>
        <Text style={styles.price}>{price}</Text>
        <Text style={styles.duration}>{duration}</Text>

        {originalPrice && (
          <View style={styles.discountRow}>
            <Text style={styles.original}>{originalPrice}</Text>
            <Text style={styles.discount}>{discount}</Text>
          </View>
        )}
      </View>

      <View style={styles.body}>
        {features.map((feature, index) => (
          <Text key={index} style={styles.feature}>
            ✓ {feature}
          </Text>
        ))}

        <TouchableOpacity
          style={[
            styles.button,
            { backgroundColor: popular ? '#4f46e5' : '#374151' },
          ]}
          onPress={() => handlePayment(planId)}
          disabled={loading}
        >
          <Text style={styles.btnText}>
            {loading ? 'Processing...' : 'Get Started'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default PricingCard;

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 20,
    elevation: 4,
    backgroundColor: '#fff',
  },
  popularCard: {
    borderWidth: 2,
    borderColor: '#60a5fa',
  },
  header: {
    padding: 16,
  },
  badge: {
    position: 'absolute',
    right: 0,
    top: 0,
    backgroundColor: '#facc15',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderBottomLeftRadius: 8,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  price: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },
  duration: {
    color: '#e5e7eb',
  },
  discountRow: {
    flexDirection: 'row',
    marginTop: 4,
  },
  original: {
    color: '#e5e7eb',
    textDecorationLine: 'line-through',
    marginRight: 8,
  },
  discount: {
    color: '#fff',
    fontWeight: 'bold',
  },
  body: {
    padding: 16,
  },
  feature: {
    marginBottom: 6,
    color: '#374151',
  },
  button: {
    marginTop: 16,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
