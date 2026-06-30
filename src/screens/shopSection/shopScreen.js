import React, { useEffect, useState, useCallback } from 'react';
import {
  StyleSheet,
  View,
  FlatList,
  TextInput,
  TouchableOpacity,
  Text,
  Modal,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { Colors } from '../../common/color';
import Icon from 'react-native-vector-icons/Feather';
import ProductCard from './commonComponents/productCard';
import { fetchCategories, fetchProducts } from '../../utils/shopApi';
import { SafeAreaView } from 'react-native-safe-area-context';
import GradientButton from '../../common/gradientBtn';
import { ms } from 'react-native-size-matters';

const ShopScreen = () => {
  // const [products, setProducts] = useState(dummyProducts);
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [filterVisible, setFilterVisible] = useState(false);
  const [sortVisible, setSortVisible] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [isFetching, setIsFetching] = useState(false);

  // ✅ ADD THESE STATES
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [minRating, setMinRating] = useState('');
  const [inStock, setInStock] = useState(false);
  const [sortType, setSortType] = useState('newest');
  const [refreshing, setRefreshing] = useState(false);

  // const getPrice = item => item.discountPrice?.INR || item.price?.INR || 0;
  

  // const fetchProducts = async (pageNumber = 1) => {
  //   if (isFetching) return;

  //   setIsFetching(true);
  //   const token = await AsyncStorage.getItem('token');

  //   try {
  //     pageNumber === 1 ? setLoading(true) : setLoadingMore(true);

  //     const url = `${API}/shop/products?page=${pageNumber}`;

  //     console.log('🌐 API:', url);

  //     const res = await axios.get(url, {
  //       headers: {
  //         Authorization: `Bearer ${token}`,
  //       },
  //     });

  //     const newData = res?.data?.data || [];

  //     setProducts(prev => (pageNumber === 1 ? newData : [...prev, ...newData]));

  //     setPage(res?.data?.pagination?.page || 1);
  //     setTotalPages(res?.data?.pagination?.totalPages || 1);
  //   } catch (error) {
  //     console.log('❌ API ERROR:', error?.response || error);
  //   } finally {
  //     setLoading(false);
  //     setLoadingMore(false);
  //     setIsFetching(false);
  //   }
  // };
  const fetchProductsData = async (pageNumber = 1,isRefresh = false) => {
  if (isFetching) return;

  setIsFetching(true);

  try {
     if (isRefresh) {
      setRefreshing(true);
    } else {
      pageNumber === 1 ? setLoading(true) : setLoadingMore(true);
    }
    //pageNumber === 1 ? setLoading(true) : setLoadingMore(true);
    const params = {
      page: pageNumber,
      category: selectedCategory,
      minPrice,
      maxPrice,
      minRating,
      inStock,
      search,
      sort: sortType,
    };
    const res = await fetchProducts(params);

    // const res = await fetchProducts({ page: pageNumber });

    const newData = res?.data?.data || [];
    console.log('🛒 PRODUCTS LENGTH:', newData.length);
    console.log('🛒 PRODUCTS DATA:', newData);

    setProducts(prev =>
      pageNumber === 1 ? newData : [...prev, ...newData]
    );

    setPage(res?.data?.pagination?.page || 1);
    setTotalPages(res?.data?.pagination?.totalPages || 1);

  } catch (error) {
    console.log('❌ API ERROR:', error?.response || error);
  } finally {
    setLoading(false);
    setLoadingMore(false);
    setRefreshing(false);
    setIsFetching(false);
  }
};

const loadCategories = async () => {
  try {
    const res = await fetchCategories();
    setCategories(res?.data?.data || []);
  } catch (error) {
    console.log('Category Error:', error);
  }
};

  // useEffect(() => {
  //   fetchProducts(1);
  // }, []);
  useEffect(() => {
  fetchProductsData(1);
  loadCategories();
}, []);

const applyFilters = () => {
  setFilterVisible(false);
  fetchProductsData(1);
};

const onRefresh = useCallback(() => {
  console.log('🔄 Pull To Refresh Triggered');
  fetchProductsData(1, true);
  resetAllFilters();
}, []);

// const resetAllFilters = () => {
//   setSelectedCategory('');
//   setMinPrice('');
//   setMaxPrice('');
//   setMinRating('');
//   setInStock(false);
//   setSearch('');

//   setFilterVisible(false);

//   setTimeout(() => {
//     fetchProductsData(1);
//   }, 100);
// };
const resetAllFilters = async () => {
  setSelectedCategory('');
  setMinPrice('');
  setMaxPrice('');
  setMinRating('');
  setInStock(false);
  setSortType('');
  setSearch('');

  setFilterVisible(false);

  // direct fresh API call
  try {
    setLoading(true);

    const res = await fetchProducts({
      page: 1,
      category: '',
      minPrice: '',
      maxPrice: '',
      minRating: '',
      inStock: false,
      search: '',
      sort: '', // ✅ reset sorting also
    });

    setProducts(res?.data?.data || []);
    setPage(res?.data?.pagination?.page || 1);
    setTotalPages(res?.data?.pagination?.totalPages || 1);
  } catch (error) {
    console.log(error);
  } finally {
    setLoading(false);
  }
};

  // ✅ LOAD MORE (scroll)
  // const loadMore = useCallback(() => {
  //   if (!loadingMore && page < totalPages) {
  //     console.log('➡️ Load Page:', page + 1);
  //     fetchProducts(page + 1);
  //   }
  // }, [page, totalPages, loadingMore]);
  const loadMore = useCallback(() => {
  if (!loadingMore && page < totalPages) {
    fetchProductsData(page + 1);
  }
}, [page, totalPages, loadingMore]);

  // ✅ FOOTER LOADER
  const renderFooter = () => {
    if (!loadingMore) return null;

    return (
       <View style={{ paddingVertical: 20, alignItems: 'center' }}> 
        <ActivityIndicator size="small" color={Colors.primary} />
      </View>
    );
  };
const uniqueProducts = products.filter(
  (item, index, self) =>
    index ===
    self.findIndex(
      p =>
        (p._id || p.id || index) ===
        (item._id || item.id || index),
    ),
);

const filteredProducts = uniqueProducts.filter(item =>
  item?.name?.toLowerCase()?.includes(search.toLowerCase()),
);  
  // const filteredProducts = products.filter(item =>
  //   item.name.toLowerCase().includes(search.toLowerCase()),
  // );

  // ✅ WISHLIST FIX
  const toggleWishlist = id => {
    setProducts(prev =>
      prev.map(item =>
        item._id === id ? { ...item, wishlist: !item.wishlist } : item,
      ),
    );
  };

  // ✅ SORT FIX (INR based)
  // const sortData = type => {
  //   let sorted = [...products];

  //   if (type === 'low') {
  //     sorted.sort((a, b) => getPrice(a) - getPrice(b));
  //   } else if (type === 'high') {
  //     sorted.sort((a, b) => getPrice(b) - getPrice(a));
  //   }

  //   setProducts(sorted);
  //   setSortVisible(false);
  // };
const sortData = async type => {
  setSortType(type);
  setSortVisible(false);

  try {
    setLoading(true);

    const res = await fetchProducts({
      page: 1,
      category: selectedCategory,
      minPrice,
      maxPrice,
      minRating,
      inStock,
      search,
      sort: type,
    });

    setProducts(res?.data?.data || []);
    setPage(res?.data?.pagination?.page || 1);
    setTotalPages(res?.data?.pagination?.totalPages || 1);
  } catch (error) {
    console.log('SORT ERROR:', error);
  } finally {
    setLoading(false);
  }
};
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'white'}} edges={['top', 'left', 'right', 'bottom']}>
      {/* 🔍 Search Bar */}
     <View style={styles.topBar}>
      
      <View style={styles.searchContainer}>
        <Icon name="search" size={18} color="#999" style={styles.searchIcon} />
        <TextInput
          placeholder="Search products..."
          placeholderTextColor="#aaa"
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
      </View>

      {/* 📊 Count + Filter + Sort Row */}
      <View style={styles.topRow}>
        <Text style={styles.productCount}>
          {filteredProducts.length} Products Found
        </Text>

        <View style={styles.actionRow}>
          {/* Filter Button */}
          <TouchableOpacity
            style={styles.filterBtn}
            onPress={() => setFilterVisible(true)}
          >
            <Icon name="sliders" size={15} color="#333" />
            <Text style={styles.filterText}>Filter</Text>
          </TouchableOpacity>

          {/* Sort Button */}
          <TouchableOpacity
            style={styles.sortBtn}
            onPress={() => setSortVisible(!sortVisible)}
          >
            <Icon name="align-left" size={18} color="#333" />
          </TouchableOpacity>
        </View>
      </View>

      {/* 🔽 Sort Dropdown */}
      {sortVisible && (
        <TouchableOpacity
            activeOpacity={1}
            style={styles.overlay}
            onPress={() => setSortVisible(false)}
          >
        <View style={styles.dropdown}>
           <TouchableOpacity
              style={[
                styles.dropdownItem,
                sortType === 'newest' && styles.activeSortItem,
              ]}
              onPress={() => sortData('newest')}
            >
              <Text
                style={[
                  styles.dropdownText,
                  sortType === 'newest' && styles.activeSortText,
                ]}
              >
                Newest First
              </Text>
            </TouchableOpacity>

          

          <TouchableOpacity
            style={[
              styles.dropdownItem,
              sortType === 'price_low' && styles.activeSortItem,
            ]}
            onPress={() => sortData('price_low')}
          >
            <Text
              style={[
                styles.dropdownText,
                sortType === 'price_low' && styles.activeSortText,
              ]}
            >
              Price: Low to High
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.dropdownItem,
              sortType === 'price_high' && styles.activeSortItem,
            ]}
            onPress={() => sortData('price_high')}
          >
            <Text
              style={[
                styles.dropdownText,
                sortType === 'price_high' && styles.activeSortText,
              ]}
            >
              Price: High to Low
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.dropdownItem,
              sortType === 'popular' && styles.activeSortItem,
            ]}
            onPress={() => sortData('popular')}
          >
            <Text
              style={[
                styles.dropdownText,
                sortType === 'popular' && styles.activeSortText,
              ]}
            >
              Most Popular
            </Text>
          </TouchableOpacity>
         

        </View>
        </TouchableOpacity>
      )}
      {/* {sortVisible && (
        <View style={styles.dropdown}>
         
          <TouchableOpacity
            style={styles.dropdownItem}
            onPress={() => sortData('low')}
          >
            <Text style={styles.dropdownText}>Price: Low to High</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.dropdownItem}
            onPress={() => sortData('high')}
          >
            <Text style={styles.dropdownText}>Price: High to Low</Text>
          </TouchableOpacity>
        </View>
      )} */}

      {/* 🛍 Product List */}
      {loading ? (
        <ActivityIndicator size="large" style={{ marginTop: 30 }}  color={Colors.primary} />
      ) : (
        <FlatList
          data={filteredProducts}
          numColumns={2}
          // keyExtractor={item => item._id}
          key={'2-column'}       
          columnWrapperStyle={{
            justifyContent: 'space-between',
            paddingHorizontal: 2,
          }}
          keyExtractor={(item, index) =>
            `${item?._id || item?.id || 'product'}-${index}`
          }
          renderItem={({ item }) => (
            <ProductCard
              item={item}
              onWishlist={toggleWishlist}
              // onAddToCart={product => {
              //   console.log('Add to cart:', product);
              // }}
            />
            // <ProductCard item={item} onWishlist={toggleWishlist} />
          )}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={[Colors.primary]} // Android
              tintColor={Colors.primary} // iOS
            />
          }
          onEndReached={loadMore}
          onEndReachedThreshold={0.2}
          ListFooterComponent={renderFooter}
          showsVerticalScrollIndicator={false}
          ListFooterComponentStyle={{ marginBottom: 100 }}
          removeClippedSubviews={false}
          initialNumToRender={10}
          maxToRenderPerBatch={10}
          windowSize={10}
        />
      )}
     
      {/* 🧾 Filter Bottom Sheet */}
      {/* <Modal visible={filterVisible} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.sheet}>
            <Text style={styles.sheetTitle}>Filters</Text>
            <Text style={{ color: '#666' }}>Your filter content here</Text>
            <TouchableOpacity
              onPress={() => setFilterVisible(false)}
              style={styles.closeBtn}
            >
              <Text style={{ color: 'white', fontWeight: '600' }}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal> */}
      {/* 🧾 FILTER SHEET */}
      <Modal visible={filterVisible} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.filterSheet}>
            
            {/* HEADER */}
            <View style={styles.filterHeader}>
              <Text style={styles.filterTitle}>Filters</Text>

              <TouchableOpacity onPress={() => setFilterVisible(false)}>
                <Icon name="x" size={22} color="#222" />
              </TouchableOpacity>
            </View>

            {/* CATEGORY */}
            <View style={styles.filterBlock}>
              <Text style={styles.label}>Category</Text>

              <View style={styles.categoryWrap}>
                <TouchableOpacity
                  style={[
                    styles.categoryChip,
                    selectedCategory === '' && styles.activeChip,
                  ]}
                  onPress={() => setSelectedCategory('')}
                >
                  <Text
                    style={[
                      styles.chipText,
                      selectedCategory === '' && styles.activeChipText,
                    ]}
                  >
                    All
                  </Text>
                </TouchableOpacity>

                {categories.map(item => (
                  <TouchableOpacity
                    key={item._id}
                    style={[
                      styles.categoryChip,
                      selectedCategory === item.slug && styles.activeChip,
                    ]}
                    onPress={() => setSelectedCategory(item.slug)}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        selectedCategory === item.slug &&
                          styles.activeChipText,
                      ]}
                    >
                      {item.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* PRICE */}
            <View style={styles.filterBlock}>
              <Text style={styles.label}>Price Range</Text>

              <View style={{ flexDirection: 'row', gap: 10 }}>
                <TextInput
                  placeholder="Min"
                  keyboardType="numeric"
                  value={minPrice}
                  onChangeText={setMinPrice}
                  style={styles.priceInput}
                  placeholderTextColor="#999"
                />

                <TextInput
                  placeholder="Max"
                  keyboardType="numeric"
                  value={maxPrice}
                  onChangeText={setMaxPrice}
                  style={styles.priceInput}
                  placeholderTextColor="#999"
                />
              </View>
            </View>

            {/* RATING */}
            <View style={styles.filterBlock}>
              <Text style={styles.label}>Minimum Rating</Text>

              <View style={styles.ratingWrap}>
                {[4, 3, 2].map(item => (
                  <TouchableOpacity
                    key={item}
                    style={[
                      styles.ratingChip,
                      minRating == item && styles.activeChip,
                    ]}
                    onPress={() => setMinRating(item)}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        minRating == item && styles.activeChipText,
                      ]}
                    >
                      {item}★ & Above
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* STOCK */}
            <TouchableOpacity
              style={styles.stockRow}
              onPress={() => setInStock(!inStock)}
            >
              <View
                style={[
                  styles.checkbox,
                  inStock && styles.checkboxActive,
                ]}
              >
                {inStock && (
                  <Icon name="check" size={12} color="#fff" />
                )}
              </View>

              <Text style={styles.stockText}>In Stock Only</Text>
            </TouchableOpacity>

            {/* BUTTONS */}
            <View style={styles.bottomBtns}>
               <TouchableOpacity activeOpacity={0.8} style={styles.buyBtn} onPress={resetAllFilters}>
                  <Text style={[styles.btnText, { color: Colors.primary }]}>Reset</Text>
               </TouchableOpacity>             
                          
                <GradientButton
                  icon={{ type: 'FontAwesome', name: 'filter' }}
                  text={"Apply Filters"}
                  style={{ width: '50%' }}
                  onPress={applyFilters}
                />
                         
              {/* <TouchableOpacity
                style={styles.resetBtn}
                onPress={resetAllFilters}
              >
                <Text style={styles.resetText}>Reset</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.applyBtn}
                onPress={applyFilters}
              >
                <Text style={styles.applyText}>Apply Filters</Text>
              </TouchableOpacity> */}
            </View>
          </View>
        </View>
      </Modal>
      </View>
    </SafeAreaView>
  );
};

