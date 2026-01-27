import { configureStore } from '@reduxjs/toolkit';
import playerReducer from './playerSlice';

const loadState = () => {
  try {
    const serializedState = localStorage.getItem('musify_state');
    if (serializedState === null) return undefined;
    return JSON.parse(serializedState);
  } catch (err) {
    return undefined;
  }
};

const saveState = (state) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem('musify_state', serializedState);
  } catch {
  }
};

const preloadedState = loadState();

export const store = configureStore({
  reducer: {
    player: playerReducer,
  },
  preloadedState
});


store.subscribe(() => {
  saveState({
    player: store.getState().player
  });
});