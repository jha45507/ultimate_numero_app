import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchAddresses, addAddress, updateAddress, deleteAddress, setDefaultAddress } from '../../utils/shopApi';

// ─── Async Thunks ────────────────────────────────────────────────────────────

export const fetchAddressesThunk = createAsyncThunk(
    'addresses/fetchAddresses',
    async (_, { rejectWithValue }) => {
        try {
            const { data } = await fetchAddresses();
            return data.data || [];
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || 'Failed to fetch addresses');
        }
    }
);

export const addAddressThunk = createAsyncThunk(
    'addresses/addAddress',
    async (addressData, { rejectWithValue }) => {
        try {
            const { data } = await addAddress(addressData);
            return data.data;
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || 'Failed to add address');
        }
    }
);

export const updateAddressThunk = createAsyncThunk(
    'addresses/updateAddress',
    async ({ id, addressData }, { rejectWithValue }) => {
        try {
            const { data } = await updateAddress(id, addressData);
            return data.data;
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || 'Failed to update address');
        }
    }
);

export const setDefaultAddressThunk = createAsyncThunk(
    'addresses/setDefaultAddress',
    async (id, { rejectWithValue }) => {
        try {
            const { data } = await setDefaultAddress(id);
            return data.data;
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || 'Failed to update default address');
        }
    }
);

export const deleteAddressThunk = createAsyncThunk(
    'addresses/deleteAddress',
    async (addressId, { rejectWithValue }) => {
        try {
            await deleteAddress(addressId);
            return addressId;
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || 'Failed to delete address');
        }
    }
);

// ─── Slice ───────────────────────────────────────────────────────────────────

const addressSlice = createSlice({
    name: 'addresses',
    initialState: {
        addresses: [],
        loading: false,
        error: null,
    },
    reducers: {
        clearAddressState: (state) => {
            state.addresses = [];
            state.loading = false;
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        // Fetch
        builder
            .addCase(fetchAddressesThunk.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchAddressesThunk.fulfilled, (state, action) => {
                state.loading = false;
                state.addresses = action.payload;
            })
            .addCase(fetchAddressesThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

        // Add
        builder
            .addCase(addAddressThunk.fulfilled, (state, action) => {
                if (action.payload) {
                    state.addresses.push(action.payload);
                }
            });

        // Update
        builder
            .addCase(updateAddressThunk.fulfilled, (state, action) => {
                if (action.payload) {
                    const index = state.addresses.findIndex((a) => a._id === action.payload._id);
                    if (index !== -1) {
                        state.addresses[index] = action.payload;
                    }
                }
            });

        // Set Default
        builder
            .addCase(setDefaultAddressThunk.fulfilled, (state, action) => {
                if (action.payload) {
                    state.addresses = state.addresses.map((a) => ({
                        ...a,
                        isDefault: a._id === action.payload._id,
                    }));
                }
            });

        // Delete
        builder
            .addCase(deleteAddressThunk.fulfilled, (state, action) => {
                state.addresses = state.addresses.filter((a) => a._id !== action.payload);
            });
    },
});

export const { clearAddressState } = addressSlice.actions;

// ─── Selectors ───────────────────────────────────────────────────────────────

export const selectAddresses = (state) => state.addresses.addresses;
export const selectAddressesLoading = (state) => state.addresses.loading;
export const selectAddressesError = (state) => state.addresses.error;

export default addressSlice.reducer;
