import { create } from 'zustand';

export type ViewState = 'sanctuary' | 'actionLog' | 'marketplace' | 'globalNetwork';

export type EnvironmentHealth = 'Critical Smog' | 'Neutral' | 'Crystal Clear';

interface GameState {
  level: number;
  xp: number;
  xpToNextLevel: number;
  ecoCoins: number;
  streak: number;
  currentView: ViewState;
  environmentHealth: EnvironmentHealth;
  // Actions
  addXp: (amount: number) => void;
  addEcoCoins: (amount: number) => void;
  setCurrentView: (view: ViewState) => void;
  breakStreak: () => void;
}

export const useGameStore = create<GameState>((set) => ({
  // Initialize mock user at Level 1 (Barren State) with 0 XP and a broken streak
  level: 1,
  xp: 0,
  xpToNextLevel: 1000,
  ecoCoins: 0,
  streak: 0,
  currentView: 'sanctuary',
  environmentHealth: 'Critical Smog',

  addXp: (amount) => set((state) => {
    const newXp = state.xp + amount;
    if (newXp >= state.xpToNextLevel) {
      // Simple level up logic
      const nextLevel = state.level + 1;
      let newHealth: EnvironmentHealth = state.environmentHealth;
      if (nextLevel >= 4 && nextLevel < 8) newHealth = 'Neutral';
      if (nextLevel >= 8) newHealth = 'Crystal Clear';
      
      return { 
        xp: newXp - state.xpToNextLevel, 
        level: nextLevel, 
        xpToNextLevel: Math.floor(state.xpToNextLevel * 1.5),
        environmentHealth: newHealth
      };
    }
    return { xp: newXp };
  }),

  addEcoCoins: (amount) => set((state) => ({ ecoCoins: state.ecoCoins + amount })),
  
  setCurrentView: (view) => set({ currentView: view }),
  
  breakStreak: () => set({ streak: 0 })
}));
