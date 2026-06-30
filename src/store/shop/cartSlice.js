import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { dummyCart } from '../../utils/shopDummyData';
import * as shopApi from '../../utils/shopApi';


// ─── Set USE_DUMMY = true while backend is not ready ───────────────────────
const USE_DUMMY = false;

// ─── Async thunks ──────────────────────────────────────────────────────────

export const fetchCart = createAsyncThunk('cart/fetchCart', async (_, { rejectWithValue }) => {
    try {
        if (USE_DUMMY) return dummyCart;
        const { data } = await shopApi.fetchCart();
        return data.data;
    } catch (err) {
        return rejectWithValue(err.response?.data?.message || 'Failed to fetch cart');
    }
});

export const updateCartItem = createAsyncThunk('cart/updateCartItem', async ({ productId, quantity, size }, { rejectWithValue }) => {
    try {
        if (USE_DUMMY) return dummyCart;
        const { data } = await shopApi.updateCartItem(productId, quantity, size);
        return data.data;
    } catch (err) {
        return rejectWithValue(err.response?.data?.message || 'Failed to update cart');
    }
});

export const removeCartItem = createAsyncThunk('cart/removeCartItem', async (itemId, { rejectWithValue }) => {
    try {
        if (USE_DUMMY) {
            return {
                ...dummyCart,
                items: dummyCart.items.filter((i) => i._id !== itemId),
            };
        }
        const { data } = await shopApi.removeCartItem(itemId);
        return data.data;
    } catch (err) {
        return rejectWithValue(err.response?.data?.message || 'Failed to remove item');
    }
});

export const applyCoupon = createAsyncThunk('cart/applyCoupon', async (code, { rejectWithValue }) => {
    try {
        if (USE_DUMMY) return { ...dummyCart, coupon: { code, discount: 100 }, discount: 100, total: dummyCart.total - 100 };
        const { data } = await shopApi.applyCoupon(code);
        return data.data;
    } catch (err) {
        return rejectWithValue(err.response?.data?.message || 'Invalid coupon');
    }
});

export const removeCoupon = createAsyncThunk('cart/removeCoupon', async (_, { rejectWithValue }) => {
    try {
        if (USE_DUMMY) return { ...dummyCart, coupon: null, discount: 0 };
        const { data } = await shopApi.removeCoupon();
        return data.data;
    } catch (err) {
        return rejectWithValue(err.response?.data?.message || 'Failed to remove coupon');
    }
});

// ─── Slice ──────────────────────────────────────────────────────────────────

const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        cart: null,
        loading: false,
        error: null,
    },
    reducers: {
        clearCartState: (state) => {
            state.cart = null;
            state.loading = false;
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        const handlePending = (state) => {
            state.loading = true;
            state.error = null;
        };
        const handleFulfilled = (state, action) => {
            state.loading = false;
            state.cart = action.payload;
        };
        const handleRejected = (state, action) => {
            state.loading = false;
            state.error = action.payload;
        };

        [fetchCart, updateCartItem, removeCartItem, applyCoupon, removeCoupon].forEach((thunk) => {
            builder
                .addCase(thunk.pending, handlePending)
                .addCase(thunk.fulfilled, handleFulfilled)
                .addCase(thunk.rejected, handleRejected);
        });
    },
});

export const { clearCartState } = cartSlice.actions;

// ─── Selectors ──────────────────────────────────────────────────────────────

export const selectCart = (state) => state.cart.cart;
export const selectCartLoading = (state) => state.cart.loading;
export const selectCartError = (state) => state.cart.error;
export const selectCartItemCount = (state) =>
    state.cart.cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;

export default cartSlice.reducer;
