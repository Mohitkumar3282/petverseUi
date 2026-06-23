import os

store_dir = r"c:\Users\SYSTEMS\Documents\GitHub\petverseUi\frontend\users\PetVerse\store"
os.makedirs(store_dir, exist_ok=True)

# 1. store.js
store_code = """import { configureStore } from '@reduxjs/toolkit';
import mealsReducer from './mealSlice';
import shopReducer from './shopSlice';
import doctorReducer from './doctorSlice';
import eventsReducer from './eventSlice';

const store = configureStore({
  reducer: {
    meals: mealsReducer,
    shop: shopReducer,
    doctor: doctorReducer,
    events: eventsReducer,
  },
});

export default store;
"""

# 2. mealSlice.js
meal_code = """import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  subscription: {
    id: 'SUB-98721',
    planId: 'monthly',
    planName: 'Monthly Deluxe Plan',
    petName: 'Buddy',
    petBreed: 'Golden Retriever',
    status: 'active',
    remainingDays: 18,
    startDate: '2026-06-10',
    endDate: '2026-07-10',
    nextDeliveryDate: '2026-06-24',
    nextDeliveryTime: '08:00 AM - 09:30 AM',
    price: 3499,
  },
  freeTrial: {
    eligible: true,
    claimed: false,
    petInfo: { name: '', type: 'Dog', breed: '', age: '', weight: '' },
    trialMeal: { type: 'Wet Food', deliveryDate: '', deliveryTime: '08:00 AM - 09:30 AM' }
  },
  selectedPlan: 'monthly',
  config: {
    quantity: 2,
    timings: ['Breakfast', 'Dinner'],
    deliveryTimeSlot: 'Morning (07:30 AM - 09:00 AM)',
    deliveryAddress: 'Apt 402, Royal Gardens, Sector 4, HSR Layout, Bengaluru - 560102',
    deliveryArea: 'HSR Layout, Bengaluru',
    basePrice: 150,
    deliveryCharge: 30,
    discount: 15,
  },
  preferences: {
    foodTypes: ['Wet Food', 'Cooked Food'],
    frequency: '2 Meals',
    dietaryRestrictions: 'Allergic to chicken proteins. Prefers turkey, salmon, and organic pumpkins.',
    updatedAt: '2026-06-20',
  },
  activeDelivery: {
    id: 'DEL-22349',
    status: 'Out For Delivery',
    progressBar: 65,
    eta: '08:45 AM',
    deliveryPartner: {
      name: 'Ramesh Gowda',
      phone: '+91 98765 43210',
      rating: 4.8,
      vehicle: 'Two Wheeler (KA-51-EF-4321)'
    },
    items: [
      { name: 'Organic Turkey Stew (Breakfast)', qty: 1, type: 'Wet Food' },
      { name: 'Gently Cooked Salmon & Rice (Dinner)', qty: 1, type: 'Cooked Food' }
    ]
  },
  feedbacks: {},
  history: [
    {
      id: 'DEL-22348',
      date: '2026-06-22',
      status: 'Delivered',
      items: [
        { name: 'Organic Turkey Stew', qty: 1, type: 'Wet Food' },
        { name: 'Gently Cooked Salmon & Rice', qty: 1, type: 'Cooked Food' }
      ],
      cost: 330,
      feedbackSubmitted: false
    },
    {
      id: 'DEL-22347',
      date: '2026-06-21',
      status: 'Delivered',
      items: [
        { name: 'Dehydrated Lamb Strips', qty: 1, type: 'Dry Food' }
      ],
      cost: 180,
      feedbackSubmitted: true,
      rating: 5,
      comments: 'Buddy absolutely loved the lamb bites!'
    }
  ]
};

const mealSlice = createSlice({
  name: 'meals',
  initialState,
  reducers: {
    updateSubscriptionStatus: (state, action) => {
      state.subscription.status = action.payload.status;
    },
    cancelSubscription: (state) => {
      state.subscription.status = 'cancelled';
      state.subscription.remainingDays = 0;
    },
    clearSubscription: (state) => {
      state.subscription = { status: 'none' };
      state.activeDelivery = null;
    },
    selectPlan: (state, action) => {
      state.selectedPlan = action.payload;
    },
    claimFreeTrial: (state, action) => {
      state.freeTrial.claimed = true;
      state.freeTrial.petInfo = action.payload.petInfo;
      state.freeTrial.trialMeal = action.payload.trialMeal;
      
      // Auto register standard trial subscription
      state.subscription = {
        id: 'SUB-' + Math.floor(10000 + Math.random() * 90000),
        planId: 'free-trial',
        planName: '7-Day Free Trial Meal Pack',
        petName: action.payload.petInfo.name || 'Buddy',
        petBreed: action.payload.petInfo.breed || 'Golden Retriever',
        status: 'active',
        remainingDays: 7,
        startDate: new Date().toISOString().split('T')[0],
        endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        nextDeliveryDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        nextDeliveryTime: '08:00 AM - 09:30 AM',
        price: 0
      };

      state.activeDelivery = {
        id: 'DEL-' + Math.floor(10000 + Math.random() * 90000),
        status: 'Preparing',
        progressBar: 15,
        eta: 'Tomorrow Morning',
        deliveryPartner: {
          name: 'Suresh Kumar',
          phone: '+91 99887 76655',
          rating: 4.9,
          vehicle: 'E-Bike (KA-51-EM-1122)'
        },
        items: [
          { name: `${action.payload.trialMeal.type} Starter Bundle`, qty: 1, type: action.payload.trialMeal.type }
        ]
      };
    },
    saveConfiguration: (state, action) => {
      state.config = { ...state.config, ...action.payload };
    },
    savePreferences: (state, action) => {
      state.preferences = {
        ...state.preferences,
        ...action.payload,
        updatedAt: new Date().toISOString().split('T')[0]
      };
    },
    simulateDeliveryProgress: (state, action) => {
      if (state.activeDelivery) {
        state.activeDelivery.progressBar = action.payload.progress;
        state.activeDelivery.status = action.payload.status;
        if (action.payload.eta) {
          state.activeDelivery.eta = action.payload.eta;
        }
      }
    },
    skipNextShipment: (state) => {
      const currentNext = new Date(state.subscription.nextDeliveryDate);
      currentNext.setDate(currentNext.getDate() + 7);
      state.subscription.nextDeliveryDate = currentNext.toISOString().split('T')[0];
    },
    shipNow: (state) => {
      if (state.activeDelivery) {
        state.activeDelivery.status = 'Preparing';
        state.activeDelivery.progressBar = 15;
        state.activeDelivery.eta = 'Within 4 Hours';
      }
    },
    submitFeedback: (state, action) => {
      const { deliveryId, rating, comments } = action.payload;
      const order = state.history.find(ord => ord.id === deliveryId);
      if (order) {
        order.feedbackSubmitted = true;
        order.rating = rating;
        order.comments = comments;
      }
      state.feedbacks[deliveryId] = { rating, comments, date: new Date().toISOString().split('T')[0] };
    }
  }
});

export const {
  updateSubscriptionStatus, cancelSubscription, clearSubscription, selectPlan,
  claimFreeTrial, saveConfiguration, savePreferences, simulateDeliveryProgress,
  skipNextShipment, shipNow, submitFeedback
} = mealSlice.actions;

export default mealSlice.reducer;
"""

