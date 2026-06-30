/**
 * Dummy data for the shop module — used until backend APIs are ready.
 */

// ─── Categories ─────────────────────────────────────────────────────────────

export const dummyCategories = [
    { _id: '69ae72ee7840de50471d8541', name: 'Gemstones', slug: 'gemstones', image: '/images/categories/gemstones.jpg', count: 24 },
    { _id: '69ae72ee7840de50471d8542', name: 'Rudraksha', slug: 'rudraksha', image: '/images/categories/rudraksha.jpg', count: 18 },
    { _id: '69ae72ee7840de50471d8543', name: 'Yantras', slug: 'yantras', image: '/images/categories/yantras.jpg', count: 12 },
    { _id: '69ae72ee7840de50471d8544', name: 'Bracelets', slug: 'bracelets', image: '/images/categories/bracelets.jpg', count: 30 },
    { _id: '69ae72ee7840de50471d8545', name: 'Books', slug: 'books', image: '/images/categories/books.jpg', count: 15 },
    { _id: '69ae72ee7840de50471d8546', name: 'Accessories', slug: 'accessories', image: '/images/categories/accessories.jpg', count: 22 },
];

// ─── Helper ─────────────────────────────────────────────────────────────────

const makeProduct = (id, overrides = {}) => ({
    _id: `prod${id}`,
    name: `Numerology Product ${id}`,
    slug: `numerology-product-${id}`,
    description: 'A powerful numerology-inspired product crafted for spiritual well-being and cosmic alignment. Made with premium materials and energised through vedic rituals.',
    shortDescription: 'Premium numerology product for spiritual well-being.',
    price: 999 + id * 100,
    discountPrice: id % 3 === 0 ? 799 + id * 80 : null,
    images: [
        `https://picsum.photos/seed/prod${id}a/600/600`,
        `https://picsum.photos/seed/prod${id}b/600/600`,
        `https://picsum.photos/seed/prod${id}c/600/600`,
    ],
    category: dummyCategories[id % dummyCategories.length]._id,
    rating: parseFloat((3.5 + (id % 15) * 0.1).toFixed(1)),
    reviewCount: 10 + id * 3,
    stock: id % 7 === 0 ? 0 : 5 + id * 2,
    sizes: id % 4 === 0 ? ['S', 'M', 'L', 'XL'] : null,
    tags: ['numerology', 'spiritual'],
    isFeatured: id <= 8,
    createdAt: new Date(Date.now() - id * 86400000).toISOString(),
    ...overrides,
});

// ─── Products ───────────────────────────────────────────────────────────────

export const dummyProducts = Array.from({ length: 40 }, (_, i) => makeProduct(i + 1));



export const dummyFeaturedSections = {
    mostPopular: dummyProducts.slice(0, 8),
    mostBought: dummyProducts.slice(8, 16),
    recentlyAdded: dummyProducts.slice(16, 24),
    newInStock: dummyProducts.slice(24, 32),
};

// ─── Cart ───────────────────────────────────────────────────────────────────

export const dummyCart = {
    items: [
        { _id: 'ci1', product: dummyProducts[0], quantity: 2, size: null },
        { _id: 'ci2', product: dummyProducts[4], quantity: 1, size: 'M' },
        { _id: 'ci3', product: dummyProducts[9], quantity: 3, size: null },
    ],
    coupon: null,
    subtotal: 0,  // computed at render time
    discount: 0,
    deliveryCharge: 49,
    total: 0,
};

// compute subtotal / total
dummyCart.subtotal = dummyCart.items.reduce((sum, item) => {
    const price = item.product.discountPrice || item.product.price;
    return sum + price * item.quantity;
}, 0);
dummyCart.total = dummyCart.subtotal - dummyCart.discount + dummyCart.deliveryCharge;

// ─── Orders ─────────────────────────────────────────────────────────────────

export const dummyOrders = [
    {
        _id: 'ord1',
        orderId: 'ORD-20260101-001',
        items: [
            { product: dummyProducts[0], quantity: 1, size: null, price: dummyProducts[0].price },
            { product: dummyProducts[3], quantity: 2, size: 'L', price: dummyProducts[3].price },
        ],
        total: 3497,
        status: 'delivered',
        paymentMethod: 'online',
        address: { fullName: 'John Doe', phone: '9876543210', address: '123, MG Road, Mumbai', city: 'Mumbai', state: 'Maharashtra', pincode: '400001' },
        createdAt: '2026-01-01T10:00:00Z',
    },
    {
        _id: 'ord2',
        orderId: 'ORD-20260115-002',
        items: [
            { product: dummyProducts[6], quantity: 1, size: null, price: dummyProducts[6].price },
        ],
        total: 1699,
        status: 'shipped',
        paymentMethod: 'cod',
        address: { fullName: 'Jane Smith', phone: '9876543211', address: '456, Park Street, Delhi', city: 'Delhi', state: 'Delhi', pincode: '110001' },
        createdAt: '2026-01-15T12:30:00Z',
    },
    {
        _id: 'ord3',
        orderId: 'ORD-20260201-003',
        items: [
            { product: dummyProducts[10], quantity: 3, size: 'M', price: dummyProducts[10].price },
        ],
        total: 5097,
        status: 'pending',
        paymentMethod: 'online',
        address: { fullName: 'Ravi Kumar', phone: '9876543212', address: '789, Nehru Nagar, Pune', city: 'Pune', state: 'Maharashtra', pincode: '411001' },
        createdAt: '2026-02-01T09:15:00Z',
    },
];

// ─── Wishlist ───────────────────────────────────────────────────────────────

export const dummyWishlist = dummyProducts.slice(2, 7);

// ─── Reviews ────────────────────────────────────────────────────────────────

export const dummyReviews = [
    { _id: 'rev1', user: { name: 'Amit S.' }, rating: 5, comment: 'Amazing quality! Truly energised product.', createdAt: '2026-01-20T08:00:00Z' },
    { _id: 'rev2', user: { name: 'Priya R.' }, rating: 4, comment: 'Good product, packaging could be better.', createdAt: '2026-01-18T14:30:00Z' },
    { _id: 'rev3', user: { name: 'Rahul M.' }, rating: 5, comment: 'Bought it on recommendation, exceeded expectations!', createdAt: '2026-01-15T11:00:00Z' },
    { _id: 'rev4', user: { name: 'Sneha K.' }, rating: 3, comment: 'Decent product. Arrived a bit late.', createdAt: '2026-01-10T09:00:00Z' },
    { _id: 'rev5', user: { name: 'Vikas P.' }, rating: 4, comment: 'Worth the price. Will buy again.', createdAt: '2026-01-05T16:45:00Z' },
];

// ─── Addresses ──────────────────────────────────────────────────────────────

export const dummyAddresses = [
    { _id: 'addr1', fullName: 'John Doe', phone: '9876543210', address: '123, MG Road', city: 'Mumbai', state: 'Maharashtra', pincode: '400001', isDefault: true },
    { _id: 'addr2', fullName: 'John Doe', phone: '9876543210', address: '456, Park Street', city: 'Delhi', state: 'Delhi', pincode: '110001', isDefault: false },
];
