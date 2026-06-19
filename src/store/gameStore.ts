import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type ViewState = 'sanctuary' | 'actionLog' | 'marketplace' | 'globalNetwork' | 'impactSummary' | 'profile';

export type EnvironmentHealth = 'Critical Smog' | 'Neutral' | 'Crystal Clear';

export type AuthState = 'unauthenticated' | 'onboarding' | 'authenticated';

export interface Quest {
  id: string;
  title: string;
  completed: boolean;
  xpReward: number;
}

interface GameState {
  // Auth & Profile
  authState: AuthState;
  username: string;
  avatar: string;
  lastActiveDate: string;

  // Game Stats
  level: number;
  xp: number;
  xpToNextLevel: number;
  ecoCoins: number;
  streak: number;
  streakMultiplier: number;
  currentView: ViewState;
  environmentHealth: EnvironmentHealth;
  quests: Quest[];
  islandItems: string[]; // Items bought from market

  // Actions
  login: (username: string) => void;
  logout: () => void;
  completeOnboarding: (startingLevel: number, avatar: string) => void;
  addXp: (amount: number) => void;
  addEcoCoins: (amount: number) => void;
  setCurrentView: (view: ViewState) => void;
  breakStreak: () => void;
  completeQuest: (id: string) => void;
  purchaseItem: (itemId: string, cost: number) => boolean;
  checkDailyReset: () => void;
  devShiftTimeBack: () => void;
  devResetToLevel1: () => void;
  logAction: (actionType: 'commute' | 'diet' | 'home' | 'waste' | 'water' | 'digital') => void;
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      // Initial Auth State
      authState: 'unauthenticated',
      username: '',
      avatar: 'EcoUser',
      lastActiveDate: new Date().toDateString(),

      // Initialize mock user at Level 1 (Barren State) with 0 XP and a broken streak
      level: 1,
      xp: 0,
      xpToNextLevel: 100,
      ecoCoins: 0,
      streak: 0,
      streakMultiplier: 1.0,
      currentView: 'sanctuary',
      environmentHealth: 'Critical Smog',
      islandItems: [],
      quests: [
        { id: 'quest1', title: 'Meatless Monday', completed: false, xpReward: 150 },
        { id: 'quest2', title: 'Bike to Work', completed: false, xpReward: 200 },
        { id: 'quest3', title: 'Unplug Devices', completed: false, xpReward: 50 },
      ],

      checkDailyReset: () => set((state) => {
        const today = new Date().toDateString();
        if (state.lastActiveDate !== today) {
          // Reset daily quests, keep level and XP
          return {
            quests: state.quests.map(q => ({ ...q, completed: false }))
          };
        }
        return state;
      }),

      devShiftTimeBack: () => set((state) => {
        const lastDate = new Date(state.lastActiveDate);
        lastDate.setDate(lastDate.getDate() - 1);
        return { lastActiveDate: lastDate.toDateString() };
      }),

      devResetToLevel1: () => set({
        level: 1,
        xp: 0,
        xpToNextLevel: 100,
        environmentHealth: 'Critical Smog',
        streak: 0,
        streakMultiplier: 1.0,
        islandItems: []
      }),

      purchaseItem: (itemId, cost) => {
        const state = get();
        // Allow multiple island upgrades, but keep unique check for real rewards if needed
        const isIslandItem = itemId === 'wind_turbine' || itemId === 'solar_panel';
        
        if (state.ecoCoins >= cost && (isIslandItem || !state.islandItems.includes(itemId))) {
          set({ 
            ecoCoins: state.ecoCoins - cost,
            islandItems: [...state.islandItems, itemId]
          });
          return true;
        }
        return false;
      },

      login: (username) => set({ 
        username, 
        authState: 'onboarding' 
      }),

      logout: () => set({ 
        authState: 'unauthenticated', 
        username: '', 
        level: 1, 
        xp: 0, 
        ecoCoins: 0, 
        streak: 0, 
        streakMultiplier: 1.0,
        environmentHealth: 'Critical Smog',
        currentView: 'sanctuary',
        islandItems: [],
        quests: [
          { id: 'quest1', title: 'Meatless Monday', completed: false, xpReward: 150 },
          { id: 'quest2', title: 'Bike to Work', completed: false, xpReward: 200 },
          { id: 'quest3', title: 'Unplug Devices', completed: false, xpReward: 50 },
        ]
      }),

