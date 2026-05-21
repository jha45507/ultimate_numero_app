// src/screens/homeScreen/RemedyKitCard.jsx
import React, { memo } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { moderateScale, ms, scale } from 'react-native-size-matters';
import { Colors } from '../../../common/color';
import { fs } from '../../../common/fontSize';
import Icon from '../../../common/icons';
import { selectRemedyKit, selectRemedyKitLoading } from '../../../store/shop/remedyKitSlice';
import { formatProductImageURL } from '../../../utils/formatImageURL';
import useCurrency from '../../../hooks/useCurrency';

// import { Colors } from '../common/color';
// import { fs } from '../common/fontSize';
// import Icon from '../common/icons';

// import { selectRemedyKit, selectRemedyKitLoading } from '../store/shop/remedyKitSlice';
// import { formatProductImageURL } from '../utils/formatImageURL';
// import useCurrency from '../hooks/useCurrency';

const RemedyKitCard = () => {
  const navigation = useNavigation();
  const remedyKit = useSelector(selectRemedyKit);
  const loading = useSelector(selectRemedyKitLoading);
  const { currency, currencySymbol } = useCurrency();

  // ── Guard: nothing to show ───────────────────────────────────────────────
  if (!remedyKit || !remedyKit.missingNumber?.length) return null;

  // ── Derived data ─────────────────────────────────────────────────────────
  const allProducts = Object.values(remedyKit.items || {}).flat();
  const displayImages = allProducts.slice(0, 4).map(p => p?.images?.[0]).filter(Boolean);
  const originalPrice = remedyKit.itemTotal || 0;
  const discountPrice = remedyKit.itemDiscountTotal || 0;

  const handlePress = () => {
    navigation.navigate('RemedyKitDetails',{ remedyKit });
  };


  // ── Loading skeleton ─────────────────────────────────────────────────────
  if (loading) {
    return (
      <View style={[styles.card, { opacity: 0.6 }]}>
        <View style={[styles.skeleton, { width: '50%', height: ms(22), alignSelf: 'center', borderRadius: ms(50), marginBottom: ms(12) }]} />
        <View style={[styles.skeleton, { width: '70%', height: ms(16), alignSelf: 'center', marginBottom: ms(8) }]} />
        <View style={[styles.skeleton, { width: '50%', height: ms(12), alignSelf: 'center', marginBottom: ms(16) }]} />
        <View style={[styles.skeleton, { height: ms(140), borderRadius: ms(12), marginBottom: ms(12) }]} />
        <View style={[styles.skeleton, { height: ms(40), borderRadius: ms(10) }]} />
      </View>
    );
  }

  // ── Image grid ───────────────────────────────────────────────────────────
  const renderImages = () => {
    if (displayImages.length === 0) return null;

    if (displayImages.length === 1) {
      return (
        <Image
          source={{ uri: formatProductImageURL(displayImages[0]) }}
          style={styles.imageFull}
          resizeMode="cover"
        />
      );
    }

    if (displayImages.length === 2) {
      return (
        <View style={styles.imageRow}>
          {displayImages.map((img, idx) => (
            <Image
              key={idx}
              source={{ uri: formatProductImageURL(img) }}
              style={styles.imageHalf}
              resizeMode="cover"
            />
          ))}
        </View>
      );
    }

    // 3 or 4 images — big left + 2 small right, with +N badge
    return (
      <View style={styles.imageRow}>
        <Image
          source={{ uri: formatProductImageURL(displayImages[0]) }}
          style={styles.imageLeft}
          resizeMode="cover"
        />
        <View style={styles.imageRightCol}>
          {displayImages.slice(1, 3).map((img, idx) => (
            <View key={idx} style={{ position: 'relative' }}>
              <Image
                source={{ uri: formatProductImageURL(img) }}
                style={styles.imageSmall}
                resizeMode="cover"
              />
              {idx === 1 && allProducts.length > 3 && (
                <View style={styles.moreBadge}>
                  <Text style={styles.moreBadgeText}>+{allProducts.length - 3}</Text>
                </View>
              )}
            </View>
          ))}
        </View>
      </View>
    );
  };

  // ── Render ───────────────────────────────────────────────────────────────
  return (
    <View style={styles.card}>

      {/* ── Personalisation badge ── */}
      <View style={styles.badgeRow}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>✨  Personalized For You</Text>
        </View>
      </View>

      {/* ── Title (tappable) ── */}
      <TouchableOpacity onPress={handlePress} activeOpacity={0.75}>
        <Text style={styles.title}>Your Personal Remedy Kit</Text>
        <Text style={styles.subtitle}>
          Specially designed for missing numbers:{' '}
          <Text style={styles.missingNumbers}>
            {remedyKit.missingNumber.join(', ')}
          </Text>
        </Text>
      </TouchableOpacity>

      {/* ── Images (tappable) ── */}
      <TouchableOpacity onPress={handlePress} activeOpacity={0.85} style={styles.imageWrapper}>
        {renderImages()}
      </TouchableOpacity>

      {/* ── Kit details ── */}
      <View style={styles.detailsContainer}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Total Items:</Text>
          <Text style={styles.detailValue}>{remedyKit.itemCount}</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Kit Price:</Text>
          <View style={styles.priceRow}>
            <Text style={styles.discountPrice}>
              {currencySymbol}{discountPrice}
            </Text>
            <Text style={styles.originalPrice}>
              {currencySymbol}{originalPrice?.toLocaleString('en-IN')}
            </Text>
            
          </View>
        </View>
      </View>

      {/* ── Action buttons ── */}
      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.buyButton} onPress={handlePress} activeOpacity={0.85}>
          <Icon type="Ionicons" name="cart-outline" size={ms(16)} color="#fff" style={{ marginRight: ms(6) }} />
          <Text style={styles.buyButtonText}>Buy Now</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.detailsButton} onPress={handlePress} activeOpacity={0.85}>
          <Text style={styles.detailsButtonText}>View Details</Text>
        </TouchableOpacity>
      </View>

      {/* ── Footer note ── */}
      <View style={styles.footer}>
        <Icon
          type="Ionicons"
          name="checkmark-circle-outline"
          size={ms(14)}
          color={Colors.primary}
          style={{ marginRight: ms(5) }}
        />
        <Text style={styles.footerText}>
          This kit includes remedies curated based on your Lo Shu Grid analysis
        </Text>
      </View>

    </View>
  );
};

