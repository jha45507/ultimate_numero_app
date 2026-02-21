// import React, { useRef, useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   FlatList,
//   Dimensions,
//   Pressable,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import { Colors } from './color';

// const { width } = Dimensions.get('window');

// const CourseSlider = ({ data = [] }) => {
//   const flatListRef = useRef(null);
//   const [activeIndex, setActiveIndex] = useState(0);

//   const onScroll = (e) => {
//     const index = Math.round(e.nativeEvent.contentOffset.x / width);
//     setActiveIndex(index);
//   };

//   const scrollTo = (index) => {
//     if (flatListRef.current) {
//       flatListRef.current.scrollToIndex({ index, animated: true });
//     }
//   };

//   const renderItem = ({ item }) => (
//     <LinearGradient
//       colors={['#8E2DE2', '#4A00E0', '#1E90FF']}
//       start={{ x: 0, y: 0 }}
//       end={{ x: 1, y: 0 }}
//       style={styles.card}
//     >
//       <Text style={styles.title}>{item.title}</Text>
//       <Text style={styles.subtitle}>{item.subtitle}</Text>
//     </LinearGradient>
//   );

//   return (
//     <View>
//       <View style={styles.sliderWrapper}>
//         <FlatList
//           ref={flatListRef}
//           data={data}
//           renderItem={renderItem}
//           keyExtractor={(item) => item.id}
//           horizontal
//           pagingEnabled
//           showsHorizontalScrollIndicator={false}
//           onScroll={onScroll}
//           scrollEventThrottle={16}
//         />

//         {/* Left Arrow */}
//         {activeIndex > 0 && (
//           <Pressable
//             style={[styles.arrow, styles.left]}
//             onPress={() => scrollTo(activeIndex - 1)}
//           >
//             <Text style={styles.arrowText}>‹</Text>
//           </Pressable>
//         )}

//         {/* Right Arrow */}
//         {activeIndex < data.length - 1 && (
//           <Pressable
//             style={[styles.arrow, styles.right]}
//             onPress={() => scrollTo(activeIndex + 1)}
//           >
//             <Text style={styles.arrowText}>›</Text>
//           </Pressable>
//         )}
//       </View>

//       {/* Dots */}
//       <View style={styles.dotsContainer}>
//         {data.map((_, index) => (
//           <View
//             key={index}
//             style={[
//               styles.dot,
//               activeIndex === index && styles.activeDot,
//             ]}
//           />
//         ))}
//       </View>
//     </View>
//   );
// };

// export default CourseSlider;
// const styles = StyleSheet.create({
//   sliderWrapper: {
//     position: 'relative',
//   },
//   card: {
//     width,
//     height: 200,
//     borderRadius: 16,
//     paddingHorizontal: 24,
//     justifyContent: 'center',
//     marginVertical: 16,
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: '700',
//     color: Colors.white,
//     textAlign: 'center',
//   },
//   subtitle: {
//     fontSize: 14,
//     color: Colors.white,
//     opacity: 0.9,
//     marginTop: 10,
//     textAlign: 'center',
//   },
//   arrow: {
//     position: 'absolute',
//     top: '45%',
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     backgroundColor: 'rgba(255,255,255,0.25)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   left: {
//     left: 16,
//   },
//   right: {
//     right: 16,
//   },
//   arrowText: {
//     fontSize: 26,
//     color: Colors.white,
//     fontWeight: '700',
//   },
//   dotsContainer: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     marginTop: 8,
//   },
//   dot: {
//     width: 8,
//     height: 8,
//     borderRadius: 4,
//     backgroundColor: '#ccc',
//     marginHorizontal: 4,
//   },
//   activeDot: {
//     backgroundColor: Colors.primary,
//     width: 10,
//     height: 10,
//   },
// });

import React, { useRef, useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, Dimensions } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors } from './color';

const { width } = Dimensions.get('window');

const AUTO_SCROLL_INTERVAL = 3000; // 3 seconds

const ITEM_WIDTH = width * 0.87; // card width
const GAP = 16; // space between cards
const SNAP_INTERVAL = ITEM_WIDTH + GAP;


const CourseSlider = ({ data = [] }) => {
  const flatListRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // 🔁 Auto slide
  useEffect(() => {
    if (!data.length) return;

    const interval = setInterval(() => {
      const nextIndex = activeIndex === data.length - 1 ? 0 : activeIndex + 1;

      flatListRef.current?.scrollToIndex({
        index: nextIndex,
        animated: true,
      });

      setActiveIndex(nextIndex);
    }, AUTO_SCROLL_INTERVAL);

    return () => clearInterval(interval);
  }, [activeIndex, data.length]);

  const onScrollEnd = e => {
    const index = Math.round(e.nativeEvent.contentOffset.x / width);
    setActiveIndex(index);
  };

 const renderItem = ({ item }) => (
  <View style={{ marginRight: GAP }}>
    <LinearGradient
      colors={['#8E2DE2', '#4A00E0', '#1E90FF']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={styles.gradient}
    >
      <View style={styles.card}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.subtitle}>{item.subtitle}</Text>
      </View>
    </LinearGradient>
  </View>
);


  return (
    <View>
     <FlatList
        ref={flatListRef}
        data={data}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={SNAP_INTERVAL}
        decelerationRate="fast"
        contentContainerStyle={{ paddingHorizontal: GAP / 2 }}
        onMomentumScrollEnd={onScrollEnd}
      />


      {/* Pagination Dots */}
      <View style={styles.dotsContainer}>
        {data.map((_, index) => (
          <View
            key={index}
            style={[styles.dot, activeIndex === index && styles.activeDot]}
          />
        ))}
      </View>
    </View>
  );
};

export default CourseSlider;
const styles = StyleSheet.create({
    gradient: {
    borderRadius: 20,
  },
  card: {
    width: ITEM_WIDTH,
    height: 200,
    borderRadius: 16,
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    //paddingHorizontal:10
  },
  subtitle: {
    fontSize: 14,
    color: Colors.white,
    marginTop: 10,
    // justifyContent: 'center',
    // alignItems: 'center',
    textAlign: 'center',   // Important
    //width: '100%',         // Keeps wrapping centered
    //paddingHorizontal: 10, // Optional spacing
    fontWeight: '500',
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 8,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 10,
    backgroundColor: '#ccc',
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: Colors.primary,
    width: 10,
    height: 10,
  },
});
