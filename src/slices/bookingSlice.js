import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for booking a workshop
export const bookWorkshop = createAsyncThunk(
  'bookings/bookWorkshop',
  async (bookingData) => {
    // For now, simulate API call. Replace with actual API call
    const response = await new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simulate validation
        if (!bookingData.name || !bookingData.email || !bookingData.workshopId) {
          reject(new Error('Missing required fields'));
          return;
        }
        resolve({
          id: Date.now(),
          ...bookingData,
          status: 'confirmed',
          bookingDate: new Date().toISOString(),
        });
      }, 1500);
    });
    return response;
  }
);

const bookingSlice = createSlice({
  name: 'bookings',
  initialState: {
    bookings: [],
    currentBooking: null,
    loading: false,
    error: null,
    success: false,
  },
  reducers: {
    clearBookingState: (state) => {
      state.currentBooking = null;
      state.error = null;
      state.success = false;
    },
    resetBookingForm: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(bookWorkshop.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(bookWorkshop.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.currentBooking = action.payload;
        state.bookings.push(action.payload);
      })
      .addCase(bookWorkshop.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        state.success = false;
      });
  },
});

export const { clearBookingState, resetBookingForm } = bookingSlice.actions;
export default bookingSlice.reducer;