export default memo(RemedyKitCard);

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: moderateScale(12),
    padding: moderateScale(16),
    marginBottom: ms(20),
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },

  // Skeleton
  skeleton: {
    backgroundColor: '#E5E7EB',
    marginBottom: ms(8),
  },

  // Badge
  badgeRow: {
    alignItems: 'center',
    marginBottom: ms(12),
  },
  badge: {
    backgroundColor: Colors.primary + '1A', // 10% opacity tint
    paddingHorizontal: ms(14),
    paddingVertical: ms(5),
    borderRadius: ms(50),
  },
  badgeText: {
    color: Colors.primary,
    fontSize: fs.xs,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },

  // Title
  title: {
    fontSize: scale(16),
    fontWeight: '700',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: ms(4),
  },
  subtitle: {
    fontSize: fs.xs,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: ms(14),
  },
  missingNumbers: {
    fontWeight: '700',
    color: Colors.primary,
  },

  // Images
  imageWrapper: {
    marginBottom: ms(14),
    borderRadius: ms(12),
    overflow: 'hidden',
  },
  imageFull: {
    width: '100%',
    height: ms(160),
    borderRadius: ms(12),
  },
  imageRow: {
    flexDirection: 'row',
    gap: ms(6),
  },
  imageHalf: {
    flex: 1,
    height: ms(130),
    borderRadius: ms(10),
  },
  imageLeft: {
    flex: 1,
    height: ms(160),
    borderRadius: ms(10),
  },
  imageRightCol: {
    flex: 1,
    justifyContent: 'space-between',
    gap: ms(6),
  },
  imageSmall: {
    height: ms(76),
    borderRadius: ms(10),
  },
  moreBadge: {
    position: 'absolute',
    bottom: ms(6),
    right: ms(6),
    backgroundColor: 'rgba(0,0,0,0.65)',
    borderRadius: ms(50),
    paddingHorizontal: ms(8),
    paddingVertical: ms(2),
  },
  moreBadgeText: {
    color: '#fff',
    fontSize: fs.xs,
    fontWeight: '600',
  },

  // Details
  detailsContainer: {
    gap: ms(8),
    marginBottom: ms(14),
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: ms(8),
    paddingHorizontal: ms(12),
    paddingVertical: ms(10),
  },
  detailLabel: {
    fontSize: fs.sm,
    fontWeight: '500',
    color: '#374151',
  },
  detailValue: {
    fontSize: scale(16),
    fontWeight: '700',
    color: Colors.primary,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ms(8),
  },
  originalPrice: {
    fontSize: fs.sm,
    color: '#9CA3AF',
    textDecorationLine: 'line-through',
    fontWeight: '500',
  },
  discountPrice: {
    fontSize: scale(15),
    fontWeight: '700',
    color: Colors.primary,
  },

  // Buttons
  buttonRow: {
    flexDirection: 'row',
    gap: ms(10),
    marginBottom: ms(12),
  },
  buyButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    paddingVertical: ms(12),
    borderRadius: ms(10),
    elevation: 2,
  },
  buyButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: fs.sm,
  },
  detailsButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.primary,
    paddingVertical: ms(12),
    borderRadius: ms(10),
  },
  detailsButtonText: {
    color: Colors.primary,
    fontWeight: '600',
    fontSize: fs.sm,
  },

  // Footer
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: ms(10),
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  footerText: {
    fontSize: fs.xs,
    color: '#6B7280',
    flexShrink: 1,
  },
});
// src/screens/homeScreen/RemedyKitCard.jsx

