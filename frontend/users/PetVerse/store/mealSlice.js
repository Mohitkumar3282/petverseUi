import { createSlice } from '@reduxjs/toolkit';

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
