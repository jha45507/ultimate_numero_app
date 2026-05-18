// screens/shop/WishlistScreen.js
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from '../../common/icons'; // adjust path to your Icon wrapper
import { Colors } from '../../common/color';
import { formatProductImageURL } from '../../utils/formatImageURL';
import { imgPlaceholder } from '../../common/images';
import {
  fetchWishlist,
  toggleWishlistItem,
  selectWishlist,
} from '../../store/shop/wishlistSlice';
import { selectUser } from '../../store/userSlice';
import GradientButton from '../../common/gradientBtn';
import { scale } from 'react-native-size-matters';

const WishlistScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const items = useSelector(selectWishlist); // state.wishlist.wishlist
  const loading = useSelector(s => s.wishlist.loading);
  const user = useSelector(selectUser);

  const isIndian = String(user?.countryCode) === '91';
  const currency = isIndian ? 'INR' : 'USD';
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    dispatch(fetchWishlist());
    setRefreshing(false);
  };

  // Fetch wishlist from API on mount
  useEffect(() => {
    dispatch(fetchWishlist());
  }, [dispatch]);

  const format = num => num?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  // toggleWishlistItem sees it exists → calls removeFromWishlist API → updates state
  const handleRemove = item => {
    dispatch(toggleWishlistItem(item));
  };

  const handleViewProduct = item => {
    navigation.navigate('ProductDetails', { product: item });
  };

  const renderItem = ({ item }) => {
    const price = item.price?.[currency] ?? item.price?.INR ?? 0;
    const discountPrice =
      item.discountPrice?.[currency] ?? item.discountPrice?.INR ?? price;
    const hasDiscount = discountPrice < price;

    return (
      <View style={styles.card}>
        {/* Top row: image + info */}
        <View style={styles.topRow}>
          <View style={styles.imageWrapper}>
            <Image
              source={
                item.images?.length
                  ? { uri: formatProductImageURL(item.images[0]) }
                  : imgPlaceholder
              }
              style={styles.image}
              resizeMode="cover"
            />
          </View>

          <View style={styles.info}>
            <Text numberOfLines={2} style={styles.name}>
              {item.name}
            </Text>
            <View style={styles.priceRow}>
              <Text style={styles.discountPrice}>
                {currency === 'INR' ? '₹' : '$'}
                {format(discountPrice)}
              </Text>
              {hasDiscount && (
                <Text style={styles.originalPrice}>
                  {currency === 'INR' ? '₹' : '$'}
                  {format(price)}
                </Text>
              )}
            </View>
          </View>
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Action buttons — exactly matching screenshot */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => handleViewProduct(item)}
            activeOpacity={0.7}
          >
            <Icon
              type="FontAwesome"
              name="shopping-cart"
              size={15}
              color={Colors.primary}
            />
            <Text style={[styles.actionText, { color: Colors.primary }]}>
              View Product
            </Text>
          </TouchableOpacity>

          <View style={styles.verticalDivider} />

          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => handleRemove(item)}
            activeOpacity={0.7}
          >
            <Icon
              type="FontAwesome"
              name="trash"
              size={15}
              color={Colors.textRed700}
            />
            <Text style={[styles.actionText, { color: Colors.textRed700 }]}>
              Remove
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {items.length !== 0 && (
        <View style={styles.headerBox}>
          <Text style={styles.title}>My Wishlist</Text>
          <Text style={styles.subTitle}>
            {items.length} {items.length === 1 ? 'item saved' : 'items saved'}
          </Text>
        </View>
      )}

      {/* Loading */}
      {loading && items.length === 0 ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={Colors.primary} />
        </View>
      ) : (!items || items.length === 0)? (
        /* Empty state */
        <View style={styles.emptyContainer}>
          <Icon type="FontAwesome" name="heart-o" size={64} color="#ddd" />
          <Text style={styles.emptyTitle}>Your wishlist is empty</Text>
          <Text style={styles.emptySubtitle}>
            Tap the ❤️ on any product to save it here
          </Text>
          <GradientButton
            icon={{ type: 'Ionicons', name: 'cart', size: scale(22) }}
            text={'Continue Shopping'}
            style={{ width: '80%', alignSelf: 'center' }}
            onPress={() =>
              navigation.navigate('Drawer', {
                screen: 'Tabs',
                params: { screen: 'ShopScreen' },
              })
            }
          />
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={item => item._id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
           refreshControl={
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={onRefresh}
                  tintColor={Colors.primary}        // iOS
                  colors={[Colors.primary]}         // Android
                />
              }
          // refreshing={refreshing}
          // onRefresh={onRefresh}
          // colors={Colors.primary} // Android
          // tintColor={Colors.primary} // iOS
        />
      )}
    </SafeAreaView>
  );
};

export default WishlistScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: '#f5f5f5',
    backgroundColor: Colors.white,
  },

  /* ── Header ── */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderColor: '#eee',
    elevation: 2,
  },
  backBtn: {
    marginRight: 12,
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  headerCount: {
    fontSize: 13,
    color: '#888',
    fontWeight: '500',
  },

  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* ── List ── */
  listContent: {
    // padding: 14,
    paddingBottom: 30,
    paddingHorizontal: 14,
  },

  /* ── Card — matches screenshot exactly ── */
  card: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    marginTop: 2,
    borderWidth: 1,
    borderColor: '#eee',
  },

  topRow: {
    flexDirection: 'row',
    padding: 14,
    alignItems: 'center',
  },
  imageWrapper: {
    width: 80,
    height: 80,
    borderRadius: 12,
    backgroundColor: '#f0f0f0',
    overflow: 'hidden',
    marginRight: 14,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1a1a1a',
    lineHeight: 20,
    marginBottom: 8,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  discountPrice: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.primary,
    marginRight: 8,
  },
  originalPrice: {
    fontSize: 13,
    color: '#bbb',
    textDecorationLine: 'line-through',
    fontWeight: '500',
  },

  divider: {
    height: 1,
    backgroundColor: '#f0f0f0',
  },

  /* Action row */
  actions: {
    flexDirection: 'row',
    height: 46,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionText: {
    fontSize: 13,
    fontWeight: '600',
    marginLeft: 6,
  },
  verticalDivider: {
    width: 1,
    backgroundColor: '#f0f0f0',
    marginVertical: 10,
  },

  /* Empty state */
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    bottom: 60,

    //paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
    marginTop: 20,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    marginBottom: 28,
  },
  shopBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 12,
  },
  shopBtnText: {
    color: Colors.white,
    fontWeight: '700',
    fontSize: 15,
  },
  headerBox: {
    paddingHorizontal: 16,
    //paddingTop: 10,
    //paddingBottom: 12,
    // backgroundColor: '#f5f5f5', // same as screen bg for smooth look,
    bottom: 30,
    backgroundColor: Colors.white,
  },

  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1a1a1a',
  },

  subTitle: {
    marginTop: 4,
    fontSize: 13,
    color: '#777',
    fontWeight: '500',
  },
});
