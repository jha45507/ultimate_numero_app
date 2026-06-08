// ── Remedy Details Screen ─────────────────────────────────────────────
// src/screens/shop/RemedyKitDetails.jsx

import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  ActivityIndicator,
} from 'react-native';

import { useRoute, useNavigation } from '@react-navigation/native';
import { moderateScale, ms, scale } from 'react-native-size-matters';

import Swiper from 'react-native-swiper';
import { Colors } from '../../../common/color';
import { fs } from '../../../common/fontSize';
import Icon from '../../../common/icons';
import { formatProductImageURL } from '../../../utils/formatImageURL';
import {
  selectRemedyKit,
  selectRemedyKitError,
  selectRemedyKitLoading,
  fetchRemedyKit,
} from '../../../store/shop/remedyKitSlice';
import { useDispatch, useSelector } from 'react-redux';
import useCurrency from '../../../hooks/useCurrency';
import { selectNumeroInsights } from '../../../store/numeroInsightsSlice';
import { Button } from '../../../common/input';
import RatingStars from '../commonComponents/ratingStars';

const RemedyKitDetails = ({ navigation, route }) => {
  const dispatch = useDispatch();
  const { currency, currencySymbol, getPrice, getDiscountPrice } = useCurrency();

  const remedyKit = useSelector(selectRemedyKit);
  const loading = useSelector(selectRemedyKitLoading);
  const error = useSelector(selectRemedyKitError);
  const insights = useSelector(selectNumeroInsights);

  const missingNumbers = insights?.loShuGridData?.missingNumbers || [];
    const capitalize = (text) => {
    if (!text) return '';
        return text.charAt(0).toUpperCase() + text.slice(1);
    };

  // const { currencySymbol } = useCurrency();

  // ── ADD THIS: fetch on mount (missing in RN) ──
  // useEffect(() => {
  //   if (missingNumbers.length > 0) {
  //     dispatch(fetchRemedyKit({ missingNumber: missingNumbers }));
  //   }
  // }, []);

  if (!remedyKit) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No Remedy Kit Found</Text>
      </View>
    );
  }

  // const categories = Object.keys(remedyKit.items || {});
  const allItems = Array.isArray(remedyKit?.items)
  ? remedyKit.items
  : [];

  // const totalSavings =
  //   (remedyKit.itemTotal?.[currency] || 0) - (remedyKit.itemDiscountTotal?.[currency] || 0);
  const itemTotalNum = getPrice(remedyKit.itemTotal);
  const itemDiscountTotalNum =
    getDiscountPrice(remedyKit.itemDiscountTotal);

  const totalSavings =
    itemTotalNum - itemDiscountTotalNum;

  const savingsPercent =
    totalSavings > 0
      ? Math.round((totalSavings / remedyKit.itemTotal?.[currency]) * 100)
      : 0;


  // if (loading) {
  //   return (
  //     <View style={[styles.emptyContainer, { backgroundColor: '#F8FAFC' }]}>
  //       <ActivityIndicator size="large" color={Colors.primary} />
  //       <Text style={{ marginTop: ms(12), color: '#6B7280', fontSize: fs.sm }}>
  //         Loading your remedy kit...
  //       </Text>
  //     </View>
  //   );
  // }

  // // ── ADD THIS: Error state with retry (missing in RN) ──
  // if (error) {
  //   return (
  //     <View style={[styles.emptyContainer, { backgroundColor: '#F8FAFC', paddingHorizontal: ms(24) }]}>
  //       <Text style={{ fontSize: scale(40), marginBottom: ms(12) }}>⚠️</Text>
  //       <Text style={{ fontSize: scale(16), fontWeight: '600', color: '#EF4444', marginBottom: ms(8) }}>
  //         Failed to load remedy kit
  //       </Text>
  //       <Text style={{ color: '#6B7280', fontSize: fs.sm, textAlign: 'center', marginBottom: ms(20) }}>
  //         {error}
  //       </Text>
  //       <TouchableOpacity
  //         onPress={() => dispatch(fetchRemedyKit({ missingNumber: missingNumbers }))}
  //         style={{
  //           backgroundColor: Colors.primary,
  //           paddingHorizontal: ms(24),
  //           paddingVertical: ms(12),
  //           borderRadius: ms(12),
  //         }}
  //       >
  //         <Text style={{ color: '#fff', fontWeight: '700', fontSize: fs.sm }}>Retry</Text>
  //       </TouchableOpacity>
  //     </View>
  //   );
  // }

  // // ── ADD THIS: Empty state with navigation (missing in RN, was only plain text before) ──
  // const hasItems = Array.isArray(remedyKit?.items) && remedyKit.items.length > 0;
  // if (!remedyKit || !hasItems) {
  //   return (
  //     <View style={[styles.emptyContainer, { backgroundColor: '#F8FAFC', paddingHorizontal: ms(24) }]}>
  //       <Text style={{ fontSize: scale(48), marginBottom: ms(16) }}>📦</Text>
  //       <Text style={{ fontSize: scale(18), fontWeight: '700', color: '#374151', marginBottom: ms(8) }}>
  //         No Remedy Kit Found
  //       </Text>
  //       <Text style={{
  //         color: '#6B7280',
  //         fontSize: fs.sm,
  //         textAlign: 'center',
  //         lineHeight: ms(22),
  //         marginBottom: ms(24),
  //       }}>
  //         Complete your Lo Shu Grid analysis first to generate a personalized remedy kit based on your missing numbers.
  //       </Text>
  //       <TouchableOpacity
  //         onPress={() => navigation.navigate('LoShuGrid')} // update route name as per your navigator
  //         style={{
  //           backgroundColor: Colors.primary,
  //           paddingHorizontal: ms(24),
  //           paddingVertical: ms(12),
  //           borderRadius: ms(12),
  //         }}
  //       >
  //         <Text style={{ color: '#fff', fontWeight: '700', fontSize: fs.sm }}>View Lo Shu Grid</Text>
  //       </TouchableOpacity>
  //     </View>
  //   );
  // }

  return (
    <View style={styles.container}>
      {/* Header */}

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: ms(30),
        }}
      >
        {/* Hero Card */}
        <View style={styles.heroCard}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>✨ Personalized For You</Text>
          </View>

          <Text style={styles.heroTitle}>Your Numerology Remedy Kit</Text>

          <Text style={styles.heroSubtitle}>
            A curated collection of sacred items selected based on your
            numerology profile to balance your missing energies and attract
            positive cosmic vibrations.
          </Text>

          <Text
            style={{
              color: '#6B7280',
              fontSize: fs.sl,
              marginTop: 10,
              fontWeight: '600',
            }}
          >
            Balancing Numbers:
          </Text>
          <View style={styles.numberRow}>
            {remedyKit?.missingNumber?.map(num => (
              <View key={num} style={styles.numberBadge}>
                <Text style={styles.numberText}>{num}</Text>
              </View>
            ))}
          </View>

          <View style={styles.priceCard}>
            {/* TOTAL PRICE */}
            <View>
              <Text style={styles.priceLabel}>Total Price</Text>

              <View
                style={[
                  styles.priceRow,
                  {
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                  },
                ]}
              >
                <Text style={styles.discountPrice}>
                  {currencySymbol}
                  {itemDiscountTotalNum?.toLocaleString('en-IN')}
                </Text>

                <Text style={styles.originalPrice}>
                  {currencySymbol}
                 {itemTotalNum?.toLocaleString('en-IN')}
                </Text>
              </View>
            </View>

            {/* VERTICAL LINE */}
            <View style={styles.verticalDivider} />

            {/* TOTAL ITEMS */}
            <View>
              <Text style={styles.priceLabel}>Items</Text>

              <Text style={styles.itemsCount}>
                {/* {Object.values(remedyKit?.items || {})?.flat()?.length || 0} */}
                {allItems.length || 0}

                <Text style={styles.itemsText}> items</Text>
              </Text>
            </View>

            {/* PERCENTAGE */}
            {savingsPercent > 0 && (
              <View style={styles.offBadge}>
                <Text style={styles.offText}>{savingsPercent}% OFF</Text>
              </View>
            )}
          </View>

          <Button text={'Order Now'} onPress={() => navigation.navigate('RemedyKitCheckoutPage')} />
        </View>

        {/* Categories */}
        {/* {categories.map(category => {
          const items = remedyKit.items[category]; */}

          {/* return ( */}
            <View  style={styles.section}>
              <View style={styles.sectionHeader}>
                <View style={styles.sectionBar} />

                <Text style={styles.sectionTitle}>Kit Items</Text>

                <Text style={styles.sectionCount}>
                  ({allItems?.length || 0} items)
                </Text>
              </View>
              {/* {Array.isArray(items) &&
                items.map((item, index) => { */}
              {allItems.map((item, index) => {
                  // prevent undefined/null item crash
                  if (!item) return null;

                  console.log('item => ', item);

                  const outOfStock = item?.stock === 0;

                  // safer images array
                  const images = Array.isArray(item?.images)
                    ? item.images.filter(Boolean)
                    : [];

                  return (
                    <View
                      key={item?._id?.toString() || index.toString()}
                      style={styles.productCard}
                    >
                      {/* Swiper */}
                      <View style={styles.swiperWrapper}>
                        {images.length > 0 ? (
                          <Swiper
                            autoplay={false}
                            loop={false}
                            removeClippedSubviews={false}
                            dotStyle={styles.dot}
                            activeDotStyle={styles.activeDot}
                            paginationStyle={{
                              bottom: ms(8),
                            }}
                          >
                            {images.map((img, idx) => {
                              const imageUrl = formatProductImageURL(img);

                              console.log('imageUrl => ', imageUrl);

                              return (
                                <View key={idx.toString()} style={{ flex: 1 }}>
                                  <Image
                                    source={{
                                      uri: imageUrl,
                                    }}
                                    style={styles.productImage}
                                    resizeMode="cover"
                                  />
                                </View>
                              );
                            })}
                          </Swiper>
                        ) : (
                          <View style={styles.noImage}>
                            <Icon
                              type="Ionicons"
                              name="image-outline"
                              size={40}
                              color="#bbb"
                            />
                          </View>
                        )}
                      </View>

                      {/* Content */}
                      <View style={styles.productContent}>
                        <View style={styles.topRow}>
                          <View style={{ flex: 1 }}>
                            <Text style={styles.categoryText}>
                              {item?.impact?.join(', ') || ''}
                            </Text>

                            <Text style={styles.productTitle}>
                              {item?.name || 'No Name'}
                            </Text>
                          </View>

                          {/* <View style={styles.missingBadge}>
                            <Text style={styles.missingBadgeText}>
                              {item?.missingNumber || '-'}
                            </Text>
                          </View> */}
                          <View style={styles.missingWrapper}>
                            {/* <View style={styles.missingBadge}> */}
                            <View
                              style={[
                                styles.missingBadge,
                                String(item?.missingNumber || '').length === 1
                                  ? styles.singleMissingBadge
                                  : styles.multiMissingBadge,
                              ]}
                            >
                              <Text style={styles.missingBadgeText}>
                                {/* {item?.missingNumber || '-'} */}
                                {item?.missingNumber?.toString() || '-'}
                              </Text>
                            </View>

                            <Text style={styles.missingSmallText}>Missing</Text>

                            <Text style={styles.missingSmallText}>no.</Text>
                          </View>
                        </View>

                        {!!item?.rating && (
                          <View style={styles.ratingRow}>
                            <RatingStars
                              rating={item?.rating || 4}
                              reviewCount={item?.reviewCount || 0}
                            />
                          </View>
                        )}

                        <Text style={styles.description}>
                          {item?.shortDescription || 'No description available'}
                        </Text>

                        {Array.isArray(item?.tags) && item.tags.length > 0 && (
                          <FlatList
                            data={item.tags}
                            horizontal
                            keyExtractor={(tag, idx) => `${tag}-${idx}`}
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={{
                              gap: ms(6),
                              marginTop: ms(10),
                            }}
                            renderItem={({ item: tag }) => (
                              <View style={styles.tag}>
                                <Text style={styles.tagText}>{capitalize(tag)}</Text>
                              </View>
                            )}
                          />
                        )}

                        <View style={styles.bottomRow}>
                          <View>
                            <View style={styles.priceBottomRow}>
                              <Text style={styles.mainPrice}>
                                {currencySymbol}
                                {getDiscountPrice(item?.discountPrice)?.toLocaleString('en-IN')}
                                 {/* {currencySymbol === '$'
                                  ? item?.discountPrice?.USD || item?.price?.USD || 0
                                  : item?.discountPrice?.INR || item?.price?.INR || 0} */}
                                {/* {item?.discountPrice.INR || item?.price || 0} */}
                              </Text>

                              {!!item?.discountPrice && (
                                <Text style={styles.cutPrice}>
                                  {currencySymbol}
                                  {getPrice(item?.price)?.toLocaleString('en-IN')}
                                  {/* {currencySymbol === '$'
                                    ? item?.price?.USD || 0
                                    : item?.price?.INR || 0} */}
                                </Text>
                              )}
                              <Text
                                style={[
                                  styles.stockText,
                                  {
                                    color: outOfStock ? '#DC2626' : '#16A34A',
                                  },
                                ]}
                              >
                                {outOfStock
                                  ? 'Out of Stock'
                                  : `In Stock (${item?.stock || 0})`}
                              </Text>
                            </View>
                          </View>
                        </View>
                      </View>
                    </View>
                  );
                })}
            </View>
          {/* ); */}
        {/* })} */}

        <View style={styles.transformCard}>
          <Text style={styles.transformTitle}>
            Ready to Transform Your Life?
          </Text>

          <Text style={styles.transformSubtitle}>
            Order your personalized remedy kit today and start your spiritual
            journey.
          </Text>

          <View style={styles.summaryRow}>
            {/* Total Items */}
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Total Items</Text>

              <Text style={styles.summaryValue}>
                {allItems?.length || 0} items
              </Text>
            </View>

            {/* You Save */}
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>You Save</Text>

              <Text style={styles.saveAmount}>
                {currencySymbol}
                {totalSavings?.toLocaleString()}
              </Text>
            </View>

            {/* Total Amount */}
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Total Amount</Text>

              <Text style={styles.totalAmount}>
                {currencySymbol}
               {itemDiscountTotalNum?.toLocaleString('en-IN')}
              </Text>

              <Text style={styles.oldAmount}>
                {currencySymbol}
                {itemTotalNum?.toLocaleString('en-IN')}
              </Text>
            </View>
          </View>
          <Button text={'Order Now'} onPress={() => navigation.navigate('RemedyKitCheckoutPage')} />
        </View>
      </ScrollView>
    </View>
  );
};

