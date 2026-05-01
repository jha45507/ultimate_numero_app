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
} from 'react-native';
import { Colors } from '../../common/color';
import Icon from 'react-native-vector-icons/Feather';
import ProductCard from './commonComponents/productCard';
import { fetchProducts } from '../../utils/shopApi';
import { SafeAreaView } from 'react-native-safe-area-context';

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

  const getPrice = item => item.discountPrice?.INR || item.price?.INR || 0;
  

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
  const fetchProductsData = async (pageNumber = 1) => {
  if (isFetching) return;

  setIsFetching(true);

  try {
    pageNumber === 1 ? setLoading(true) : setLoadingMore(true);

    const res = await fetchProducts({ page: pageNumber });

    const newData = res?.data?.data || [];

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
    setIsFetching(false);
  }
};

  // useEffect(() => {
  //   fetchProducts(1);
  // }, []);
  useEffect(() => {
  fetchProductsData(1);
}, []);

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
  const filteredProducts = products.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );

  // ✅ WISHLIST FIX
  const toggleWishlist = id => {
    setProducts(prev =>
      prev.map(item =>
        item._id === id ? { ...item, wishlist: !item.wishlist } : item,
      ),
    );
  };

  // ✅ SORT FIX (INR based)
  const sortData = type => {
    let sorted = [...products];

    if (type === 'low') {
      sorted.sort((a, b) => getPrice(a) - getPrice(b));
    } else if (type === 'high') {
      sorted.sort((a, b) => getPrice(b) - getPrice(a));
    }

    setProducts(sorted);
    setSortVisible(false);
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
        <View style={styles.dropdown}>
          {/* <TouchableOpacity
            style={styles.dropdownItem}
            onPress={() => sortData('popular')}
          >
            <Text style={styles.dropdownText}>Most Popular</Text>
          </TouchableOpacity> */}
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
      )}

      {/* 🛍 Product List */}
      {loading ? (
        <ActivityIndicator size="large" style={{ marginTop: 30 }}  color={Colors.primary} />
      ) : (
        <FlatList
          data={filteredProducts}
          numColumns={2}
          keyExtractor={item => item._id}
          // keyExtractor={(item, index) => (item.id || item._id || index).toString()}
          // keyExtractor={(item) => item.id.toString()}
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
          onEndReached={loadMore}
          onEndReachedThreshold={0.2}
          ListFooterComponent={renderFooter}
          showsVerticalScrollIndicator={false}
          ListFooterComponentStyle={{ marginBottom: 100 }}
        />
      )}
     
      {/* 🧾 Filter Bottom Sheet */}
      <Modal visible={filterVisible} transparent animationType="slide">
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
    backgroundColor: '#f5f5f5',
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
});
