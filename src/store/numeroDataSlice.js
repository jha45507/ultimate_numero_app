import { createSlice } from '@reduxjs/toolkit';
import { sampleNumeroData } from '../utils/sampleNumeroData';

const initialState = sampleNumeroData;

export const numeroDataSlice = createSlice({
  name: 'numeroData',
  initialState,
  reducers: {
    setNumeroData: (state, action) => {
      return action.payload;
    }
  },
});

export const { setNumeroData } = numeroDataSlice.actions;

// Selectors
export const selectNumeroData = (state) => state.numeroData;

export default numeroDataSlice.reducer;
