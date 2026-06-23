import { createSlice } from '@reduxjs/toolkit';

const initialProducts = [
  {
    id: 'prod-101',
    name: 'Blue Buffalo Wilderness High Protein Dry Dog Food',
    category: 'Pet Food',
    price: 2499,
    autoshipPrice: 2249,
    rating: 4.8,
    reviewsCount: 1840,
    image: '🥩',
    description: 'Formulated with delicious, protein-rich deboned salmon and nutrient-dense antioxidant kibble. Promotes strong muscles and optimal joint health.',
    brand: 'Blue Buffalo',
    inStock: true,
    size: '12 kg bag',
    dietType: 'Grain-Free, High-Protein',
    features: ['Real deboned salmon is the 1st ingredient', 'No chicken/poultry by-product meals', 'Grain-free carbohydrate blend']
  },
  {
    id: 'prod-102',
    name: 'Greenies Grain-Free Dental Dog Treats',
    category: 'Treats',
    price: 899,
    autoshipPrice: 809,
    rating: 4.9,
    reviewsCount: 2950,
    image: '🦴',
    description: 'Unique texture fights plaque and tartar. Easy to digest and packed with vitamins, minerals, and nutrients to keep your pet healthy.',
    brand: 'Greenies',
    inStock: true,
    size: '36 Count',
    dietType: 'Grain-Free, Dental Care',
    features: ['Cleans teeth and freshens breath', 'VOHC approved for tartar control', 'Natural, easy-to-digest ingredients']
  },
  {
    id: 'prod-103',
    name: 'Zesty Paws Wild Alaskan Salmon Oil Supplement',
    category: 'Supplements',
    price: 1599,
    autoshipPrice: 1439,
    rating: 4.7,
    reviewsCount: 940,
    image: '🧴',
    description: 'Rich in EPA and DHA Omega-3 fatty acids. Promotes smooth skin, a shining coat, joint health, and strong cardiovascular performance.',
    brand: 'Zesty Paws',
    inStock: true,
    size: '250 ml liquid',
    dietType: 'Omega-3 Supplement',
    features: ['Liquid pump bottle for easy serving', 'Sourced from wild-caught Alaskan salmon', 'Supports coat health and skin irritation relief']
  },
  {
    id: 'prod-104',
    name: 'Orthopedic Memory Foam Pet Bed',
    category: 'Accessories',
    price: 4999,
    autoshipPrice: 4499,
    rating: 4.6,
    reviewsCount: 610,
    image: '🛏️',
    description: 'High-density memory foam provides therapeutic relief for sore muscles, joint pain, and senior dogs. Features a machine-washable waterproof cover.',
    brand: 'FurHaven',
    inStock: true,
    size: 'Large (36" x 27")',
    dietType: 'Sleeping Comfort',
    features: ['Medical-grade orthopedic foam base', 'Removable, water-resistant cover', 'Non-skid bottom keeps bed in place']
  },
  {
    id: 'prod-105',
    name: 'KONG Classic Durable Rubber Chew Toy',
    category: 'Toys',
    price: 699,
    autoshipPrice: 629,
    rating: 4.9,
    reviewsCount: 4210,
    image: '🧸',
    description: 'Super-durable natural rubber compound. Unpredictable bounce for fetch games. Great for stuffing treats or peanut butter to reduce boredom.',
    brand: 'KONG',
    inStock: true,
    size: 'Medium',
    dietType: 'Play & Stimulation',
    features: ['Helps resolve chewing, teething, and anxiety', 'Dishwasher safe for easy cleaning', 'Veterinarian recommended rubber toy']
  },
  {
    id: 'prod-106',
    name: "Burt's Bees Oatmeal Shampoo for Dogs",
    category: 'Grooming',
    price: 549,
    autoshipPrice: 494,
    rating: 4.5,
    reviewsCount: 512,
    image: '🧴',
    description: 'Formulated with colloidal oat flour, honey, and green tea extract. Cleans, conditions, and deeply moisturizes dry, itchy, or irritated skin.',
    brand: "Burt's Bees",
    inStock: true,
    size: '500 ml bottle',
    dietType: 'Gentle Cleansing',
    features: ['pH balanced specifically for dogs', 'Cruelty-free, paraben-free, sulfate-free', 'Soothes dry skin and dander']
  },
  {
    id: 'prod-107',
    name: 'Flea & Tick Prevention Chews',
    category: 'Medicines',
    price: 2199,
    autoshipPrice: 1979,
    rating: 4.4,
    reviewsCount: 380,
    image: '💊',
    description: 'Monthly preventative chewables. Rapidly eliminates fleas, ticks, and mosquito larvae before they infect your pet. Delicious beef flavor.',
    brand: 'Frontline',
    inStock: false,
    size: '3 Chews (3 Month Pack)',
    dietType: 'Veterinary Medication',
    features: ['Starts killing fleas in 4 hours', 'Beef flavor chewable is easy to feed', 'Protects against ticks and lice']
  }
];