export default RemedyKitDetails;

// ── Styles ───────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  header: {
    backgroundColor: '#fff',
    paddingHorizontal: ms(16),
    paddingVertical: ms(14),

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },

  headerTitle: {
    fontSize: scale(17),
    fontWeight: '700',
    color: '#111827',
  },

  heroCard: {
    backgroundColor: '#fff',
    margin: ms(16),
    borderRadius: ms(20),
    padding: ms(18),

    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowRadius: 5,
  },

  badge: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.primary + '15',
    paddingHorizontal: ms(12),
    paddingVertical: ms(5),
    borderRadius: ms(50),
    marginBottom: ms(12),
  },

  badgeText: {
    color: Colors.primary,
    fontWeight: '700',
    fontSize: fs.xs,
  },

  heroTitle: {
    fontSize: scale(18),
    fontWeight: '700',
    color: '#111827',
    marginBottom: ms(8),
  },

  heroSubtitle: {
    color: '#6B7280',
    fontSize: fs.sm,
    lineHeight: ms(22),
  },

  numberRow: {
    flexDirection: 'row',
    gap: ms(10),
    marginTop: ms(10),
    marginBottom: ms(18),
  },

  numberBadge: {
    width: ms(42),
    height: ms(42),
    borderRadius: ms(50),
    backgroundColor: Colors.primary,

    alignItems: 'center',
    justifyContent: 'center',
  },

  numberText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: scale(16),
  },

  priceCard: {
    backgroundColor: '#F9FAFB',
    borderRadius: ms(14),
    padding: ms(14),

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  priceLabel: {
    color: '#6B7280',
    fontSize: fs.xs,
    marginBottom: ms(4),
  },

  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ms(8),
  },

  discountPrice: {
    color: Colors.primary,
    fontSize: scale(18),
    fontWeight: '700',
  },

  originalPrice: {
    color: '#9CA3AF',
    textDecorationLine: 'line-through',
    fontSize: scale(12),
  },

  offBadge: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: ms(12),
    paddingVertical: ms(6),
    borderRadius: ms(50),
  },

  offText: {
    color: '#15803D',
    fontWeight: '700',
    fontSize: fs.xs,
  },

  section: {
    marginBottom: ms(10),
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: ms(16),
    marginBottom: ms(12),
  },

  sectionBar: {
    width: ms(4),
    height: ms(24),
    borderRadius: ms(10),
    backgroundColor: Colors.primary,
    marginRight: ms(10),
  },

  sectionTitle: {
    fontSize: scale(18),
    fontWeight: '700',
    color: '#111827',
    textTransform: 'capitalize',
  },

  sectionCount: {
    marginLeft: ms(6),
    color: '#6B7280',
  },

  productCard: {
    backgroundColor: '#fff',
    marginHorizontal: ms(16),
    marginBottom: ms(16),
    borderRadius: ms(18),
    overflow: 'hidden',

    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowRadius: 5,
  },

  swiperWrapper: {
    height: ms(240),
    backgroundColor: '#F3F4F6',
  },

  productImage: {
    width: '100%',
    height: '100%',
  },

  noImage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  dot: {
    backgroundColor: 'rgba(255,255,255,0.5)',
    width: ms(6),
    height: ms(6),
    borderRadius: ms(20),
  },

  activeDot: {
    backgroundColor: '#fff',
    width: ms(18),
    height: ms(6),
    borderRadius: ms(20),
  },

  productContent: {
    padding: ms(16),
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: ms(12),
  },

  categoryText: {
    color: Colors.primary,
    textTransform: 'uppercase',
    fontWeight: '700',
    fontSize: fs.xs,
    marginBottom: ms(5),
  },

  productTitle: {
    color: '#111827',
    fontSize: scale(18),
    fontWeight: '700',
  },

  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: ms(10),
  },

  ratingText: {
    marginLeft: ms(4),
    fontWeight: '700',
    color: '#111827',
  },

  reviewText: {
    marginLeft: ms(4),
    color: '#6B7280',
    fontSize: fs.xs,
  },

  description: {
    marginTop: ms(10),
    color: '#4B5563',
    lineHeight: ms(22),
    fontSize: fs.sm,
  },

  tag: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: ms(10),
    paddingVertical: ms(5),
    borderRadius: ms(50),
  },

  tagText: {
    color: '#4B5563',
    fontSize: fs.xs,
    fontWeight: '500',
  },

  bottomRow: {
    marginTop: ms(18),

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  priceBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ms(8),
  },

  mainPrice: {
    color: Colors.primary,
    fontWeight: '700',
    fontSize: scale(18),
  },

  cutPrice: {
    color: '#9CA3AF',
    textDecorationLine: 'line-through',
    fontSize: fs.sm,
  },

  stockText: {
    //marginTop: ms(4),
    fontWeight: '600',
    fontSize: fs.xs,
  },

  buyBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: ms(18),
    paddingVertical: ms(12),
    borderRadius: ms(12),
  },

  buyBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: fs.sm,
  },

  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  emptyText: {
    fontSize: scale(18),
    fontWeight: '600',
  },
  transformCard: {
    backgroundColor: '#F8F5FB',
    marginHorizontal: ms(16),
    // marginTop: ms(10),
    marginBottom: ms(30),

    borderRadius: ms(26),
    padding: ms(22),

    borderWidth: 1,
    borderColor: '#E9D5FF',

    // shadowColor: '#7C3AED',
    // shadowOpacity: 0.08,
    // shadowRadius: 12,
    // shadowOffset: {
    //   width: 0,
    //   height: 6,
    // },

    elevation: 2,
  },

  transformTitle: {
    fontSize: scale(18),
    fontWeight: '800',
    color: '#111827',
    lineHeight: ms(34),
  },

  transformSubtitle: {
    //marginTop: ms(12),
    color: '#8C8C8C',
    fontSize: scale(12),
    //lineHeight: ms(28),
    fontWeight: '500',
  },

  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: ms(10),
  },

  summaryItem: {
    flex: 1,
  },

  summaryLabel: {
    color: '#9CA3AF',
    fontSize: scale(12),
    marginBottom: ms(8),
    fontWeight: '500',
  },

  summaryValue: {
    color: '#2D2D2D',
    fontSize: scale(16),
    fontWeight: '700',
  },

  saveAmount: {
    color: '#34A853',
    fontSize: scale(16),
    fontWeight: '800',
  },

  totalAmount: {
    color: '#7C2AE8',
    fontSize: scale(16),
    fontWeight: '800',
  },

  oldAmount: {
    marginTop: ms(6),
    color: '#B0B0B0',
    textDecorationLine: 'line-through',
    fontSize: scale(12),
    fontWeight: '600',
  },

  orderButton: {
    marginTop: ms(30),

    backgroundColor: '#7C2AE8',
    height: ms(72),

    borderRadius: ms(22),

    alignItems: 'center',
    justifyContent: 'center',

    // shadowColor: '#7C2AE8',
    // shadowOpacity: 0.35,
    // shadowRadius: 16,
    // shadowOffset: {
    //   width: 0,
    //   height: 10,
    // },

    elevation: 8,
  },

  orderButtonText: {
    color: '#fff',
    fontSize: scale(22),
    fontWeight: '800',
  },
  leftPriceSection: {
    flex: 0.8,
    justifyContent: 'center',
  },

  rightPriceSection: {
    flex: 1.5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  verticalDivider: {
    width: 1,
    height: ms(55),
    backgroundColor: '#E5E7EB',
    //marginRight: ms(16),
  },

  itemsCount: {
    fontSize: scale(18),
    fontWeight: '800',
    color: '#111827',
  },

  itemsText: {
    fontSize: scale(15),
    fontWeight: '600',
    color: '#6B7280',
  },

  missingWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  missingBadge: {
    width: ms(42),
    height: ms(42),
    borderRadius: ms(100),

    backgroundColor: '#F3E8FF',
    borderWidth: 2,
    borderColor: '#D8B4FE',

    alignItems: 'center',
    justifyContent: 'center',
  },

  missingBadgeText: {
    color: Colors.primary,
    fontWeight: '800',
    fontSize: scale(16),
  },

  missingSmallText: {
    color: '#A3A3A3',
    fontSize: scale(11),
    fontWeight: '600',
  },
  singleMissingBadge: {
    width: ms(42),
    borderRadius: ms(100),
  },

  multiMissingBadge: {
    width: 'auto',
    borderRadius: ms(100),
    justifyContent: 'center',
    padding: 5,
  },
});
