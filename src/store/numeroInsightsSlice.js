import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  insights: {}
};

export const numeroInsightsSlice = createSlice({
  name: 'numeroInsights',
  initialState,
  reducers: {
    setNumeroInsights: (state, action) => {
      state.insights = action.payload;
    }
  },
});

export const { setNumeroInsights } = numeroInsightsSlice.actions;

// Selectors
export const selectNumeroInsights = (state) => state.numeroInsights.insights;

export default numeroInsightsSlice.reducer;