# 3. shopSlice.js
shop_code = """import { createSlice } from '@reduxjs/toolkit';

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
    name: 'Burt\'s Bees Oatmeal Shampoo for Dogs',
    category: 'Grooming',
    price: 549,
    autoshipPrice: 494,
    rating: 4.5,
    reviewsCount: 512,
    image: '🧴',
    description: 'Formulated with colloidal oat flour, honey, and green tea extract. Cleans, conditions, and deeply moisturizes dry, itchy, or irritated skin.',
    brand: 'Burt\'s Bees',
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
"""

# 4. doctorSlice.js
doc_code = """import { createSlice } from '@reduxjs/toolkit';

const mockDoctors = [
  {
    id: 'doc-201',
    name: 'Dr. Ananya Sharma',
    specialty: 'General Practitioner',
    rating: 4.9,
    reviewsCount: 142,
    experience: '8 Years',
    fee: 600,
    online: true,
    verified: true,
    availableSlots: ['09:30 AM', '11:00 AM', '04:30 PM', '06:00 PM'],
    image: '👩‍⚕️',
    hospital: 'Clover Pet Clinic, Indiranagar',
    education: 'BVSc & AH - Veterinary Science',
    bio: 'Specializes in comprehensive canine and feline general medicine. Focuses on preventative care, dermatology, and gastrointestinal diagnostics.'
  },
  {
    id: 'doc-202',
    name: 'Dr. Vikram Malhotra',
    specialty: 'Veterinary Surgeon',
    rating: 4.8,
    reviewsCount: 95,
    experience: '12 Years',
    fee: 900,
    online: true,
    verified: true,
    availableSlots: ['10:00 AM', '12:30 PM', '03:00 PM', '05:30 PM'],
    image: '👨‍⚕️',
    hospital: 'Apex Pet Specialty Hospital, Koramangala',
    education: 'MVSc - Surgery & Radiology',
    bio: 'Senior soft-tissue and orthopedic veterinary surgeon. Expert in fracture repairs, abdominal surgeries, and minimally invasive laparoscopy.'
  },
  {
    id: 'doc-203',
    name: 'Dr. Rohit Verma',
    specialty: 'Veterinary Nutritionist',
    rating: 4.9,
    reviewsCount: 88,
    experience: '6 Years',
    fee: 500,
    online: false,
    verified: true,
    availableSlots: ['11:30 AM', '02:30 PM', '04:00 PM'],
    image: '👨‍⚕️',
    hospital: 'Nourish Pet Care, HSR Layout',
    education: 'MVSc - Animal Nutrition',
    bio: 'Dedicated to helping pet owners design balanced home-cooked diets and custom raw food protocols. Advises on kidney, liver, and obesity disease care.'
  },
  {
    id: 'doc-204',
    name: 'Dr. Simran Kaur',
    specialty: 'Dermatologist',
    rating: 4.7,
    reviewsCount: 64,
    experience: '7 Years',
    fee: 700,
    online: true,
    verified: false,
    availableSlots: ['09:00 AM', '10:30 AM', '01:30 PM', '05:00 PM'],
    image: '👩‍⚕️',
    hospital: 'FurCare Skin Clinic, Whitefield',
    education: 'BVSc & AH, PG Dip. Dermatology',
    bio: 'Expertise in resolving chronic pet skin allergies, ear infections, autoimmune skin disorders, and flea-allergy dermatitis.'
  }
];

const initialState = {
  doctors: mockDoctors,
  appointments: [
    {
      id: 'APT-11202',
      doctor: mockDoctors[0],
      type: 'Video Consultation',
      date: '2026-06-25',
      time: '11:00 AM',
      status: 'Confirmed', // Confirmed, Completed, Cancelled
      notes: 'Buddy has been scratching his ears frequently.',
      prescription: {
        medicines: [
          { name: 'Otomax Ear Drops', dosage: '3 drops in each ear daily', duration: '7 days' },
          { name: 'Cetirizine (10mg)', dosage: 'Half tablet once daily', duration: '5 days' }
        ],
        notes: 'Keep ears dry. Avoid chicken protein for 2 weeks.',
        date: '2026-06-25'
      }
    }
  ],
  vaccinations: [
    { id: 'vac-1', petName: 'Buddy', name: 'Rabies Vaccine (Anti-Rabies)', dateGiven: '2026-01-10', dateDue: '2027-01-10', status: 'Active' },
    { id: 'vac-2', petName: 'Buddy', name: 'DHPP (Distemper, Hepatitis, Parvovirus)', dateGiven: '2026-03-15', dateDue: '2027-03-15', status: 'Active' },
    { id: 'vac-3', petName: 'Buddy', name: 'Leptospirosis Preventative', dateGiven: '2025-06-20', dateDue: '2026-06-20', status: 'Overdue' }
  ],
  medicalHistory: [
    {
      id: 'med-1',
      date: '2026-03-10',
      petName: 'Buddy',
      illness: 'Acute Gastroenteritis',
      treatment: 'Fluid therapy, anti-emetic injection, and bland prescription diet.',
      doctorName: 'Dr. Ananya Sharma',
      prescriptionText: 'Secnidazole (100mg) for 3 days, feed curd-rice.'
    }
  ],
  activeConsultation: {
    inSession: false,
    sessionId: null,
    doctor: null,
    chatMessages: [
      { sender: 'doctor', text: 'Hello! I am Dr. Ananya. Please tell me what symptoms Buddy is showing.', time: '11:00 AM' }
    ],
    notes: ''
  }
};

const doctorSlice = createSlice({
  name: 'doctor',
  initialState,
  reducers: {
    bookAppointment: (state, action) => {
      const { doctorId, type, date, time, notes } = action.payload;
      const doctorObj = state.doctors.find(doc => doc.id === doctorId);
      
      const newApt = {
        id: 'APT-' + Math.floor(10000 + Math.random() * 90000),
        doctor: doctorObj,
        type,
        date,
        time,
        status: 'Confirmed',
        notes
      };

      state.appointments.unshift(newApt);
    },
    cancelAppointment: (state, action) => {
      const aptId = action.payload;
      const apt = state.appointments.find(a => a.id === aptId);
      if (apt) {
        apt.status = 'Cancelled';
      }
    },
    startConsultation: (state, action) => {
      const doctorId = action.payload;
      const doctorObj = state.doctors.find(doc => doc.id === doctorId);
      state.activeConsultation = {
        inSession: true,
        sessionId: 'SES-' + Math.floor(10000 + Math.random() * 90000),
        doctor: doctorObj,
        chatMessages: [
          { sender: 'doctor', text: `Hi there! I am ${doctorObj.name}. Let me check Buddy's health profile.`, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
        ],
        notes: ''
      };
    },
    sendChatMessage: (state, action) => {
      const { sender, text } = action.payload;
      state.activeConsultation.chatMessages.push({
        sender,
        text,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
    },
    endConsultation: (state) => {
      state.activeConsultation.inSession = false;
      state.activeConsultation.sessionId = null;
      state.activeConsultation.doctor = null;
    },
    addVaccinationRecord: (state, action) => {
      state.vaccinations.push({
        id: 'vac-' + Math.floor(10000 + Math.random() * 90000),
        ...action.payload,
        status: 'Active'
      });
    }
  }
});

export const {
  bookAppointment, cancelAppointment, startConsultation,
  sendChatMessage, endConsultation, addVaccinationRecord
} = doctorSlice.actions;

export default doctorSlice.reducer;
"""

