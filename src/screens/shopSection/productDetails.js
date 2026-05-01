import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  TextInput,
  FlatList,
  Alert,
} from 'react-native';

import { Colors } from '../../common/color';
import { formatProductImageURL } from '../../utils/formatImageURL';
import { useDispatch, useSelector } from 'react-redux';
import { selectUser } from '../../store/userSlice';
import RatingStars from './commonComponents/ratingStars';
import { imgPlaceholder } from '../../common/images';
import {toggleWishlistItem,selectIsWishlisted,} from '../../store/shop/wishlistSlice';
import { updateCartItem, selectCart } from '../../store/shop/cartSlice';
import Icon from '../../common/icons';
import GradientButton from '../../common/gradientBtn';
import { moderateScale, ms } from 'react-native-size-matters';
import CommonButton from '../../common/commonBtn';
import { fetchProductBySlug } from '../../utils/shopApi'; // ← your API util
import ReviewCard from './commonComponents/reviewCard';
import { dummyReviews } from '../../utils/shopDummyData';

const ProductDetails = ({ route, navigation }) => {
  const { product: initialProduct } = route.params;
  const dispatch = useDispatch();

  // ── State ──────────────────────────────────────────────────────
  const [product, setProduct] = useState(initialProduct);
  const [loading, setLoading] = useState(false);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState('desc');

  // Review state
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [submittingReview, setSubmittingReview] = useState(false);

  // ── Selectors ──────────────────────────────────────────────────
  const user = useSelector(selectUser);
  const isWishlisted = useSelector(selectIsWishlisted(product._id));
  const cart = useSelector(selectCart);

  const isIndian = String(user?.countryCode) === '91';
  const currency = isIndian ? 'INR' : 'USD';

  const price = product.price?.[currency] ?? product.price?.INR ?? 0;
  const discountPrice =
    product.discountPrice?.[currency] ?? product.discountPrice?.INR ?? price;
  const hasDiscount = discountPrice < price;

  const format = num => num?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  // ── isInCart + sync qty like web ──────────────────────────────
  const cartItem = cart?.items?.find(i => i.product?._id === product._id);
  const isInCart = !!cartItem;
  const quantityInCart = cartItem ? cartItem.quantity : 1;

  // Sync qty with cart (same as web)
  useEffect(() => {
    if (isInCart) {
      setQty(quantityInCart);
    }
  }, [isInCart, quantityInCart]);

  // ── Fetch fresh product detail on mount (like web) ─────────────
  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        const res = await fetchProductBySlug(product.slug); // uses slug
        if (res?.data?.data) {
          setProduct(res.data.data);
        }
      } catch (err) {
        console.log('❌ Product detail fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    if (product?.slug) {
      loadProduct();
    }
  }, [product?.slug]);

  // ── Handlers ───────────────────────────────────────────────────
  const handleWishlist = useCallback(() => {
    dispatch(toggleWishlistItem(product));
  }, [dispatch, product]);

  const handleAddToCart = useCallback(() => {
    dispatch(
      updateCartItem({
        productId: product._id,
        quantity: qty,
        size: product.sizes?.[0] || null,
      }),
    );
  }, [dispatch, product, qty]);

  const handleBuyNow = useCallback(() => {
    if (!isInCart) {
      dispatch(
        updateCartItem({
          productId: product._id,
          quantity: qty,
          size: product.sizes?.[0] || null,
        }),
      );
    }
    navigation.navigate('CartScreen');
  }, [dispatch, isInCart, product, qty, navigation]);

  const handleSubmitReview = useCallback(async () => {
    if (!reviewText.trim()) return;
    try {
      setSubmittingReview(true);
      // await shopApi.submitReview({ productId: product._id, rating: reviewRating, comment: reviewText });
      // For now just reset — wire up API when ready
      setReviewText('');
      setReviewRating(5);
      Alert.alert(
        'Thank you! 🎉',
        'Your review has been submitted successfully.',
      );
    } catch (err) {
      console.log('Review submit error:', err);
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      setSubmittingReview(false);
    }
  }, [reviewText, reviewRating, product._id]);

  const updateQty = (newQty) => {
  setQty(newQty);

  if (isInCart) {
    dispatch(updateCartItem({
      productId: product._id,
      quantity: newQty,
      size: product.sizes?.[0] || null,
    }));
  }
};

  // ── Loading state ──────────────────────────────────────────────
  if (loading) {
    return (
      <View style={styles.loadingWrap}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
        bounces={false}
      >
        {/* ── IMAGE ── */}
        <View style={styles.imageContainer}>
          <Image
            source={
              product.images?.length
                ? { uri: formatProductImageURL(product.images[0]) }
                : imgPlaceholder
            }
            style={styles.image}
            resizeMode="cover"
          />
          <TouchableOpacity
            style={styles.wishlist}
            onPress={handleWishlist}
            activeOpacity={0.9}
          >
            <Icon
              type={'FontAwesome'}
              name={isWishlisted ? 'heart' : 'heart-o'}
              size={18}
              color={isWishlisted ? 'red' : '#bbb'}
            />
          </TouchableOpacity>
        </View>

        {/* ── DETAILS ── */}
        <View style={styles.container}>
          <Text style={styles.category}>
            {product.category?.name || 'No category available'}
          </Text>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={[styles.desc, { marginTop: 0, marginBottom: 6 }]}>
            {product?.shortDescription || 'No description available'}
          </Text>

          <View style={styles.ratingRow}>
            <RatingStars
              rating={product.rating || 4}
              reviewCount={product.reviewCount}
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

          <Text
            style={[
              styles.stock,
              { color: product.stock > 0 ? 'green' : Colors.textRed700 },
            ]}
          >
            {product.stock > 0
              ? `In Stock (${product.stock} available)`
              : 'Out of Stock'}
          </Text>

          {/* ── QTY ── */}
          <View style={styles.qtyRow}>
            <TouchableOpacity
              //onPress={() => qty > 1 && setQty(qty - 1)}
               onPress={() => qty > 1 && updateQty(qty - 1)}
              style={styles.qtyBtn}
            >
              <Text style={styles.qtyBtnText}>−</Text>
            </TouchableOpacity>
            <Text style={styles.qtyText}>{qty}</Text>
            <TouchableOpacity
              //onPress={() => qty < product.stock && setQty(qty + 1)}
               onPress={() => qty < product.stock && updateQty(qty + 1)}
              style={[
                styles.qtyBtn,
                qty >= product.stock && { borderColor: '#eee', opacity: 0.4 },
              ]}
            >
              <Text style={styles.qtyBtnText}>+</Text>
            </TouchableOpacity>
          </View>

          {/* ── TABS ── */}
          <View style={styles.tabRow}>
            <TouchableOpacity onPress={() => setTab('desc')}>
              <Text
                style={[styles.tabText, tab === 'desc' && styles.activeTab]}
              >
                Description
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setTab('review')}>
              <Text
                style={[styles.tabText, tab === 'review' && styles.activeTab]}
              >
                Reviews ({product.reviewCount || 0})
              </Text>
            </TouchableOpacity>
          </View>

          {/* ── TAB CONTENT ── */}
          {tab === 'desc' ? (
            <Text style={styles.desc}>
              {product.description || 'No description available'}
            </Text>
          ) : (
            <View style={styles.reviewsWrap}>
              {/* Write a review */}
              <View style={styles.reviewForm}>
                <Text style={styles.reviewFormTitle}>Write a Review</Text>

                {/* Star rating picker */}
                <View style={styles.starRow}>
                  {[1, 2, 3, 4, 5].map(star => (
                    <TouchableOpacity
                      key={star}
                      onPress={() => setReviewRating(star)}
                    >
                      <Icon
                        type="FontAwesome"
                        name={star <= reviewRating ? 'star' : 'star-o'}
                        size={24}
                        color={star <= reviewRating ? '#FFC107' : '#ddd'}
                        style={{ marginRight: 4 }}
                      />
                    </TouchableOpacity>
                  ))}
                  <Text style={styles.ratingLabel}>{reviewRating}/5</Text>
                </View>

                <TextInput
                  style={styles.reviewInput}
                  placeholder="Share your experience..."
                  placeholderTextColor="#aaa"
                  multiline
                  numberOfLines={3}
                  value={reviewText}
                  onChangeText={setReviewText}
                  textAlignVertical="top"
                />

                <GradientButton
                  text={submittingReview ? 'Submitting...' : 'Submit Review'}
                  fontSize={ms(13)}
                  style={{ width: '100%', marginTop: ms(8), marginBottom: 0 }}
                  onPress={handleSubmitReview}
                />
              </View>

              {/* Reviews list */}
              {/* Reviews list */}
              {dummyReviews.map(review => (
                <ReviewCard key={review._id} review={review} />
              ))}
              {dummyReviews.length === 0 && (
                <View style={styles.noReviews}>
                  <Icon
                    type="Feather"
                    name="message-circle"
                    size={32}
                    color="#ddd"
                  />
                  <Text style={styles.noReviewsText}>
                    No reviews yet. Be the first!
                  </Text>
                </View>
              )}
              {/* {product.reviews?.length > 0 ? (
                  <View style={{ marginTop: 4 }}>
                    {product.reviews.map((review, idx) => (
                      <ReviewCard key={review._id || idx} review={review} />
                    ))}
                  </View>
                ) : (
                  <View style={styles.noReviews}>
                    <Icon type="Feather" name="message-circle" size={32} color="#ddd" />
                    <Text style={styles.noReviewsText}>No reviews yet. Be the first!</Text>
                  </View>
                )} */}
              {/* {product.reviewCount > 0 ? (
                <Text style={[styles.desc, { marginTop: 12 }]}>
                  Reviews coming from API...
                </Text>
              ) : (
                <View style={styles.noReviews}>
                  <Icon type="Feather" name="message-circle" size={32} color="#ddd" />
                  <Text style={styles.noReviewsText}>No reviews yet. Be the first!</Text>
                </View>
              )} */}
            </View>
          )}
        </View>
      </ScrollView>

      {/* ── FIXED BOTTOM ── */}
      <View style={styles.bottom}>
        {product?.stock <= 0 ? (
          <CommonButton
            title="Out of Stock"
            style={{
              marginTop: moderateScale(5),
              width: '100%',
              backgroundColor: '#ccc',
            }}
            textStyle={{ color: '#666', fontWeight: '600' }}
          />
        ) : (
          <>
            <GradientButton
              icon={{ type: 'FontAwesome', name: 'shopping-cart' }}
              text={isInCart ? 'View Cart' : 'Add to Cart'}
              style={{ width: '50%' }}
              onPress={() => {
                if (isInCart) {
                  navigation.navigate('CartScreen');
                } else {
                  handleAddToCart();
                }
              }}
            />
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.buyBtn}
              onPress={handleBuyNow}
            >
              <Text style={[styles.btnText, { color: Colors.primary }]}>
                Buy Now
              </Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </View>
  );
};

