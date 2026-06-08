import React, { useState, useCallback, useEffect, useMemo, memo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  SafeAreaView,
  ActivityIndicator,
  RefreshControl, // ADD THIS
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import { ms, scale } from 'react-native-size-matters';
import {
  fetchCart,
  selectCart,
  selectCartLoading,
  updateCartItem,
  removeCartItem,
  applyCoupon,
  removeCoupon,
} from '../../store/shop/cartSlice';
import { selectUser } from '../../store/userSlice';
import { Colors } from '../../common/color';
import { formatProductImageURL } from '../../utils/formatImageURL';
import { imgPlaceholder } from '../../common/images';
import Icon from '../../common/icons';
import GradientButton from '../../common/gradientBtn';


const CartItem = memo(
  ({ item, currency, symbol, fmt, onQty, onRemove, navigation }) => {
    const prod = item.product;
    const price = prod?.price?.[currency] ?? prod?.price?.INR ?? 0;
    const dp =
      prod?.discountPrice?.[currency] ?? prod?.discountPrice?.INR ?? price;

    return (
      <TouchableOpacity activeOpacity={0.9} style={styles.itemCard} onPress={() => navigation.navigate('ProductDetails', { product: prod })}>
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() =>
            navigation.navigate('ProductDetails', { product: prod })
          }
        >
          <Image
            source={
              prod?.images?.length
                ? { uri: formatProductImageURL(prod.images[0]) }
                : imgPlaceholder
            }
            style={styles.itemImage}
            resizeMode="cover"
          />
        </TouchableOpacity>

        <View style={styles.itemInfo}>
          <Text numberOfLines={2} style={styles.itemName}>
            {prod?.name}
          </Text>
          {item.size && <Text style={styles.itemSize}>Size: {item.size}</Text>}

          <View style={styles.priceRow}>
            <Text style={styles.itemPrice}>
              {symbol}
              {fmt(dp)}
            </Text>
            {dp < price && (
              <Text style={styles.itemMrp}>
                {symbol}
                {fmt(price)}
              </Text>
            )}
          </View>
           <Text style={[styles.stock, { color: prod?.stock > 0 ? 'green' : Colors.textRed700 }]}>
              {prod?.stock > 0 ? `In Stock (${prod?.stock} available)` : 'Out of Stock'}
            </Text>

          <View style={styles.qtyRemoveRow}>
            <View style={styles.qtyBox}>
              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => onQty(prod._id, item.quantity - 1, item.size)}
              >
                <Text style={styles.qtyBtnText}>−</Text>
              </TouchableOpacity>
              <Text style={styles.qtyNum}>{item.quantity}</Text>
              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => onQty(prod._id, item.quantity + 1, item.size)}
              >
                <Text style={styles.qtyBtnText}>+</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.removeBtn}
              onPress={() => onRemove(item._id)}
            >
              <Icon type="Feather" name="trash-2" size={13} color="#e53935" />
              <Text style={styles.removeText}> Remove</Text>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    );
  },
);


