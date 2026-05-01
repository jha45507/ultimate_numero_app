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
            itemTotal: 0,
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



// REMEDY KIT STATE STRUCTURE
/*

 remedyKit: {
    items: {
      bracelets: [
        {
          _id: '69c61603588f1512cb16bb2c',
          name: 'Citrine, Yellow Calcite, Orange Calcite Bracelet',
          slug: 'citrine-yellow-orange-calcite-bracelet',
          description: 'This vibrant bracelet combines Citrine, Yellow Calcite, and Orange Calcite to enhance creativity and positivity. These stones stimulate energy, boost confidence, and support overall health and vitality.',
          shortDescription: 'Boost creativity and health with vibrant healing crystals.',
          price: 999,
          discountPrice: 499,
          images: [
            'https://picsum.photos/seed/prod1a/600/600'
          ],
          category: {
            _id: '69ae72ee7840de50471d8544',
            name: 'Bracelets',
            slug: 'bracelets'
          },
          rating: 4,
          reviewCount: 8,
          stock: 10,
          sizes: null,
          tags: [
            'bracelet',
            'numerology'
          ],
          isFeatured: false,
          active: true,
          isForKit: true,
          missingNumber: 3,
          impact: [
            'Health'
          ]
        },
        {
          _id: '69c61603588f1512cb16bb30',
          name: 'Amethyst, Labradorite, Fluorite Bracelet',
          slug: 'amethyst-labradorite-fluorite-bracelet',
          description: 'This spiritual bracelet features Amethyst, Labradorite, and Fluorite to enhance intuition and awareness. It supports meditation, inner growth, and higher consciousness.',
          shortDescription: 'Boost spiritual awareness and intuition with powerful crystals.',
          price: 1249,
          discountPrice: 499,
          images: [
            'https://picsum.photos/seed/prod1a/600/600'
          ],
          category: {
            _id: '69ae72ee7840de50471d8544',
            name: 'Bracelets',
            slug: 'bracelets'
          },
          rating: 4.5,
          reviewCount: 14,
          stock: 10,
          sizes: null,
          tags: [
            'bracelet',
            'numerology'
          ],
          isFeatured: false,
          active: true,
          isForKit: true,
          missingNumber: 7,
          impact: [
            'Spirituality'
          ]
        },
        {
          _id: '69c61603588f1512cb16bb31',
          name: 'Black Tourmaline, Pyrite, Shungite Bracelet',
          slug: 'black-tourmaline-pyrite-shungite-bracelet',
          description: 'A powerful protection bracelet with Black Tourmaline, Pyrite, and Shungite. It shields against negative energies, enhances confidence, and provides strong protection from evil influences.',
          shortDescription: 'Protect yourself from negativity with powerful shielding stones.',
          price: 1499,
          discountPrice: 499,
          images: [
            'https://picsum.photos/seed/prod1a/600/600'
          ],
          category: {
            _id: '69ae72ee7840de50471d8544',
            name: 'Bracelets',
            slug: 'bracelets'
          },
          rating: 4.6,
          reviewCount: 16,
          stock: 10,
          sizes: null,
          tags: [
            'bracelet',
            'numerology'
          ],
          isFeatured: false,
          active: true,
          isForKit: true,
          missingNumber: 8,
          impact: [
            'Protection'
          ]
        }
      ],
      'numerology remedies': [
        {
          _id: '69c61719588f1512cb16bb35',
          name: 'Green Stone Pyramid',
          slug: 'green-stone-pyramid',
          description: 'This green stone pyramid enhances healing energy and promotes physical well-being. It balances energy and supports overall health and vitality.',
          shortDescription: 'Promote health and healing with a green energy pyramid.',
          price: 899,
          discountPrice: 399,
          images: [
            'https://picsum.photos/seed/prod1a/600/600'
          ],
          category: {
            _id: '69ae72ee7840de50471d8546',
            name: 'Numerology Remedies',
            slug: 'numerology-remedies'
          },
          rating: 4,
          reviewCount: 8,
          stock: 10,
          sizes: null,
          tags: [
            'remedy',
            'numerology'
          ],
          isFeatured: false,
          active: true,
          isForKit: true,
          missingNumber: 3,
          impact: [
            'Health'
          ]
        },
        {
          _id: '69c61719588f1512cb16bb39',
          name: 'Metal Showpiece / Wind Chime',
          slug: 'metal-showpiece-wind-chime',
          description: 'A metal showpiece or wind chime designed to enhance spiritual awareness and inner peace. Ideal for meditation and mindfulness.',
          shortDescription: 'Boost spirituality and inner peace with metal decor.',
          price: 1199,
          discountPrice: 549,
          images: [
            'https://picsum.photos/seed/prod1a/600/600'
          ],
          category: {
            _id: '69ae72ee7840de50471d8546',
            name: 'Numerology Remedies',
            slug: 'numerology-remedies'
          },
          rating: 4.4,
          reviewCount: 13,
          stock: 10,
          sizes: null,
          tags: [
            'remedy',
            'numerology'
          ],
          isFeatured: false,
          active: true,
          isForKit: true,
          missingNumber: 7,
          impact: [
            'Spirituality'
          ]
        },
        {
          _id: '69c61719588f1512cb16bb3a',
          name: 'Rock Showpiece',
          slug: 'rock-showpiece',
          description: 'A rock showpiece that provides strong protection from negative energies and enhances confidence and stability.',
          shortDescription: 'Shield yourself from negativity with a protective rock showpiece.',
          price: 999,
          discountPrice: 499,
          images: [
            'https://picsum.photos/seed/prod1a/600/600'
          ],
          category: {
            _id: '69ae72ee7840de50471d8546',
            name: 'Numerology Remedies',
            slug: 'numerology-remedies'
          },
          rating: 4.3,
          reviewCount: 12,
          stock: 10,
          sizes: null,
          tags: [
            'remedy',
            'numerology'
          ],
          isFeatured: false,
          active: true,
          isForKit: true,
          missingNumber: 8,
          impact: [
            'Protection'
          ]
        }
      ]
    },
    itemCount: 6,
    itemTotal: 2944,
    user: {
      _id: '69a13aa125e7bc6ef813aa6f',
      profileImage: '',
      fullName: 'Mohd Azkar',
      email: 'azkaar@jcchaudhry.com',
      countryCode: '91',
      phone: '8840375826',
      isVerified: false,
      isBlocked: false,
      isDeleted: false,
      verificationToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OWExM2FhMTI1ZTdiYzZlZjgxM2FhNmYiLCJpYXQiOjE3NzIxNzM5ODV9.t-UVgVZzce8g2XfltO8Y6uq91hRznFUCcO-lTu3iQwk',
      fcmToken: null,
      createdDateISO: '2026-02-27',
      userDetails: {
        _id: '69a13aa125e7bc6ef813aa70',
        user: '69a13aa125e7bc6ef813aa6f',
        dob: '1960-10-10',
        psychicNumber: 1,
        destinyNumber: 9,
        nameNumber: 6,
        pythagoreanNumber: 7,
        soulUrgeNumber: 9,
        personalityNumber: 6,
        maritalStatus: 'Single',
        createdAt: '2026-02-27T06:33:05.279Z',
        updatedAt: '2026-03-27T06:33:31.101Z',
        __v: 0,
        adharNumber: '',
        dateOfMarriage: '',
        drivingLicenseNumber: '',
        gender: '',
        houseNumber: '',
        housingStatus: '',
        passportNumber: '',
        spouseDOB: '2004-04-04',
        spouseName: ''
      },
      createdAt: '2026-02-27T06:33:05.285Z',
      updatedAt: '2026-03-27T06:33:30.951Z',
      __v: 0,
      phone2: ''
    },
    totalCalculation: 2944,
    missingNumber: [
      3,
      7,
      8
    ],
    images: [
      'https://picsum.photos/seed/prod1a/600/600',
      'https://picsum.photos/seed/prod1a/600/600',
      'https://picsum.photos/seed/prod1a/600/600',
      'https://picsum.photos/seed/prod1a/600/600',
      'https://picsum.photos/seed/prod1a/600/600',
      'https://picsum.photos/seed/prod1a/600/600'
    ]
  }
*/