// import React, { memo } from 'react';
// import {
//   View,
//   Text,
//   Image,
//   TouchableOpacity,
//   StyleSheet,
//   ActivityIndicator,
// } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import { useSelector } from 'react-redux';
// import { moderateScale, ms, scale } from 'react-native-size-matters';

// import { Colors } from '../../../common/color';
// import { fs } from '../../../common/fontSize';
// import Icon from '../../../common/icons';

// import {
//   selectRemedyKit,
//   selectRemedyKitLoading,
// } from '../../../store/shop/remedyKitSlice';

// import { formatProductImageURL } from '../../../utils/formatImageURL';

// const RemedyKitCard = () => {
//   const navigation = useNavigation();

//   const remedyKit = useSelector(selectRemedyKit);
//   const loading = useSelector(selectRemedyKitLoading);

//   // if (!remedyKit || !remedyKit?.missingNumber?.length) {
//   //   return null;
//   // }
//   console.log('remedyKit => ', remedyKit);
// console.log('missingNumber => ', remedyKit?.missingNumber);

//   const allProducts = Object.values(remedyKit?.items || {}).flat();

//   const displayImages = allProducts
//     .slice(0, 4)
//     .map(item => item?.images?.[0])
//     .filter(Boolean);

//   const originalPrice = remedyKit?.itemTotal + 1000;
//   const discountPrice = remedyKit?.totalCalculation;

//   const handleNavigate = () => {
//     navigation.navigate('RemedyKit', {
//       remedyKit,
//     });
//   };

//   if (loading) {
//     return (
//       <View style={styles.loaderCard}>
//         <ActivityIndicator size="large" color={Colors.primary} />
//       </View>
//     );
//   }

//   const renderImages = () => {
//     if (!displayImages?.length) return null;

//     // 1 IMAGE
//     if (displayImages.length === 1) {
//       return (
//         <View style={styles.singleImageContainer}>
//           <Image
//             source={{
//               uri: formatProductImageURL(displayImages[0]),
//             }}
//             style={styles.singleImage}
//           />
//         </View>
//       );
//     }

//     // 2 IMAGES
//     if (displayImages.length === 2) {
//       return (
//         <View style={styles.twoImageRow}>
//           {displayImages.map((img, index) => (
//             <View key={index} style={styles.twoImageWrapper}>
//               <Image
//                 source={{
//                   uri: formatProductImageURL(img),
//                 }}
//                 style={styles.twoImage}
//               />
//             </View>
//           ))}
//         </View>
//       );
//     }

//     // 3 OR MORE
//     return (
//       <View style={styles.gridContainer}>
//         <View style={styles.leftBigImageWrapper}>
//           <Image
//             source={{
//               uri: formatProductImageURL(displayImages[0]),
//             }}
//             style={styles.leftBigImage}
//           />
//         </View>

