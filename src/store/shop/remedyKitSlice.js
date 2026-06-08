import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as shopApi from '../../utils/shopApi';



// ─── Async thunks ──────────────────────────────────────────────────────────

export const fetchRemedyKit = createAsyncThunk('remedyKit/fetchRemedyKit', async (remedyKitData, { rejectWithValue }) => {
    try {
        // remedyKitData {missingNumber:[1,2,5]}
        const { data } = await shopApi.createRemedyKit(remedyKitData);          
        return data.data;

    } catch (err) {
        return rejectWithValue(err.response?.data?.message || 'Failed to create remedy kit');
    }
});


// ─── Slice ──────────────────────────────────────────────────────────────────

const remedyKitSlice = createSlice({
    name: 'remedyKit',
    initialState: {
        remedyKit: {
            items: {},          
            itemCount: 0,
            //itemTotal: 0,
            itemTotal: { INR: 0, USD: 0 },
            itemDiscountTotal: { INR: 0, USD: 0 },
            user: {},
            totalCalculation: 0,
            missingNumber: [],
            images: [],

        },
        loading: false,
        error: null,

    },
    reducers: {
        clearRemedyKitState: (state) => {
            state.remedyKit = null;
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
            state.remedyKit = action.payload;
        };
        const handleRejected = (state, action) => {
            state.loading = false;
            state.error = action.payload;
        };

        [fetchRemedyKit].forEach((thunk) => {
            builder
                .addCase(thunk.pending, handlePending)
                .addCase(thunk.fulfilled, handleFulfilled)
                .addCase(thunk.rejected, handleRejected);
        });
    },
});

export const { clearRemedyKitState } = remedyKitSlice.actions;

// ─── Selectors ──────────────────────────────────────────────────────────────

export const selectRemedyKit = (state) => state.remedyKit.remedyKit;
export const selectRemedyKitLoading = (state) => state.remedyKit.loading;
export const selectRemedyKitError = (state) => state.remedyKit.error;

export default remedyKitSlice.reducer;