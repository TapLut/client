import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface GameState {
  balance: number;
  energy: number;
  maxEnergy: number;
  tapValue: number;
  telegramId: string | null;
}

const initialState: GameState = {
  balance: 0,
  energy: 1000,
  maxEnergy: 1000,
  tapValue: 1,
  telegramId: null,
};

export const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    setUserData: (state, action: PayloadAction<{ balance: number; telegramId: string }>) => {
      state.balance = action.payload.balance;
      state.telegramId = action.payload.telegramId;
    },
    incrementBalance: (state, action: PayloadAction<number>) => {
      state.balance += action.payload;
    },
    decrementEnergy: (state, action: PayloadAction<number>) => {
      state.energy = Math.max(0, state.energy - action.payload);
    },
    regenerateEnergy: (state, action: PayloadAction<number>) => {
      state.energy = Math.min(state.maxEnergy, state.energy + action.payload);
    },
  },
});

export const { setUserData, incrementBalance, decrementEnergy, regenerateEnergy } = gameSlice.actions;
export default gameSlice.reducer;