//         <View style={styles.rightColumn}>
//           {displayImages.slice(1, 3).map((img, index) => (
//             <View key={index} style={styles.smallImageWrapper}>
//               <Image
//                 source={{
//                   uri: formatProductImageURL(img),
//                 }}
//                 style={styles.smallImage}
//               />

//               {index === 1 && allProducts.length > 3 && (
//                 <View style={styles.moreBadge}>
//                   <Text style={styles.moreBadgeText}>
//                     +{allProducts.length - 3} more
//                   </Text>
//                 </View>
//               )}
//             </View>
//           ))}
//         </View>
//       </View>
//     );
//   };

//   return (
//     <View style={styles.card}>

//       {/* Badge */}
//       <View style={styles.badgeContainer}>
//         <View style={styles.badge}>
//           <Text style={styles.badgeText}>
//             ✨ Personalized For You
//           </Text>
//         </View>
//       </View>

//       {/* Title */}
//       <TouchableOpacity
//         activeOpacity={0.8}
//         onPress={handleNavigate}
//       >
//         <Text style={styles.title}>
//           Your Personal Remedy Kit
//         </Text>

//         <Text style={styles.subtitle}>
//           Specially designed for missing numbers:{' '}
//           <Text style={styles.highlight}>
//             {remedyKit?.missingNumber?.join(', ')}
//           </Text>
//         </Text>
//       </TouchableOpacity>

//       {/* Images */}
//       <TouchableOpacity
//         activeOpacity={0.85}
//         onPress={handleNavigate}
//         style={styles.imageSection}
//       >
//         {renderImages()}
//       </TouchableOpacity>

//       {/* Details */}
//       <View style={styles.detailsWrapper}>

//         <View style={styles.detailCard}>
//           <Text style={styles.detailLabel}>
//             Total Items:
//           </Text>

//           <Text style={styles.detailValue}>
//             {remedyKit?.itemCount}
//           </Text>
//         </View>

//         <View style={styles.detailCard}>
//           <Text style={styles.detailLabel}>
//             Kit Price:
//           </Text>

//           <View style={styles.priceRow}>
//             <Text style={styles.originalPrice}>
//               ₹{originalPrice}
//             </Text>

//             <Text style={styles.discountPrice}>
//               ₹{discountPrice}
//             </Text>
//           </View>
//         </View>

//       </View>

//       {/* Buttons */}
//       <View style={styles.buttonRow}>

//         <TouchableOpacity
//           activeOpacity={0.85}
//           style={styles.buyButton}
//           onPress={handleNavigate}
//         >
//           <Icon
//             type="Ionicons"
//             name="cart-outline"
//             size={18}
//             color="#fff"
//           />

//           <Text style={styles.buyButtonText}>
//             Buy Now
//           </Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           activeOpacity={0.85}
//           style={styles.detailsButton}
//           onPress={handleNavigate}
//         >
//           <Text style={styles.detailsButtonText}>
//             View Details
//           </Text>
//         </TouchableOpacity>

//       </View>

//       {/* Footer */}
//       <View style={styles.footer}>

//         <Icon
//           type="Ionicons"
//           name="checkmark-circle-outline"
//           size={15}
//           color={Colors.primary}
//         />

//         <Text style={styles.footerText}>
//           This kit includes remedies curated based on your Lo Shu Grid analysis
//         </Text>

//       </View>

//     </View>
//   );
// };

// export default memo(RemedyKitCard);

// const styles = StyleSheet.create({

//   card: {
//     backgroundColor: '#fff',
//     marginHorizontal: ms(16),
//     marginBottom: ms(20),
//     padding: ms(16),
//     borderRadius: ms(20),

//     borderWidth: 1,
//     borderColor: '#F1F1F1',

//     elevation: 3,
//     shadowColor: '#000',
//     shadowOffset: {
//       width: 0,
//       height: 2,
//     },
//     shadowOpacity: 0.08,
//     shadowRadius: 6,
//   },

