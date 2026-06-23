import { configureStore } from '@reduxjs/toolkit';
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
