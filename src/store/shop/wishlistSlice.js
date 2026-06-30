import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as shopApi from '../../utils/shopApi';
import { dummyWishlist } from '../../utils/shopDummyData';

const USE_DUMMY = false; // Set to true to use dummy data instead of API calls


export const fetchWishlist = createAsyncThunk('wishlist/fetch', async (_, { rejectWithValue }) => {
    try {
        if (USE_DUMMY) return dummyWishlist;
        const { data } = await shopApi.fetchWishlist();
        return data.data;
    } catch (err) {
        return rejectWithValue(err.response?.data?.message || 'Failed to fetch wishlist');
    }
});

export const toggleWishlistItem = createAsyncThunk('wishlist/toggle', async (product, { getState, rejectWithValue }) => {
    try {
        const { wishlist } = getState().wishlist;
        const exists = wishlist.some((p) => p._id === product._id);
        if (USE_DUMMY) {
            return exists ? wishlist.filter((p) => p._id !== product._id) : [...wishlist, product];
        }
        if (exists) {
            await shopApi.removeFromWishlist(product._id);
            return wishlist.filter((p) => p._id !== product._id);
        }
        await shopApi.addToWishlist(product._id);
        return [...wishlist, product];
    } catch (err) {
        return rejectWithValue(err.response?.data?.message || 'Failed to update wishlist');
    }
});

const wishlistSlice = createSlice({
    name: 'wishlist',
    initialState: { wishlist: [], loading: false, error: null },
    reducers: {
        clearWishlistState: (state) => {
            state.wishlist = [];
            state.loading = false;
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchWishlist.pending, (state) => { state.loading = true; })
            .addCase(fetchWishlist.fulfilled, (state, action) => { state.loading = false; state.wishlist = action.payload; })
            .addCase(fetchWishlist.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
            .addCase(toggleWishlistItem.fulfilled, (state, action) => { state.wishlist = action.payload; });
    },
});

export const { clearWishlistState } = wishlistSlice.actions;

export const selectWishlist = (state) => state.wishlist.wishlist;
export const selectIsWishlisted = (productId) => (state) =>
    state.wishlist.wishlist.some((p) => p._id === productId);

export default wishlistSlice.reducer;
