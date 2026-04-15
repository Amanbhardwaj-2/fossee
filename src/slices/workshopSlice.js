import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for fetching workshops
export const fetchWorkshops = createAsyncThunk(
  'workshops/fetchWorkshops',
  async () => {
    // TODO: Replace with actual API call to Django backend
    // const response = await axios.get('/api/workshops/');
    // return response.data;
    const response = await new Promise(resolve =>
      setTimeout(() => resolve([
        {
          id: 1,
          title: 'Python Basics Workshop',
          description: 'Learn the fundamentals of Python programming',
          instructor: 'Dr. John Doe',
          date: '2024-04-15',
          duration: '3 hours',
          capacity: 50,
          enrolled: 25,
          price: 0,
          category: 'Programming',
        },
        {
          id: 2,
          title: 'Data Science with Python',
          description: 'Introduction to data analysis and visualization',
          instructor: 'Prof. Jane Smith',
          date: '2024-04-20',
          duration: '4 hours',
          capacity: 40,
          enrolled: 35,
          price: 500,
          category: 'Data Science',
        },
        {
          id: 3,
          title: 'Web Development Fundamentals',
          description: 'Build modern web applications',
          instructor: 'Mr. Bob Wilson',
          date: '2024-04-25',
          duration: '5 hours',
          capacity: 30,
          enrolled: 15,
          price: 1000,
          category: 'Web Development',
        },
      ]), 1000)
    );
    return response;
  }
);

const workshopSlice = createSlice({
  name: 'workshops',
  initialState: {
    workshops: [],
    loading: false,
    error: null,
    selectedWorkshop: null,
  },
  reducers: {
    setSelectedWorkshop: (state, action) => {
      state.selectedWorkshop = action.payload;
    },
    clearSelectedWorkshop: (state) => {
      state.selectedWorkshop = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWorkshops.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWorkshops.fulfilled, (state, action) => {
        state.loading = false;
        state.workshops = action.payload;
      })
      .addCase(fetchWorkshops.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setSelectedWorkshop, clearSelectedWorkshop } = workshopSlice.actions;
export default workshopSlice.reducer;