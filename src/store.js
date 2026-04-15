import { configureStore } from '@reduxjs/toolkit';
import workshopReducer from './slices/workshopSlice';
import bookingReducer from './slices/bookingSlice';

export default configureStore({
  reducer: {
    workshops: workshopReducer,
    bookings: bookingReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
});