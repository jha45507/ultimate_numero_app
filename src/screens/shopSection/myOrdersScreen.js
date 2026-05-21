import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  ScrollView,
  ActivityIndicator,
  RefreshControl,
  Alert
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchOrders,
  selectOrders,
  selectOrdersLoading,
  selectOrdersError,
} from '../../store/shop/orderSlice';
import { formatProductImageURL } from '../../utils/formatImageURL';
import Wrapper from '../Wrapper';
import { Colors } from '../../common/color';
import { getCurrencySymbol } from '../../functions/Payment';
import { imgPlaceholder } from '../../common/images';
import GradientButton from '../../common/gradientBtn';
import { scale } from 'react-native-size-matters';
import Icon from '../../common/icons';
import { cancelOrder } from '../../utils/shopApi';
import Toast from 'react-native-toast-message';
import CourierTracker from './commonComponents/courierTracker';
//import { SafeAreaView } from 'react-native-safe-area-context';

/* ─────────────────────────────────────────
   Status style maps  (exact match to web)
───────────────────────────────────────── */
const STATUS_STYLES = {
  PENDING:   { bg: '#fefce8', text: '#a16207', border: '#fde68a' },
  CONFIRMED: { bg: '#eff6ff', text: '#1d4ed8', border: '#bfdbfe' },
  SHIPPED:   { bg: '#eef2ff', text: '#4338ca', border: '#c7d2fe' },
  DELIVERED: { bg: '#f0fdf4', text: '#15803d', border: '#bbf7d0' },
  CANCELLED: { bg: '#fef2f2', text: '#b91c1c', border: '#fecaca' },
};

const PAYMENT_STATUS_STYLES = {
  completed: { bg: '#f0fdf4', text: '#15803d', border: '#bbf7d0' },
  pending:   { bg: '#fefce8', text: '#a16207', border: '#fde68a' },
  failed:    { bg: '#fef2f2', text: '#b91c1c', border: '#fecaca' },
};

/* ─────────────────────────────────────────
   Badge component
───────────────────────────────────────── */
const Badge = ({ label, value, map }) => {
  const s = map[value] ?? map[Object.keys(map)[0]];
  return (
    <View style={[styles.badge, { backgroundColor: s.bg, borderColor: s.border }]}>
      <Text style={[styles.badgeText, { color: s.text }]}>
        {label ? `${label}: ` : ''}{value}
      </Text>
    </View>
  );
};

