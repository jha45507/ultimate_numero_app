import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as shopApi from '../../utils/shopApi';
import { dummyProducts, dummyFeaturedSections, dummyCategories } from '../../utils/shopDummyData';

const USE_DUMMY = false;

// ─── Async thunks ──────────────────────────────────────────────────────────

export const fetchProducts = createAsyncThunk('shop/fetchProducts', async (params, { rejectWithValue }) => {
    try {
        if (USE_DUMMY) {
            let products = [...dummyProducts];

            // Filter by category
            if (params?.category) {
                products = products.filter((p) => p.category.slug === params.category);
            }
            // Filter by in-stock
            if (params?.inStock) {
                products = products.filter((p) => p.stock > 0);
            }
            // Filter by price range
            if (params?.minPrice) {
                products = products.filter((p) => (p.discountPrice || p.price) >= params.minPrice);
            }
            if (params?.maxPrice) {
                products = products.filter((p) => (p.discountPrice || p.price) <= params.maxPrice);
            }
            // Filter by rating
            if (params?.minRating) {
                products = products.filter((p) => p.rating >= params.minRating);
            }
            // Search
            if (params?.search) {
                const q = params.search.toLowerCase();
                products = products.filter((p) => p.name.toLowerCase().includes(q));
            }

            // Sorting
            const sort = params?.sort || 'popular';
            switch (sort) {
                case 'price_low':
                    products.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
                    break;
                case 'price_high':
                    products.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
                    break;
                case 'newest':
                    products.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
                    break;
                default: // popular — by review count
                    products.sort((a, b) => b.reviewCount - a.reviewCount);
            }

            // Pagination
            const page = params?.page || 1;
            const limit = params?.limit || 12;
            const start = (page - 1) * limit;
            const paginatedProducts = products.slice(start, start + limit);

            return {
                products: paginatedProducts,
                total: products.length,
                page,
                totalPages: Math.ceil(products.length / limit),
            };
        }

        const { data } = await shopApi.fetchProducts(params);
        return data;
    } catch (err) {
        return rejectWithValue(err.response?.data?.message || 'Failed to fetch products');
    }
});

// export const fetchFeaturedProducts = createAsyncThunk('shop/fetchFeatured', async (_, { rejectWithValue }) => {
//     try {
//         if (USE_DUMMY) return dummyFeaturedSections;
//         const responses = await Promise.all([
//             shopApi.fetchFeaturedProducts('mostPopular'),
//             shopApi.fetchFeaturedProducts('mostBought'),
//             shopApi.fetchFeaturedProducts('recentlyAdded'),
//             shopApi.fetchFeaturedProducts('newInStock'),
//         ]);
//         return {
//             mostPopular: responses[0].data.data,
//             mostBought: responses[1].data.data,
//             recentlyAdded: responses[2].data.data,
//             newInStock: responses[3].data.data,
//         };
//     } catch (err) {
//         return rejectWithValue(err.response?.data?.message || 'Failed to fetch featured');
//     }
// });

export const fetchProductDetail = createAsyncThunk('shop/fetchProductDetail', async (slug, { rejectWithValue }) => {
    try {
        if (USE_DUMMY) {
            const product = dummyProducts.find((p) => p.slug === slug);
            if (!product) throw new Error('Product not found');
            return product;
        }
        const { data } = await shopApi.fetchProductBySlug(slug);
        return data.data;
    } catch (err) {
        return rejectWithValue(err.response?.data?.message || 'Product not found');
    }
});

export const fetchCategories = createAsyncThunk('shop/fetchCategories', async (_, { rejectWithValue }) => {
    try {
        if (USE_DUMMY) return dummyCategories;
        const { data } = await shopApi.fetchCategories();
        return data.data;
    } catch (err) {
        return rejectWithValue(err.response?.data?.message || 'Failed to fetch categories');
    }
});

// ─── Slice ──────────────────────────────────────────────────────────────────

const shopSlice = createSlice({
    name: 'shop',
    initialState: {
        products: [],
        total: 0,
        page: 1,
        totalPages: 1,
        featured: null,
        categories: [],
        currentProduct: null,
        loading: false,
        detailLoading: false,
        featuredLoading: false,
        error: null,
        filters: {
            category: '',
            minPrice: '',
            maxPrice: '',
            minRating: '',
            inStock: false,
            sort: 'popular',
            search: '',
            page: 1,
        },
        recentlyViewed: [],
    },
    reducers: {
        setFilters: (state, action) => {
            state.filters = { ...state.filters, ...action.payload, page: action.payload.page || 1 };
        },
        resetFilters: (state) => {
            state.filters = { category: '', minPrice: '', maxPrice: '', minRating: '', inStock: false, sort: 'popular', search: '', page: 1 };
        },
        addToRecentlyViewed: (state, action) => {
            const product = action.payload;
            state.recentlyViewed = [product, ...state.recentlyViewed.filter((p) => p._id !== product._id)].slice(0, 10);
        },
        clearCurrentProduct: (state) => {
            state.currentProduct = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // Products
            .addCase(fetchProducts.pending, (state) => { state.loading = true; state.error = null; })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.loading = false;
                state.products = action.payload.data;
                state.total = action.payload.pagination.total;
                state.page = action.payload.pagination.page;
                state.totalPages = action.payload.pagination.totalPages;
            })
            .addCase(fetchProducts.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
            // Featured
            // .addCase(fetchFeaturedProducts.pending, (state) => { state.featuredLoading = true; })
            // .addCase(fetchFeaturedProducts.fulfilled, (state, action) => { state.featuredLoading = false; state.featured = action.payload; })
            // .addCase(fetchFeaturedProducts.rejected, (state) => { state.featuredLoading = false; })
            // // Product detail
            .addCase(fetchProductDetail.pending, (state) => { state.detailLoading = true; state.error = null; })
            .addCase(fetchProductDetail.fulfilled, (state, action) => { state.detailLoading = false; state.currentProduct = action.payload; })
            .addCase(fetchProductDetail.rejected, (state, action) => { state.detailLoading = false; state.error = action.payload; })
            // Categories
            .addCase(fetchCategories.fulfilled, (state, action) => { state.categories = action.payload; });
    },
});

export const { setFilters, resetFilters, addToRecentlyViewed, clearCurrentProduct } = shopSlice.actions;

// ─── Selectors ──────────────────────────────────────────────────────────────

export const selectProducts = (state) => state.shop.products;
export const selectShopLoading = (state) => state.shop.loading;
export const selectShopError = (state) => state.shop.error;
export const selectFeaturedProducts = (state) => state.shop.featured;
export const selectCurrentProduct = (state) => state.shop.currentProduct;
export const selectDetailLoading = (state) => state.shop.detailLoading;
export const selectCategories = (state) => state.shop.categories;
export const selectFilters = (state) => state.shop.filters;
export const selectPagination = (state) => ({ page: state.shop.page, totalPages: state.shop.totalPages, total: state.shop.total });
export const selectRecentlyViewed = (state) => state.shop.recentlyViewed;

export default shopSlice.reducer;