# 5. eventSlice.js
evt_code = """import { createSlice } from '@reduxjs/toolkit';

const mockEvents = [
  {
    id: 'evt-301',
    name: 'Pet Birthday Bash Extravaganza',
    category: 'Pet Birthday',
    date: '2026-07-05',
    time: '04:00 PM - 07:00 PM',
    location: 'Cubbon Park Dog Park, Bengaluru',
    fee: 250,
    rating: 4.9,
    image: '🎂',
    description: 'Throw the ultimate birthday celebration for your dog! Includes play zone access, complimentary doggie cupcakes, photo booths, and socializing sessions.',
    vendors: {
      decoration: { name: 'Paws & Balloons Co.', price: 1500 },
      cake: { name: 'The Barkery (Grain-Free Honey Cake)', price: 800 },
      photography: { name: 'ShutterPup Studio', price: 2000 },
      grooming: { name: 'Sparkle Pup Spa', price: 1200 },
      costumes: { name: 'Dapper Dog Outfitters', price: 600 }
    }
  },
  {
    id: 'evt-302',
    name: 'Obedience & Behavior Training Camp',
    category: 'Training Camp',
    date: '2026-06-28',
    time: '09:00 AM - 12:00 PM',
    location: 'K9 Academy, Sarjapur Road',
    fee: 1200,
    rating: 4.8,
    image: '🦮',
    description: 'Professional positive-reinforcement training session led by certified handlers. Solves leash pulling, excessive barking, and recall challenges.',
    vendors: {
      photography: { name: 'K9 Lens', price: 1500 },
      costumes: { name: 'Training Harness Fitters', price: 900 }
    }
  },
  {
    id: 'evt-303',
    name: 'Mega Adoption & Foster Meetup',
    category: 'Adoption Event',
    date: '2026-07-12',
    time: '11:00 AM - 04:00 PM',
    location: 'CARE Animal Shelter, Jayanagar',
    fee: 0,
    rating: 5.0,
    image: '❤️',
    description: 'Find your new best friend! Meet over 50+ lovable puppies and kittens looking for their forever homes. Adoption counseling and starter kits provided free.',
    vendors: {
      photography: { name: 'Rescue Photo Project', price: 500 }
    }
  },
  {
    id: 'evt-304',
    name: 'State Agility & Obstacle Competition',
    category: 'Competition',
    date: '2026-07-19',
    time: '08:00 AM - 02:00 PM',
    location: 'HAL Sports Ground, Indiranagar',
    fee: 500,
    rating: 4.7,
    image: '🏆',
    description: 'Test your pet\'s speed and skill in our annual obstacle race! Trophies, cash prizes, and sponsor goodies for top performers across weight categories.',
    vendors: {
      grooming: { name: 'Pro Groomer Prep', price: 1000 },
      photography: { name: 'ActionPup Media', price: 2500 }
    }
  },
  {
    id: 'evt-305',
    name: 'Indie Dog Social Mixer',
    category: 'Social Meetup',
    date: '2026-07-26',
    time: '05:00 PM - 07:00 PM',
    location: 'Ella\'s Pet Cafe, HSR Layout',
    fee: 150,
    rating: 4.9,
    image: '🐕',
    description: 'A special community meetup for Indie dog owners to exchange tips, play games, and let their pets socialize in a safe, leash-free environment.',
    vendors: {
      cake: { name: 'Indie Treats (Peanut Butter Cups)', price: 400 },
      decoration: { name: 'EcoPaws Bunting', price: 500 }
    }
  }
];

const initialState = {
  events: mockEvents,
  bookings: [
    {
      id: 'BKG-99231',
      event: mockEvents[0],
      date: '2026-07-05',
      timeSlot: '04:00 PM - 07:00 PM',
      addons: ['cake', 'photography'],
      subtotal: 250 + 800 + 2000,
      total: 3050,
      qrCode: 'PETVERSE_BKG_99231_QR_CODE_SUCCESS',
      status: 'Confirmed'
    }
  ]
};

const eventSlice = createSlice({
  name: 'events',
  initialState,
  reducers: {
    bookEvent: (state, action) => {
      const { eventId, timeSlot, date, selectedAddons, addonTotal } = action.payload;
      const eventObj = state.events.find(e => e.id === eventId);
      
      const subtotal = eventObj.fee + addonTotal;
      const total = subtotal;

      const newBooking = {
        id: 'BKG-' + Math.floor(10000 + Math.random() * 90000),
        event: eventObj,
        date,
        timeSlot,
        addons: selectedAddons,
        subtotal,
        total,
        qrCode: 'PETVERSE_BKG_' + Math.floor(10000 + Math.random() * 90000) + '_QR_CODE',
        status: 'Confirmed'
      };

      state.bookings.unshift(newBooking);
    },
    cancelEventBooking: (state, action) => {
      const bkgId = action.payload;
      const bkg = state.bookings.find(b => b.id === bkgId);
      if (bkg) {
        bkg.status = 'Cancelled';
      }
    }
  }
});

export const { bookEvent, cancelEventBooking } = eventSlice.actions;

export default eventSlice.reducer;
"""

with open(os.path.join(store_dir, "store.js"), "w", encoding="utf-8") as f:
    f.write(store_code)
with open(os.path.join(store_dir, "mealSlice.js"), "w", encoding="utf-8") as f:
    f.write(meal_code)
with open(os.path.join(store_dir, "shopSlice.js"), "w", encoding="utf-8") as f:
    f.write(shop_code)
with open(os.path.join(store_dir, "doctorSlice.js"), "w", encoding="utf-8") as f:
    f.write(doc_code)
with open(os.path.join(store_dir, "eventSlice.js"), "w", encoding="utf-8") as f:
    f.write(evt_code)

print("Store and slices written successfully.")