const initialState = {
  products: initialProducts,
  searchQuery: '',
  selectedCategory: 'All',
  cart: [],
  wishlist: [],
  orders: [
    {
      id: 'ORD-55421',
      date: '2026-06-15',
      items: [
        { id: 'prod-105', name: 'KONG Classic Durable Rubber Chew Toy', price: 699, qty: 1, autoship: false }
      ],
      subtotal: 699,
      deliveryCharge: 50,
      total: 749,
      status: 'Delivered', // Shipped, Processing, Delivered, Returned
      trackingNumber: 'TRK-98127391',
      carrier: 'Delhivery',
      returnRequested: false,
      returnReason: '',
      refundStatus: 'none' // none, requested, approved, refunded
    }
  ],
  activeTrackingId: null
};

const shopSlice = createSlice({
  name: 'shop',
  initialState,
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
    addToCart: (state, action) => {
      const { product, quantity = 1, autoship = false } = action.payload;
      const existingItem = state.cart.find(item => item.id === product.id);
      if (existingItem) {
        existingItem.qty += quantity;
      } else {
        state.cart.push({
          id: product.id,
          name: product.name,
          price: product.price,
          autoshipPrice: product.autoshipPrice,
          image: product.image,
          category: product.category,
          size: product.size,
          brand: product.brand,
          qty: quantity,
          autoship
        });
      }
    },
    removeFromCart: (state, action) => {
      const productId = action.payload;
      state.cart = state.cart.filter(item => item.id !== productId);
    },
    updateCartQuantity: (state, action) => {
      const { productId, qty } = action.payload;
      const item = state.cart.find(item => item.id === productId);
      if (item) {
        item.qty = Math.max(1, qty);
      }
    },
    toggleCartAutoship: (state, action) => {
      const productId = action.payload;
      const item = state.cart.find(item => item.id === productId);
      if (item) {
        item.autoship = !item.autoship;
      }
    },
    addToWishlist: (state, action) => {
      const product = action.payload;
      if (!state.wishlist.some(item => item.id === product.id)) {
        state.wishlist.push(product);
      }
    },
    removeFromWishlist: (state, action) => {
      const productId = action.payload;
      state.wishlist = state.wishlist.filter(item => item.id !== productId);
    },
    checkoutCart: (state, action) => {
      const { address, paymentMethod } = action.payload;
      
      const orderItems = state.cart.map(item => ({ ...item }));
      const subtotal = orderItems.reduce((acc, item) => {
        const itemPrice = item.autoship ? item.autoshipPrice : item.price;
        return acc + (itemPrice * item.qty);
      }, 0);
      
      const tax = Math.round(subtotal * 0.18);
      const deliveryCharge = subtotal > 1500 ? 0 : 90;
      const total = subtotal + tax + deliveryCharge;

      const newOrder = {
        id: 'ORD-' + Math.floor(10000 + Math.random() * 90000),
        date: new Date().toISOString().split('T')[0],
        items: orderItems,
        subtotal,
        tax,
        deliveryCharge,
        total,
        status: 'Processing',
        trackingNumber: 'TRK-' + Math.floor(10000000 + Math.random() * 90000000),
        carrier: 'BlueDart',
        returnRequested: false,
        returnReason: '',
        refundStatus: 'none'
      };

      state.orders.unshift(newOrder);
      state.cart = []; // Clear Cart
    },
    requestReturn: (state, action) => {
      const { orderId, reason } = action.payload;
      const order = state.orders.find(ord => ord.id === orderId);
      if (order) {
        order.returnRequested = true;
        order.returnReason = reason;
        order.status = 'Returned';
        order.refundStatus = 'requested';
      }
    },
    updateRefundStatus: (state, action) => {
      const { orderId, refundStatus } = action.payload;
      const order = state.orders.find(ord => ord.id === orderId);
      if (order) {
        order.refundStatus = refundStatus;
      }
    },
    setActiveTrackingId: (state, action) => {
      state.activeTrackingId = action.payload;
    }
  }
});

export const {
  setSearchQuery, setSelectedCategory, addToCart, removeFromCart,
  updateCartQuantity, toggleCartAutoship, addToWishlist, removeFromWishlist,
  checkoutCart, requestReturn, updateRefundStatus, setActiveTrackingId
} = shopSlice.actions;

export default shopSlice.reducer;