//   loaderCard: {
//     backgroundColor: '#fff',
//     margin: ms(16),
//     padding: ms(30),
//     borderRadius: ms(20),
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   badgeContainer: {
//     alignItems: 'center',
//     marginBottom: ms(14),
//   },

//   badge: {
//     backgroundColor: Colors.primary + '15',
//     paddingHorizontal: ms(14),
//     paddingVertical: ms(6),
//     borderRadius: ms(100),
//   },

//   badgeText: {
//     color: Colors.primary,
//     fontSize: fs.xs,
//     fontWeight: '700',
//     textTransform: 'uppercase',
//     letterSpacing: 0.5,
//   },

//   title: {
//     textAlign: 'center',
//     fontSize: scale(18),
//     fontWeight: '700',
//     color: '#1F2937',
//     marginBottom: ms(6),
//   },

//   subtitle: {
//     textAlign: 'center',
//     color: '#6B7280',
//     fontSize: fs.sm,
//     lineHeight: ms(20),
//     marginBottom: ms(18),
//   },

//   highlight: {
//     color: Colors.primary,
//     fontWeight: '700',
//   },

//   imageSection: {
//     marginBottom: ms(18),
//   },

//   singleImageContainer: {
//     borderRadius: ms(14),
//     overflow: 'hidden',
//   },

//   singleImage: {
//     width: '100%',
//     height: ms(190),
//   },

//   twoImageRow: {
//     flexDirection: 'row',
//     gap: ms(10),
//   },

//   twoImageWrapper: {
//     flex: 1,
//     borderRadius: ms(14),
//     overflow: 'hidden',
//   },

//   twoImage: {
//     width: '100%',
//     height: ms(150),
//   },

//   gridContainer: {
//     flexDirection: 'row',
//     gap: ms(10),
//   },

//   leftBigImageWrapper: {
//     flex: 1,
//     borderRadius: ms(14),
//     overflow: 'hidden',
//   },

//   leftBigImage: {
//     width: '100%',
//     height: ms(170),
//   },

//   rightColumn: {
//     flex: 1,
//     justifyContent: 'space-between',
//   },

//   smallImageWrapper: {
//     borderRadius: ms(14),
//     overflow: 'hidden',
//     position: 'relative',
//   },

//   smallImage: {
//     width: '100%',
//     height: ms(80),
//   },

//   moreBadge: {
//     position: 'absolute',
//     bottom: ms(6),
//     right: ms(6),
//     backgroundColor: 'rgba(0,0,0,0.65)',
//     paddingHorizontal: ms(8),
//     paddingVertical: ms(4),
//     borderRadius: ms(100),
//   },

//   moreBadgeText: {
//     color: '#fff',
//     fontSize: fs.xs,
//     fontWeight: '700',
//   },

//   detailsWrapper: {
//     gap: ms(10),
//     marginBottom: ms(18),
//   },

//   detailCard: {
//     backgroundColor: '#F9FAFB',
//     paddingVertical: ms(12),
//     paddingHorizontal: ms(14),
//     borderRadius: ms(12),

//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },

//   detailLabel: {
//     color: '#4B5563',
//     fontSize: fs.sm,
//     fontWeight: '600',
//   },

//   detailValue: {
//     color: Colors.primary,
//     fontSize: scale(17),
//     fontWeight: '700',
//   },

//   priceRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },

//   originalPrice: {
//     textDecorationLine: 'line-through',
//     color: '#9CA3AF',
//     marginRight: ms(8),
//     fontSize: fs.sm,
//   },

//   discountPrice: {
//     color: Colors.primary,
//     fontWeight: '700',
//     fontSize: scale(16),
//   },

//   buttonRow: {
//     flexDirection: 'row',
//     gap: ms(10),
//     marginBottom: ms(14),
//   },

//   buyButton: {
//     flex: 1,
//     backgroundColor: Colors.primary,
//     borderRadius: ms(12),
//     paddingVertical: ms(13),

//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: ms(6),
//   },

//   buyButtonText: {
//     color: '#fff',
//     fontWeight: '700',
//     fontSize: fs.sm,
//   },

//   detailsButton: {
//     flex: 1,
//     borderWidth: 2,
//     borderColor: Colors.primary,
//     borderRadius: ms(12),
//     paddingVertical: ms(13),

//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   detailsButtonText: {
//     color: Colors.primary,
//     fontWeight: '700',
//     fontSize: fs.sm,
//   },

//   footer: {
//     borderTopWidth: 1,
//     borderTopColor: '#F3F4F6',

//     paddingTop: ms(12),

//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   footerText: {
//     marginLeft: ms(5),
//     color: '#6B7280',
//     fontSize: fs.xs,
//     flex: 1,
//   },

// });