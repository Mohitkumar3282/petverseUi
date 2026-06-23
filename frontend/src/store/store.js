import { configureStore } from '@reduxjs/toolkit';
import mealsReducer from '../../Users/Mealsubs/store/mealSlice';

const store = configureStore({
  reducer: {
    meals: mealsReducer,
  },
});

export default store;
