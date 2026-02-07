import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  progressByVideoId: {},
};

const videoPlayerSlice = createSlice({
  name: 'videoPlayer',
  initialState,
  reducers: {
    saveProgress: (state, action) => {
      const { videoId, position, duration } = action.payload;

      state.progressByVideoId[videoId] = {
        position,
        duration,
        updatedAt: Date.now(),
      };
    },

    clearProgress: (state, action) => {
      delete state.progressByVideoId[action.payload];
    },
  },
});

export const { saveProgress, clearProgress } = videoPlayerSlice.actions;
export default videoPlayerSlice.reducer;