      completeOnboarding: (startingLevel, avatar) => set((state) => {
        let newHealth: EnvironmentHealth = 'Critical Smog';
        if (startingLevel >= 3 && startingLevel < 5) newHealth = 'Neutral';
        if (startingLevel >= 5) newHealth = 'Crystal Clear';

        return {
          authState: 'authenticated',
          level: startingLevel,
          avatar,
          environmentHealth: newHealth,
          xpToNextLevel: 100,
          lastActiveDate: new Date().toDateString()
        };
      }),

      addXp: (amount) => set((state) => {
        let finalXp = state.xp + amount;
        let newLevel = state.level;
        let newHealth = state.environmentHealth;

        while (finalXp >= 100) {
          newLevel += 1;
          finalXp -= 100;
          if (newLevel >= 3 && newLevel < 5) newHealth = 'Neutral';
          if (newLevel >= 5) newHealth = 'Crystal Clear';
        }
          
        return { 
          xp: finalXp, 
          level: newLevel, 
          xpToNextLevel: 100,
          environmentHealth: newHealth
        };
      }),

      logAction: (actionType) => set((state) => {
        let addedXp = 0;
        let addedCoins = 0;
        switch (actionType) {
          case 'commute': addedXp = 50; addedCoins = 20; break;
          case 'diet': addedXp = 30; addedCoins = 15; break;
          case 'home': addedXp = 20; addedCoins = 10; break;
          case 'waste': addedXp = 25; addedCoins = 10; break;
          case 'water': addedXp = 20; addedCoins = 8; break;
          case 'digital': addedXp = 15; addedCoins = 5; break;
        }

        // --- STREAK LOGIC ---
        const todayStr = new Date().toDateString();
        let newStreak = state.streak;
        let newMultiplier = state.streakMultiplier || 1.0;
        let newLastActiveDate = state.lastActiveDate;

        if (state.lastActiveDate !== todayStr) {
           const todayDate = new Date(todayStr);
           const lastDate = new Date(state.lastActiveDate);
           const diffTime = Math.abs(todayDate.getTime() - lastDate.getTime());
           const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
           
           if (diffDays === 1) {
             newStreak += 1;
             newMultiplier = Math.min(2.0, newMultiplier + 0.1);
           } else {
             newStreak = 1;
             newMultiplier = 1.0;
           }
           newLastActiveDate = todayStr;
        } else if (newStreak === 0) {
           newStreak = 1;
           newMultiplier = 1.0;
           newLastActiveDate = todayStr;
        }

        // Apply Streak Multiplier
        addedXp = Math.round(addedXp * newMultiplier);

        const newXp = state.xp + addedXp;
        let newLevel = state.level;
        let finalXp = newXp;
        let newHealth = state.environmentHealth;

        while (finalXp >= 100) {
          newLevel += 1;
          finalXp -= 100;
          if (newLevel >= 3 && newLevel < 5) newHealth = 'Neutral';
          if (newLevel >= 5) newHealth = 'Crystal Clear';
        }

        return {
          xp: finalXp,
          level: newLevel,
          ecoCoins: state.ecoCoins + addedCoins,
          environmentHealth: newHealth,
          streak: newStreak,
          streakMultiplier: newMultiplier,
          lastActiveDate: newLastActiveDate
        };
      }),

      addEcoCoins: (amount) => set((state) => ({ ecoCoins: state.ecoCoins + amount })),
      
      setCurrentView: (view) => set({ currentView: view }),
      
      breakStreak: () => set({ streak: 0 }),

      completeQuest: (id) => set((state) => {
        const quest = state.quests.find((q) => q.id === id);
        if (!quest || quest.completed) return state; // already completed

        const newQuests = state.quests.map((q) => 
          q.id === id ? { ...q, completed: true } : q
        );
        
        const newXp = state.xp + quest.xpReward;
        
        let newLevel = state.level;
        let newXpToNextLevel = state.xpToNextLevel;
        let newHealth = state.environmentHealth;
        let finalXp = newXp;

        while (finalXp >= newXpToNextLevel) {
          newLevel += 1;
          finalXp -= newXpToNextLevel;
          newXpToNextLevel = 100;
          if (newLevel >= 3 && newLevel < 5) newHealth = 'Neutral';
          if (newLevel >= 5) newHealth = 'Crystal Clear';
        }

        return {
          quests: newQuests,
          xp: finalXp,
          level: newLevel,
          xpToNextLevel: newXpToNextLevel,
          environmentHealth: newHealth,
          ecoCoins: state.ecoCoins + (quest.xpReward / 2) // some coins for quest completion
        };
      })
    }),
    {
      name: 'ecosanctuary-storage',
    }
  )
);
