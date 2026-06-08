import { API } from '@env'; // from .env file
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

export const authApi = axios.create({
  baseURL: API,
});

// 🔥 Add interceptor
authApi.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('token');
    // console.log('✅ Token added:', token);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      //console.log('✅ Token added:', token);
    } else {
        console.log('⚠️ No token found');
    }

    return config;
  },
  (error) => Promise.reject(error)
);
// ─── Products ───────────────────────────────────────────────────────────────

export const fetchProducts = (params = {}) =>
    authApi.get('/shop/products', { params });

export const fetchProductBySlug = (slug) =>
    authApi.get(`/shop/products/${slug}`);

// export const fetchFeaturedProducts = (type) =>
//     authApi.get('/shop/products/featured', { params: { type } });

export const fetchRelatedProducts = (productId) =>
    authApi.get(`/shop/products/${productId}/related`);


export const createRemedyKit = (remedyKitData) =>
    authApi.post('/shop/remedy-kit', remedyKitData);


// ─── Categories ─────────────────────────────────────────────────────────────

export const fetchCategories = () =>
    authApi.get('/shop/categories');

// ─── Cart ───────────────────────────────────────────────────────────────────

export const fetchCart = () =>
    authApi.get('/shop/cart');


export const updateCartItem = (productId, quantity, size = null) =>
    authApi.patch(`/shop/cart/update`, { productId, quantity, size });

export const removeCartItem = (itemId) =>
    authApi.delete(`/shop/cart/remove/${itemId}`);

export const clearCart = () =>
    authApi.delete('/shop/cart/clear');

export const applyCoupon = (code) =>
    authApi.post('/shop/cart/coupon', { code });

export const removeCoupon = () =>
    authApi.delete('/shop/cart/coupon');

// ─── Wishlist ───────────────────────────────────────────────────────────────

export const fetchWishlist = () =>
    authApi.get('/shop/wishlist');

export const addToWishlist = (productId) =>
    authApi.post('/shop/wishlist/add', { productId });

export const removeFromWishlist = (productId) =>
    authApi.delete(`/shop/wishlist/remove/${productId}`);

// ─── Reviews ────────────────────────────────────────────────────────────────

export const fetchReviews = (productId, params = {}) =>
    authApi.get(`/shop/products/${productId}/reviews`, { params });

export const addReview = (productId, reviewData) =>
    authApi.post(`/shop/products/${productId}/reviews`, reviewData);

// ─── Orders ─────────────────────────────────────────────────────────────────
// export const fetchOrders = (params = {}) =>
//     authApi.get('/order/my-orders', { params });
export const fetchOrders = (params = {}) =>
    authApi.get('/order/my-orders?limit=1000', { params });
// export const fetchOrders = (params = {}) =>
//     authApi.get(`/order/my-orders?page=${pageNumber}`, { params });

export const cancelOrder = (orderId) =>
    authApi.post(`/order/cancel/${orderId}`);

export const fetchOrderById = (orderId) =>
    authApi.get(`/order/orderId/${orderId}`);
// export const fetchOrders = (params = {}) =>
//     authApi.get('/shop/orders', { params });

// export const fetchOrderById = (orderId) =>
//     authApi.get(`/shop/orders/${orderId}`);

// export const createOrder = (orderData) =>
//     authApi.post('/shop/orders', orderData);

// export const verifyPayment = (paymentData) =>
//     authApi.post('/shop/orders/verify-payment', paymentData);

// ─── Address ────────────────────────────────────────────────────────────────
export const fetchAddresses = () =>
    authApi.get('/address');

export const addAddress = (addressData) =>
    authApi.post('/address', addressData);

export const updateAddress = (addressId, addressData) =>
    authApi.patch(`/address/${addressId}`, addressData);

export const setDefaultAddress = (addressId) =>
    authApi.patch(`/address/${addressId}/default`);

export const deleteAddress = (addressId) =>
    authApi.delete(`/address/${addressId}`);

// export const fetchAddresses = () =>
//     authApi.get('/shop/addresses');

// export const addAddress = (addressData) =>
//     authApi.post('/shop/addresses', addressData);

// export const updateAddress = (addressId, addressData) =>
//     authApi.put(`/shop/addresses/${addressId}`, addressData);

// export const deleteAddress = (addressId) =>
//     authApi.delete(`/shop/addresses/${addressId}`);