export default ProductDetails;

const styles = StyleSheet.create({
  loadingWrap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  imageContainer: {
    width: '100%',
    height: 320,
    backgroundColor: '#f5f5f5',
    overflow: 'hidden',
  },
  image: { width: '100%', height: '100%' },
  wishlist: {
    position: 'absolute',
    right: 12,
    top: 12,
    backgroundColor: '#fff',
    padding: 8,
    borderRadius: 20,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#eee',
  },
  container: {
    padding: 16,
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  category: { fontSize: 14, color: 'purple' },
  name: { fontSize: 18, fontWeight: '700', marginVertical: 6 },
  ratingRow: { marginVertical: 5 },
  priceRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  price: { fontSize: 20, fontWeight: '700' },
  mrp: { marginLeft: 8, textDecorationLine: 'line-through', color: '#999' },
  stock: { marginTop: 6, color: '#666', fontSize: ms(14), fontWeight: '500' },
  qtyRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 14 },
  qtyBtn: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 6,
    width: 34,
    alignItems: 'center',
    borderRadius: 6,
  },
  qtyBtnText: { fontSize: ms(16), color: '#444' },
  qtyText: { marginHorizontal: 14, fontSize: 16 },
  tabRow: {
    flexDirection: 'row',
    marginTop: 10,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  tabText: {
    fontSize: 14,
    color: '#888',
    marginRight: 20,
    paddingBottom: 8,
  },
  activeTab: {
    color: Colors.primary,
    fontWeight: '700',
    borderBottomWidth: 2,
    borderColor: Colors.primary,
  },
  desc: { marginTop: 12, color: '#666', lineHeight: 20 },

  // ── Reviews ──
  reviewsWrap: { marginTop: 12 },
  reviewForm: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#eee',
  },
  reviewFormTitle: {
    fontSize: ms(13),
    fontWeight: '700',
    color: '#222',
    marginBottom: 10,
  },
  starRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  ratingLabel: {
    marginLeft: 8,
    fontSize: ms(13),
    color: '#666',
    fontWeight: '600',
  },
  reviewInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    fontSize: ms(12),
    color: '#333',
    minHeight: 80,
    backgroundColor: '#fff',
  },
  noReviews: {
    alignItems: 'center',
    paddingVertical: 24,
    gap: 8,
  },
  noReviewsText: {
    fontSize: ms(13),
    color: '#aaa',
    marginTop: 6,
  },

  // ── Bottom ──
  bottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 12,
    paddingBottom: 30,
    borderTopWidth: 1,
    borderColor: '#eee',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  buyBtn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 9,
    paddingHorizontal: 8,
    borderRadius: 8,
    marginLeft: 6,
    marginBottom: 15,
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  btnText: { color: '#fff', fontWeight: '600', fontSize: ms(14) },
});