/* ─────────────────────────────────────────
   MyOrders
───────────────────────────────────────── */
const MyOrders = ({ navigation }) => {
  const dispatch = useDispatch();
  const orders   = useSelector(selectOrders);
  const loading  = useSelector(selectOrdersLoading);
  const error    = useSelector(selectOrdersError);
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [cancellingOrderId, setCancellingOrderId] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => { dispatch(fetchOrders()); }, [dispatch]);

  const handleCancelOrder = (orderId) => {
  Alert.alert(
    'Cancel Order',
    'Are you sure you want to cancel this order?',
    [
      {
        text: 'No',
        style: 'cancel',
      },
      {
        text: 'Yes',
        style: 'destructive',
        onPress: async () => {
          try {
            setCancellingOrderId(orderId);
            await cancelOrder(orderId);
            Toast.show({
              type: 'success',
              text1: 'Order cancelled successfully',
            });
            // Alert.alert('Success', 'Order cancelled successfully');
            dispatch(fetchOrders());
          } catch (err) {
            Alert.alert(
              'Error',
              err?.response?.data?.message || 'Failed to cancel order'
            );
          } finally {
            setCancellingOrderId(null);
          }
        },
      },
    ]
  );
};
const onRefresh = async () => {
  console.log('🔄 Pull-to-refresh STARTED');
  try {
    setRefreshing(true);

   const result = await dispatch(fetchOrders()).unwrap();
    console.log('✅ Orders refreshed successfully');
    console.log('📦 Refreshed Orders Data:', result);

    // Toast.show({
    //   type: 'success',
    //   text1: 'Orders refreshed',
    // });
  } catch (err) {
     console.log('❌ Refresh failed');
    // Toast.show({
    //   type: 'error',
    //   text1: 'Failed to refresh orders',
    // });
  } finally {
    setRefreshing(false);
    console.log('🏁 Pull-to-refresh ENDED');
  }
};

  /* ── Loading: 3 skeleton cards ── */
  // if (loading) {
  //   return (
  //     <Wrapper>
  //       <ScrollView showsVerticalScrollIndicator={false}>
  //         {[1, 2, 3].map((i) => (
  //           <View key={i} style={[styles.card, { marginBottom: 12 }]}>
  //             <View style={{ padding: 16 }}>
  //               <View style={styles.skRow}>
  //                 <View style={styles.skTitle} />
  //                 <View style={styles.skBadge} />
  //               </View>
  //               <View style={[styles.skLine, { width: '55%', marginTop: 10 }]} />
  //               <View style={[styles.skLine, { width: '75%', marginTop: 6 }]} />
  //             </View>
  //           </View>
  //         ))}
  //       </ScrollView>
  //     </Wrapper>
  //   );
  // }
  if (loading) {
  return (
    <Wrapper backgroundColor={Colors.white}>
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
        {/* <Text style={styles.loaderText}>Loading orders...</Text> */}
      </View>
    </Wrapper>
  );
}

  /* ── Error ── */
  if (error) {
    return (
      <Wrapper backgroundColor={Colors.white}>
        <View style={styles.centeredState}>
          <View style={styles.errorCircle}>
            <Text style={styles.errorCircleText}>!</Text>
          </View>
          <Text style={styles.stateMessage}>{error}</Text>
          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={() => dispatch(fetchOrders())}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryBtnText}>Retry</Text>
          </TouchableOpacity>
        </View>
      </Wrapper>
    );
  }

  /* ── Empty ── */
  if (!orders || orders.length === 0) {
    return (
      <Wrapper>
        <View style={styles.centeredState}>
          <Text style={styles.emptyIcon}>📄</Text>
          <Text style={styles.emptyTitle}>No orders yet</Text>
          <Text style={styles.emptySubtitle}>
            Start shopping to see your orders here
          </Text>
          <TouchableOpacity
            style={styles.primaryBtn}
           onPress={() =>
                          navigation.navigate('Drawer', {
                            screen: 'Tabs',
                            params: { screen: 'ShopScreen' },
                          })
                        }
            activeOpacity={0.85}
          >
            <Text style={styles.primaryBtnText}>Go to Shop</Text>
          </TouchableOpacity>
        </View>
      </Wrapper>
    );
  }

  /* ── Single order card ── */
  const renderItem = ({ item: order }) => {
    const isExpanded     = expandedOrder === order._id;
    const currencySymbol = getCurrencySymbol(order?.currency);

    return (
      <View style={[styles.card, { marginBottom: 12 }]}>

        {/* ── Header (tap to expand) ── */}
        <TouchableOpacity
          onPress={() => setExpandedOrder(isExpanded ? null : order._id)}
          style={styles.cardHeader}
          activeOpacity={0.75}
        >
          <View style={{ flex: 1, minWidth: 0 }}>

            {/* order number + status badges */}
            <View style={styles.badgeRow}>
              <Text style={styles.orderNumber}>{order.orderNumber}</Text>

              {order?.isRemedyKit && (
                  <View style={styles.remedyKitBadge}>
                    <Text style={styles.remedyKitBadgeText}>✨ Remedy Kit</Text>
                  </View>
                )}
              <Badge
                map={STATUS_STYLES}
                value={order.orderStatus ?? 'PENDING'}
              />
              {/* <Badge
                label="Payment"
                map={PAYMENT_STATUS_STYLES}
                value={order.paymentStatus ?? 'pending'}
              /> */}
            </View>

            {/* date • items • total  (mirrors web meta line) */}
            <Text style={styles.metaLine} numberOfLines={2}>
              {new Date(order.createdAt).toLocaleDateString('en-IN', {
                day: 'numeric', month: 'short', year: 'numeric',
              })}
              {' at '}
                  {new Date(order.createdAt).toLocaleTimeString('en-IN', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
              {' • '}
              {order.items?.length} item{order.items?.length > 1 ? 's' : ''}
              {' • '}
              {currencySymbol}
              {order.priceDetails?.finalAmount?.toLocaleString('en-IN')}
            </Text>
             {order.orderStatus === 'CANCELLED' && order.cancelledAt && (
                <Text style={styles.cancelledText}>
                  Cancelled on{' '}
                  {new Date(order.cancelledAt).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                  {' at '}
                  {new Date(order.cancelledAt).toLocaleTimeString('en-IN', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </Text>
              )}
          </View>

          {/* Chevron — rotates when expanded */}
          <Icon
            type="Feather"
            name={isExpanded ? "chevron-up" : "chevron-down"}
            size={20}
            color="#9ca3af"
            style={[styles.chevron, { marginLeft: 8 }]}
          />
          {/* <Text
            style={[
              styles.chevron,
              isExpanded && { transform: [{ rotate: '180deg' }] },
            ]}
          >
            ⌄
          </Text> */}
        </TouchableOpacity>

        {/* ── Expanded body ── */}
        {isExpanded && (
          <View style={styles.expandedBody}>

            {/* Items */}
            <View style={styles.itemsWrap}>
              {order.items?.map((item, idx) => {
                const effectivePrice =
                  item.discountPrice > 0 ? item.discountPrice : item.price;
                const imageUri =
                  item.image
                    ? formatProductImageURL(
                        Array.isArray(item.image) ? item.image[0] : item.image
                      )
                    : null;

                return (
                  <View key={idx} style={styles.itemRow}>
                    {/* Thumbnail */}
                    {imageUri ? (
                      <Image
                        source={{ uri: imageUri }}
                        style={styles.itemThumb}
                        defaultSource={imgPlaceholder}
                      />
                    ) : (
                      <View style={[styles.itemThumb, styles.itemThumbEmpty]}>
                        <Text style={{ fontSize: 20 }}>📦</Text>
                      </View>
                    )}

                    {/* Info */}
                    <View style={{ flex: 1, minWidth: 0 }}>
                      <Text style={styles.itemName} numberOfLines={1}>
                        {item.name}
                      </Text>
                      <Text style={styles.itemMeta}>
                        Qty: {item.quantity}
                        {item.selectedSize ? ` • Size: ${item.selectedSize}` : ''}
                      </Text>
                      <View style={styles.itemPriceRow}>
                        <Text style={styles.itemPrice}>
                          {currencySymbol}
                          {(effectivePrice * item.quantity).toLocaleString('en-IN')}
                        </Text>
                        {item.discountPrice > 0 && (
                          <Text style={styles.itemPriceOld}>
                            {currencySymbol}
                            {(item.price * item.quantity).toLocaleString('en-IN')}
                          </Text>
                        )}
                      </View>
                    </View>
                  </View>
                );
              })}
            </View>

            {/* Delivery address */}
            {order.addressSnapshot && (
              <View style={styles.section}>
                <Text style={styles.sectionLabel}>Delivery Address</Text>
                <Text style={styles.sectionText}>
                  {order.addressSnapshot.fullName}, {order.addressSnapshot.phone}
                  {'\n'}
                  {order.addressSnapshot.fullAddress},{' '}
                  {order.addressSnapshot.city},{' '}
                  {order.addressSnapshot.state} – {order.addressSnapshot.pincode}
                </Text>
              </View>
            )}

            {/* Cancel Order Button */}
              {order.paymentStatus === 'completed' &&
                order.orderStatus !== 'CANCELLED' &&
                order.orderStatus !== 'DELIVERED' && (
                  <View style={styles.cancelBtnWrap}>
                    <TouchableOpacity
                      activeOpacity={0.8}
                      disabled={cancellingOrderId === order._id}
                      onPress={() => handleCancelOrder(order._id)}
                      style={[
                        styles.cancelBtn,
                        cancellingOrderId === order._id && {
                          opacity: 0.6,
                        },
                      ]}
                    >
                      <Text style={styles.cancelBtnText}>
                        {cancellingOrderId === order._id
                          ? 'Cancelling...'
                          : 'Cancel Order'}
                      </Text>
                    </TouchableOpacity>
                  </View>
              )}

            {/* Price breakdown */}
            <View style={styles.priceBlock}>

              {/* Subtotal — shown only when discount exists */}
              {order.priceDetails?.discountAmount > 0 && (
                <View style={styles.priceRow}>
                  <Text style={styles.priceLbl}>Subtotal</Text>
                  <Text style={styles.priceVal}>
                    {currencySymbol}
                    {order.priceDetails.subtotal?.toLocaleString('en-IN')}
                  </Text>
                </View>
              )}

              {/* Discount */}
              {order.priceDetails?.discountAmount > 0 && (
                <View style={styles.priceRow}>
                  <Text style={[styles.priceLbl, { color: '#15803d' }]}>
                    Discount{order.couponCode ? ` (${order.couponCode})` : ''}
                  </Text>
                  <Text style={[styles.priceVal, { color: '#15803d' }]}>
                    − {currencySymbol}
                    {order.priceDetails.discountAmount?.toLocaleString('en-IN')}
                  </Text>
                </View>
              )}

              {/* Shipping */}
              {order.priceDetails?.shippingCharge > 0 && (
                <View style={styles.priceRow}>
                  <Text style={styles.priceLbl}>Shipping</Text>
                  <Text style={styles.priceVal}>
                    {currencySymbol}
                    {order.priceDetails.shippingCharge?.toLocaleString('en-IN')}
                  </Text>
                </View>
              )}

              {order.courierInfo && (
                <View
                 //style={{borderTopWidth: 1,borderTopColor: '#f3f4f6',marginTop: 16,paddingTop: 16,}}
                >
                  <CourierTracker courierInfo={order.courierInfo} />
                </View>
              )}

              {/* Total + payment method — separated by a thin rule */}
              <View style={[styles.priceRow, styles.totalRow]}>
                <Text style={[styles.priceLbl, { flex: 1, paddingRight: 8 }]}>
                  Payment:{' '}
                  <Text style={styles.payMethod}>
                    {order.paymentMethod === 'COD'
                      ? 'Cash on Delivery'
                      : 'Online'}
                  </Text>
                  {order.paymentGateway ? (
                    <Text style={styles.payGateway}>
                      {' '}({order.paymentGateway})
                    </Text>
                  ) : null}
                </Text>
                <Text style={styles.totalAmt}>
                  {currencySymbol}
                  {order.priceDetails?.finalAmount?.toLocaleString('en-IN')}
                </Text>
              </View>
              <View style={{alignSelf: 'flex-start' }}>
                <Badge
                  label="Payment"
                  map={PAYMENT_STATUS_STYLES}
                  value={order.paymentStatus ?? 'pending'}
                />
              </View>

            </View>
          </View>
        )}
      </View>
    );
  };

  /* ── Full list ── */
  return (
    <View style={{ flex: 1, backgroundColor: Colors.white,padding:15 }}>
      <FlatList
        data={orders}
        keyExtractor={(item) => item._id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
        refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={[Colors.primary]} // Android
          tintColor={Colors.primary} // iOS
        />
      }
        // refreshing={refreshing}
        // onRefresh={onRefresh}
        // refreshControl={
        //   <RefreshControl
        //     refreshing={refreshing}
        //     onRefresh={onRefresh}
        //     colors={[Colors.primary]}     // Android spinner colour
        //     tintColor={Colors.primary}    // iOS spinner colour
        //   />
        // }
        ListHeaderComponent={
          <View style={styles.listHeader}>
            <View>
              <Text style={styles.listTitle}>My Orders</Text>
              <Text style={styles.listSubtitle}>
                {orders.length} order{orders.length !== 1 ? 's' : ''}
              </Text>
            </View>
             <GradientButton
                        icon={{ type: 'Ionicons', name: 'cart', size: scale(22) }}
                        text={'Continue Shopping'}
                        //style={{ width: '0%', alignSelf: 'center', }}
                        onPress={() =>
                          navigation.navigate('Drawer', {
                            screen: 'Tabs',
                            params: { screen: 'ShopScreen' },
                          })
                        }
                      />
            {/* <TouchableOpacity onPress={() => navigation?.navigate('Shop')}>
              <Text style={styles.continueLink}>Continue Shopping</Text>
            </TouchableOpacity> */}
          </View>
        }
      />
    </View>
  );
};

export default MyOrders;

const styles = StyleSheet.create({

  /* List header */
  listHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  listTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 2,
  },
  listSubtitle: {
    fontSize: 13,
    color: '#6b7280',
  },
  continueLink: {
    fontSize: 13,
    fontWeight: '500',
    color: Colors.primary,
    marginTop: 4,
  },

  /* Card */
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#f3f4f6',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },

  /* Card header */
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  orderNumber: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1f2937',
  },
  badge: {
    borderWidth: 1,
    borderRadius: 99,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },
  metaLine: {
    fontSize: 12,
    color: '#6b7280',
    lineHeight: 17,
  },
  chevron: {
    fontSize: 20,
    color: '#9ca3af',
    marginLeft: 12,
    lineHeight: 24,
  },

  /* Expanded body */
  expandedBody: {
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
    backgroundColor: '#fafafa',
    paddingHorizontal: 16,
    paddingBottom: 16,
  },

  /* Items */
  itemsWrap: {
    gap: 14,
    paddingTop: 14,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  itemThumb: {
    width: 56,
    height: 56,
    borderRadius: 8,
    backgroundColor: '#e5e7eb',
  },
  itemThumbEmpty: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemName: {
    fontSize: 13,
    fontWeight: '500',
    color: '#1f2937',
  },
  itemMeta: {
    fontSize: 11,
    color: '#6b7280',
    marginTop: 2,
  },
  itemPriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 3,
  },
  itemPrice: {
    fontSize: 12,
    fontWeight: '700',
    color: '#374151',
  },
  itemPriceOld: {
    fontSize: 11,
    color: '#9ca3af',
    textDecorationLine: 'line-through',
  },

  /* Address section */
  section: {
    marginTop: 16,
  },
  sectionLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#6b7280',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  sectionText: {
    fontSize: 13,
    color: '#374151',
    lineHeight: 20,
  },

  /* Price block */
  priceBlock: {
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    marginTop: 14,
    paddingTop: 12,
    gap: 6,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  priceLbl: {
    fontSize: 13,
    color: '#6b7280',
  },
  priceVal: {
    fontSize: 13,
    color: '#6b7280',
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
    paddingTop: 10,
    marginTop: 4,
    alignItems: 'flex-start',
  },
  payMethod: {
    fontWeight: '600',
    color: '#374151',
  },
  payGateway: {
    color: '#9ca3af',
    textTransform: 'capitalize',
  },
  totalAmt: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1f2937',
  },

  /* Skeletons */
  skRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  skTitle: {
    height: 12,
    width: 140,
    backgroundColor: '#e5e7eb',
    borderRadius: 4,
  },
  skBadge: {
    height: 12,
    width: 64,
    backgroundColor: '#e5e7eb',
    borderRadius: 99,
  },
  skLine: {
    height: 10,
    backgroundColor: '#e5e7eb',
    borderRadius: 4,
  },

  /* Centered states */
  centeredState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 64,
    paddingHorizontal: 24,
  },
  errorCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#fee2e2',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  errorCircleText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#b91c1c',
  },
  stateMessage: {
    fontSize: 15,
    fontWeight: '500',
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 16,
  },
  emptyIcon: {
    fontSize: 52,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 6,
  },
  emptySubtitle: {
    fontSize: 13,
    color: '#9ca3af',
    textAlign: 'center',
    marginBottom: 24,
  },
  primaryBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 22,
    paddingVertical: 11,
    borderRadius: 8,
  },
  primaryBtnText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },

  cancelledText: {
  fontSize: 11,
  color: '#dc2626',
  marginTop: 4,
  },

  cancelBtnWrap: {
    alignItems: 'flex-end',
    marginTop: 16,
  },

  cancelBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#fca5a5',
    //backgroundColor:Colors.white,
     backgroundColor: '#fef2f2',
  },

  cancelBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textRed700,
  },
  remedyKitBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#c4b5fd',
    backgroundColor: '#f5f3ff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  remedyKitBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.primary,
    letterSpacing: 0.3,
  },
});