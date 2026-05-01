import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { imgPlaceholder } from '../../../common/images';
import Icon from '../../../common/icons';
import { Colors } from '../../../common/color';
import { ms, scale } from 'react-native-size-matters';
import RatingStars from './ratingStars';
import { formatProductImageURL } from '../../../utils/formatImageURL';
import { useSelector, useDispatch } from 'react-redux';
import { selectUser } from '../../../store/userSlice';
import { useNavigation } from '@react-navigation/native';
import {
  toggleWishlistItem,
  selectIsWishlisted,
} from '../../../store/shop/wishlistSlice';
import GradientButton from '../../../common/gradientBtn';
import { selectCart, updateCartItem } from '../../../store/shop/cartSlice';
import BorderButton from '../../../common/borderButton';

const ProductCard = ({ item }) => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const isWishlisted = useSelector(selectIsWishlisted(item._id));
  const cart = useSelector(selectCart);

  const isIndian = String(user?.countryCode) === '91';
  const currency = isIndian ? 'INR' : 'USD';

  const isInCart = cart?.items?.some(
    cartItem => cartItem.product?._id === item._id,
  );
  //const outOfStock = item.stock === 0;

  const price = item.price?.[currency] ?? item.price?.INR ?? 0;
  const discountPrice =
    item.discountPrice?.[currency] ?? item.discountPrice?.INR ?? price;
  const hasDiscount = discountPrice < price;
  const discountPercent = hasDiscount
    ? Math.round(((price - discountPrice) / price) * 100)
    : 0;

  const format = num => num?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  const handleAddToCart = () => {
    // if (outOfStock) return;
    dispatch(
      updateCartItem({
        productId: item._id,
        quantity: 1,
        size: item.sizes?.[0] || null,
      }),
    );
  };
  const handleWishlist = () => {
    dispatch(toggleWishlistItem(item));
  };

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      style={styles.card}
      onPress={() => navigation.navigate('ProductDetails', { product: item })}
    >
      {/* 🖼 Image */}
      <View style={styles.imageContainer}>
        {discountPercent > 0 && (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>-{discountPercent}%</Text>
          </View>
        )}

        <Image
          source={
            item.images?.length
              ? { uri: formatProductImageURL(item.images[0]) }
              : imgPlaceholder
          }
          style={styles.image}
          resizeMode="cover"
        />

        {/* ❤️ Wishlist button */}
        <TouchableOpacity
          activeOpacity={0.9}
          style={styles.wishlist}
          onPress={handleWishlist}
        >
          <Icon
            type={'FontAwesome'}
            name={isWishlisted ? 'heart' : 'heart-o'}
            size={18}
            color={isWishlisted ? 'red' : '#bbb'}
          />
        </TouchableOpacity>
      </View>

      {/* 📝 Content */}
      <View style={styles.content}>
        <Text style={styles.category}>{item.category?.name}</Text>
        <Text numberOfLines={2} style={styles.name}>
          {item.name}
        </Text>

        <View style={styles.ratingRow}>
          <RatingStars
            rating={item.rating || 4}
            reviewCount={item.reviewCount}
          />
        </View>

        <View style={styles.priceRow}>
          <Text style={styles.price}>
            {currency === 'INR' ? '₹' : '$'}
            {format(discountPrice)}
          </Text>
          {hasDiscount && (
            <Text style={styles.mrp}>
              {currency === 'INR' ? '₹' : '$'}
              {format(price)}
            </Text>
          )}
        </View>

        {/* Add to Cart */}
        {item?.stock <= 0 ? (
          <View
            style={{
              width: '100%',
              marginTop: ms(8),
              paddingVertical: ms(8),
              borderRadius: 8,
              alignItems: 'center',
              backgroundColor: '#ccc', // disabled look
            }}
          >
            <Text
              style={{
                color: '#666',
                fontSize: ms(12),
                fontWeight: '600',
              }}
            >
              Out of Stock
            </Text>
          </View>
        ) : isInCart ? (
          <BorderButton
            title="Go to Cart"
            icon={{ type: 'MaterialIcons', name: 'shopping-cart' }}
            style={{ marginTop: ms(8) }}
            onPress={() => navigation.navigate('CartScreen')}
          />
          // <GradientButton
          //   // icon={{ type: 'Ionicons', name: 'cart',size:14, }}
          //   text={'Go to Cart'}
          //   fontSize={ms(12)}
          //   style={{
          //     width: '100%',
          //     alignSelf: 'center',
          //     marginTop: ms(8),
          //     marginBottom: 0,
          //   }}
          //   onPress={() => navigation.navigate('CartScreen')} // ← navigates to cart
          // />
        ) : (
          <GradientButton
            text={'Add to Cart'}
            fontSize={ms(12)}
            style={{
              width: '100%',
              alignSelf: 'center',
              marginTop: ms(8),
              marginBottom: 0,
            }}
            onPress={handleAddToCart}
            // onPress={() => {
            //   dispatch(
            //     updateCartItem({
            //       productId: item._id,
            //       quantity: 1,
            //       size: item.sizes?.[0] || null,
            //     }),
            //   );

            // }}
          />
        )}
      </View>
    </TouchableOpacity>
  );
};

export default ProductCard;

const styles = StyleSheet.create({
  card: {
    width: '47%',
    margin: 6,
    backgroundColor: 'white',
    borderRadius: 12,
    elevation: 1,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#eee',
  },
  imageContainer: {
    margin: 6,
    height: 140,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: 'white',
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },
  wishlist: {
    position: 'absolute',
    right: 8,
    top: 8,
    zIndex: 1,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 5,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#eee',
  },
  content: {
    paddingHorizontal: 10,
    paddingBottom: 10,
    paddingTop: 4,
  },
  category: {
    fontSize: 12,
    color: 'purple',
    marginTop: 2,
    fontWeight: '500',
  },
  name: {
    fontSize: 13,
    fontWeight: '600',
    marginVertical: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 2,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
  price: {
    fontSize: 15,
    fontWeight: '700',
    marginRight: 6,
    color: '#1a1a1a',
  },
  mrp: {
    fontSize: 12,
    color: '#999',
    textDecorationLine: 'line-through',
  },
  discountBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: Colors.textRed700,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    zIndex: 2,
    elevation: 5,
  },
  discountText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
  },
});
