import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentSong: null,
  isPlaying: false,
};

export const playerSlice = createSlice({
  name: 'player',
  initialState,
  reducers: {
    playSong: (state, action) => {
      state.currentSong = action.payload;
      state.isPlaying = true;
    },
    togglePlay: (state) => {
      state.isPlaying = !state.isPlaying;
    },
    stopSong: (state) => {
      state.isPlaying = false;
      state.currentSong = null;
    }
  },
});

export const { playSong, togglePlay, stopSong } = playerSlice.actions;
export default playerSlice.reducer;