const CartScreen = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const cart = useSelector(selectCart);
  const loading = useSelector(selectCartLoading);
  const user = useSelector(selectUser);

  const [couponCode, setCouponCode] = useState('');
  const [refreshing, setRefreshing] = useState(false);

 
  useEffect(() => {
    if (!cart) {
      dispatch(fetchCart());
    }
  }, []);

  const onRefresh = async () => {
  try {
    setRefreshing(true);

    console.log('Pull to refresh triggered');

    const response =  await dispatch(fetchCart()).unwrap();;

    console.log('Cart API Response =>', response);

  } catch (error) {
    console.log('Refresh Error =>', error);
  } finally {
    setRefreshing(false);
  }
};

  // ── Memoized derived values — no recalc on unrelated renders ──
  const { currency, symbol, items, subTotal, discount, delivery, total } =
    useMemo(() => {
      const isIndian = String(user?.countryCode) === '91';
      const currency = isIndian ? 'INR' : 'USD';
      const symbol = currency === 'INR' ? '₹' : '$';
      const items = cart?.items || [];
      const subTotal = cart?.cartTotal || 0;
      const discounted = cart?.cartDiscountTotal || 0;
      const discount = subTotal - discounted;
      const delivery = cart?.deliveryCharge || 0;
      const total = discounted + delivery;
      return { currency, symbol, items, subTotal, discount, delivery, total };
    }, [cart, user]);

  const fmt = useCallback(
    n => n?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','),
    [],
  );

  // ── Memoized handlers — stable refs, no child re-renders ──
  const handleQty = useCallback(
    (productId, qty, size) => {
      if (qty < 1) return;
      dispatch(updateCartItem({ productId, quantity: qty, size }));
    },
    [dispatch],
  );

  const handleRemove = useCallback(
    id => {
      dispatch(removeCartItem(id));
    },
    [dispatch],
  );

  const handleApply = useCallback(() => {
    if (!couponCode.trim()) return;
    dispatch(applyCoupon(couponCode.trim()));
  }, [dispatch, couponCode]);

  const handleRemoveCoupon = useCallback(() => {
    dispatch(removeCoupon());
    setCouponCode('');
  }, [dispatch]);

  // ── Initial load spinner only ──
  if (loading && items.length === 0) {
    return (
      <SafeAreaView style={styles.flex}>
        <View
          style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
        >
          <ActivityIndicator size="large" color={Colors.primary} />
        </View>
      </SafeAreaView>
    );
  }

  // ── Empty state ──
  if (!loading && items.length === 0) {
    return (
      <SafeAreaView style={styles.flex}>
        <View style={styles.emptyWrap}>
          <Icon type="Feather" name="shopping-cart" size={60} color="#ccc" />
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptySubtitle}>
            Browse our collection and add items you love
          </Text>
          <GradientButton
            icon={{ type: 'Ionicons', name: 'cart', size: scale(22) }}
            text={'Continue Shopping'}
            style={{ width: '60%', alignSelf: 'center', marginTop: 10 }}
            onPress={() =>
              navigation.navigate('Drawer', {
                screen: 'Tabs',
                params: { screen: 'ShopScreen' },
              })
            }
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.flex}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
         refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={[Colors.primary]} // Android
              tintColor={Colors.primary} // iOS
            />
          }
      >
        {/* ── HEADER ── */}
        <View style={styles.headerRow}>
          <Text style={styles.headerTitle}>Shopping Cart ({items.length})</Text>
          <GradientButton
            style={{ marginBottom: 0 }}
            text={'Continue Shopping'}
            onPress={() =>
              navigation.navigate('Drawer', {
                screen: 'Tabs',
                params: { screen: 'ShopScreen' },
              })
            }
          />
        </View>

        {/* ── ITEMS — each one memoized ── */}
        {items.map(item => (
          <CartItem
            key={item._id}
            item={item}
            currency={currency}
            symbol={symbol}
            fmt={fmt}
            onQty={handleQty}
            onRemove={handleRemove}
            navigation={navigation}
          />
        ))}

        {/* ── ORDER SUMMARY ── */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Order Summary</Text>

          {/* Coupon */}
          {cart?.coupon ? (
            <View style={styles.couponApplied}>
              <Text style={styles.couponCode}>🎉 {cart.coupon.code}</Text>
              <TouchableOpacity onPress={handleRemoveCoupon}>
                <Text style={styles.removeCoupon}>Remove</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.couponRow}>
              <TextInput
                style={styles.couponInput}
                placeholder="COUPON CODE"
                placeholderTextColor="#bbb"
                value={couponCode}
                onChangeText={t => setCouponCode(t.toUpperCase())}
              />
              <TouchableOpacity
                onPress={handleApply}
                style={{ height: '100%' }}
              >
                <LinearGradient
                  colors={[Colors.primary, Colors.secondary]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.applyBtn}
                >
                  <Text style={styles.applyBtnText}>Apply</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          )}

          {/* Summary rows */}
          <View style={styles.divider} />

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={[styles.summaryValue, styles.strikethrough]}>
              {symbol}
              {subTotal.toLocaleString('en-IN')}
            </Text>
          </View>

          {discount > 0 && (
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: '#2e7d32' }]}>
                Discount
              </Text>
              <Text style={[styles.summaryValue, { color: '#2e7d32' }]}>
                -{symbol}
                {discount.toLocaleString('en-IN')}
              </Text>
            </View>
          )}

          {/* <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Delivery</Text>
            <Text style={styles.summaryValue}>
              {delivery === 0 ? 'Free' : `${symbol}${fmt(delivery)}`}
            </Text>
          </View> */}

          <View style={styles.divider} />

          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>
              {symbol}
              {total.toLocaleString('en-IN')}
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* ── CHECKOUT BUTTON ── */}
      <View style={styles.bottomBar}>
        <GradientButton
          icon={{ type: 'Ionicons', name: 'cart', size: scale(22) }}
          text={'Proceed to Checkout'}
          style={{ width: '100%', alignSelf: 'center' }}
          onPress={() => navigation.navigate('CheckoutScreen')}
        />
      </View>
    </SafeAreaView>
  );
};

