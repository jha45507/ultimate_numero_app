import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as shopApi from '../../utils/shopApi';
import { dummyOrders } from '../../utils/shopDummyData';

const USE_DUMMY = false;

export const fetchOrders = createAsyncThunk('orders/fetch', async (params, { rejectWithValue }) => {
    try {
        if (USE_DUMMY) return dummyOrders;
        const { data } = await shopApi.fetchOrders(params);
        return data.data;
    } catch (err) {
        return rejectWithValue(err.response?.data?.message || 'Failed to fetch orders');
    }
});

export const fetchOrderDetail = createAsyncThunk('orders/fetchDetail', async (orderId, { rejectWithValue }) => {
    try {
        if (USE_DUMMY) return dummyOrders.find((o) => o._id === orderId) || null;
        const { data } = await shopApi.fetchOrderById(orderId);
        return data.data;
    } catch (err) {
        return rejectWithValue(err.response?.data?.message || 'Order not found');
    }
});



const orderSlice = createSlice({
    name: 'orders',
    initialState: {
        orders: [],
        currentOrder: null,
        loading: false,
        error: null,
    },
    reducers: {
        clearOrderState: (state) => {
            state.orders = [];
            state.currentOrder = null;
            state.loading = false;
            state.error = null;
        },
        setCurrentOrder: (state, action) => {
            state.currentOrder = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchOrders.pending, (state) => { state.loading = true; state.error = null; })
            .addCase(fetchOrders.fulfilled, (state, action) => { state.loading = false; state.orders = action.payload.orders; })
            .addCase(fetchOrders.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
            .addCase(fetchOrderDetail.pending, (state) => { state.loading = true; })
            .addCase(fetchOrderDetail.fulfilled, (state, action) => { state.loading = false; state.currentOrder = action.payload; })
            .addCase(fetchOrderDetail.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
        
    },
});

export const { clearOrderState, setCurrentOrder } = orderSlice.actions;

export const selectOrders = (state) => state.orders.orders;
export const selectCurrentOrder = (state) => state.orders.currentOrder;
export const selectOrdersLoading = (state) => state.orders.loading;
export const selectOrdersError = (state) => state.orders.error;

export default orderSlice.reducer;