export default ShopScreen;

const styles = StyleSheet.create({
   topBar: {
    paddingHorizontal: 14,
     //paddingTop: 6,                 // header ke neeche thoda breathing room
    paddingBottom: 6,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    zIndex: 10,
    bottom:30,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    // backgroundColor: '#f5f5f5',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 12,
    //marginVertical: 12,
    height: 46,
    borderWidth: 1,
    borderColor: '#ebebeb',
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    paddingVertical: 0,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingHorizontal: 5,
    marginTop: 12,
  },
  productCount: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  filterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  filterText: {
    fontSize: 13,
    color: '#333',
    fontWeight: '500',
  },
  sortBtn: {
    backgroundColor: '#f5f5f5',
    padding: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dropdown: {
    position: 'absolute',
    right: 10,
    top: 115,
    backgroundColor: 'white',
    paddingVertical: 6,
    paddingHorizontal: 4,
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    borderRadius: 10,
    zIndex: 10,
    minWidth: 180,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  dropdownItem: {
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  dropdownText: {
    fontSize: 13,
    color: '#333',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  sheet: {
    backgroundColor: 'white',
    padding: 24,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  sheetTitle: {
    fontWeight: '700',
    fontSize: 17,
    marginBottom: 12,
    color: '#1a1a1a',
  },
  closeBtn: {
    marginTop: 24,
    backgroundColor: '#1a1a1a',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },

  filterSheet: {
  backgroundColor: '#fff',
  borderTopLeftRadius: 28,
  borderTopRightRadius: 28,
  padding: 20,
  paddingBottom: 35,
},

filterHeader: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 24,
},

filterTitle: {
  fontSize: 20,
  fontWeight: '700',
  color: '#111',
},

filterBlock: {
  marginBottom: 24,
},

label: {
  fontSize: 14,
  fontWeight: '700',
  color: '#222',
  marginBottom: 12,
},

categoryWrap: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  gap: 10,
},

categoryChip: {
  paddingHorizontal: 14,
  paddingVertical: 10,
  borderRadius: 12,
  backgroundColor: '#f5f5f5',
  borderWidth: 1,
  borderColor: '#ececec',
},

activeChip: {
  backgroundColor: Colors.primary,
  borderColor: Colors.primary,
},

chipText: {
  fontSize: 13,
  color: '#555',
  fontWeight: '500',
},

activeChipText: {
  color: '#fff',
  fontWeight: '700',
},

priceInput: {
  flex: 1,
  height: 48,
  borderRadius: 12,
  borderWidth: 1,
  borderColor: '#ececec',
  backgroundColor: '#fafafa',
  paddingHorizontal: 14,
  color: '#111',
  fontSize: 14,
},

ratingWrap: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  gap: 10,
},

ratingChip: {
  paddingHorizontal: 14,
  paddingVertical: 10,
  borderRadius: 12,
  backgroundColor: '#f5f5f5',
  borderWidth: 1,
  borderColor: '#ececec',
},

stockRow: {
  flexDirection: 'row',
  alignItems: 'center',
  marginBottom: 28,
},

checkbox: {
  width: 22,
  height: 22,
  borderRadius: 6,
  borderWidth: 1.5,
  borderColor: '#ccc',
  alignItems: 'center',
  justifyContent: 'center',
  marginRight: 10,
},

checkboxActive: {
  backgroundColor: Colors.primary,
  borderColor: Colors.primary,
},

stockText: {
  fontSize: 14,
  color: '#333',
  fontWeight: '500',
},

bottomBtns: {
  flexDirection: 'row',
  gap: 10,
},

resetBtn: {
  flex: 1,
  height: 50,
  borderRadius: 14,
  borderWidth: 1,
  borderColor: Colors.primary,
  alignItems: 'center',
  justifyContent: 'center',
},

resetText: {
  color: Colors.primary,
  fontWeight: '700',
  fontSize: 14,
},

applyBtn: {
  flex: 1,
  height: 50,
  borderRadius: 14,
  backgroundColor: Colors.primary,
  alignItems: 'center',
  justifyContent: 'center',
},

applyText: {
  color: '#fff',
  fontWeight: '700',
  fontSize: 14,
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
  activeSortItem: {
  backgroundColor: '#f5f5f5',
  borderRadius: 8,
},

activeSortText: {
  color: Colors.primary,
  fontWeight: '700',
},
overlay: {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  zIndex: 9,
},
});