export default CartScreen;

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#fff' },

  /* empty */
  emptyWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  emptyTitle: {
    fontSize: ms(17),
    fontWeight: '600',
    color: '#444',
    marginTop: 16,
  },
  emptySubtitle: {
    fontSize: ms(13),
    color: '#999',
    textAlign: 'center',
    marginTop: 6,
  },
  continueBtn: {
    marginTop: 20,
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  continueBtnText: {
    color: Colors.primary,
    fontWeight: '600',
    fontSize: ms(13),
  },

  /* header */
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  headerTitle: { fontSize: ms(16), fontWeight: '700', color: '#222' },
  continueLink: { fontSize: ms(12), color: Colors.primary },

  /* item card */
  itemCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    marginHorizontal: 12,
    marginBottom: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#eee',
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#f5f5f5',
  },
  itemInfo: { flex: 1, marginLeft: 12 },
  itemName: { fontSize: ms(12), fontWeight: '600', color: '#222' },
  itemSize: { fontSize: ms(11), color: '#888', marginTop: 2 },
  priceRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  itemPrice: {
    fontSize: ms(14),
    fontWeight: '700',
    color: '#1a1a1a',
    marginRight: 6,
  },
  itemMrp: {
    fontSize: ms(12),
    color: '#aaa',
    textDecorationLine: 'line-through',
  },

  /* qty row */
  qtyRemoveRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  qtyBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    overflow: 'hidden',
  },
  qtyBtn: { paddingHorizontal: 10, paddingVertical: 4 },
  qtyBtnText: { fontSize: ms(16), color: '#444' },
  qtyNum: {
    paddingHorizontal: 12,
    fontSize: ms(13),
    fontWeight: '600',
    color: '#222',
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: '#ddd',
  },
  removeBtn: { flexDirection: 'row', alignItems: 'center' },
  removeText: { fontSize: ms(12), color: '#e53935', fontWeight: '500' },

  /* summary */
  summaryCard: {
    backgroundColor: '#fff',
    borderRadius: 14,
    margin: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#eee',
  },
  summaryTitle: {
    fontSize: ms(14),
    fontWeight: '700',
    color: '#222',
    marginBottom: 14,
  },
  couponRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    overflow: 'hidden',
    marginBottom: 14,
    height: 46,
  },
  couponInput: {
    flex: 1,
    paddingHorizontal: 12,
    fontSize: ms(12),
    color: '#333',
  },
  applyBtn: {
    height: '100%',
    minWidth: 70,
    justifyContent: 'center',
    alignItems: 'center',
  },
  applyBtnText: { color: '#fff', fontWeight: '700', fontSize: ms(13) },
  couponApplied: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#e8f5e9',
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
  },
  couponCode: { color: '#2e7d32', fontWeight: '600', fontSize: ms(12) },
  removeCoupon: { color: '#e53935', fontSize: ms(12) },
  divider: { height: 0.5, backgroundColor: '#eee', marginVertical: 10 },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryLabel: { fontSize: ms(13), color: '#777' },
  summaryValue: { fontSize: ms(13), color: '#444', fontWeight: '500' },
  strikethrough: { textDecorationLine: 'line-through', color: '#aaa' },
  totalLabel: { fontSize: ms(14), fontWeight: '700', color: '#222' },
  totalValue: { fontSize: ms(14), fontWeight: '700', color: '#222' },

  /* bottom */
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    padding: 12,
    paddingBottom: 40,
    borderTopWidth: 0.5,
    borderColor: '#eee',
  },
  checkoutBtn: { borderRadius: 12, overflow: 'hidden' },
  checkoutGrad: { paddingVertical: 14, alignItems: 'center', borderRadius: 12 },
  checkoutText: { color: '#fff', fontSize: ms(15), fontWeight: '700' },
  stock: { marginTop: 1, color: '#666', fontSize: ms(10), fontWeight: '500' },
});
