import { create } from 'zustand';
import { AppState, DayLog, FoodEntry, WeightEntry } from '../types';

const STORAGE_KEY = 'caltrack-data';

const loadFromStorage = (): Partial<AppState> => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Failed to load from storage:', error);
  }
  return {};
};

const saveToStorage = (state: AppState) => {
  try {
    const { currentPage, selectedDayLogId, ...persistedState } = state;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(persistedState));
  } catch (error) {
    console.error('Failed to save to storage:', error);
  }
};

interface StoreActions {
  setCurrentPage: (page: AppState['currentPage']) => void;
  setSelectedDayLog: (id: string | null) => void;

  addDayLog: (title: string, date: string) => void;
  deleteDayLog: (id: string) => void;

  addFoodEntry: (entry: Omit<FoodEntry, 'id' | 'totalCalories'>) => void;
  updateFoodEntry: (id: string, updates: Partial<FoodEntry>) => void;
  deleteFoodEntry: (id: string) => void;

  addWeightEntry: (date: string, weight: number) => void;
  deleteWeightEntry: (id: string) => void;
  setTargetWeight: (weight: number | null) => void;

  clearAllData: () => void;
  importData: (data: Partial<AppState>) => void;
  exportData: () => AppState;
}

type Store = AppState & StoreActions;

const initialState: AppState = {
  dayLogs: [],
  foodEntries: [],
  weightEntries: [],
  targetWeight: null,
  currentPage: 'home',
  selectedDayLogId: null,
};

export const useStore = create<Store>((set, get) => {
  const stored = loadFromStorage();
  const mergedState = { ...initialState, ...stored };

  return {
    ...mergedState,

    setCurrentPage: (page) => set({ currentPage: page }),

    setSelectedDayLog: (id) => set({ selectedDayLogId: id }),

    addDayLog: (title, date) => {
      const newLog: DayLog = {
        id: crypto.randomUUID(),
        title,
        date,
        totalCalories: 0,
      };
      set((state) => {
        const newState = { ...state, dayLogs: [...state.dayLogs, newLog] };
        saveToStorage(newState);
        return newState;
      });
    },

    deleteDayLog: (id) => {
      set((state) => {
        const newState = {
          ...state,
          dayLogs: state.dayLogs.filter((log) => log.id !== id),
          foodEntries: state.foodEntries.filter((entry) => entry.dayLogId !== id),
        };
        saveToStorage(newState);
        return newState;
      });
    },

    addFoodEntry: (entry) => {
      const totalCalories = entry.quantity * entry.caloriesPerUnit;
      const newEntry: FoodEntry = {
        ...entry,
        id: crypto.randomUUID(),
        totalCalories,
      };

      set((state) => {
        const foodEntries = [...state.foodEntries, newEntry];
        const dayLogs = state.dayLogs.map((log) =>
          log.id === entry.dayLogId
            ? {
                ...log,
                totalCalories: foodEntries
                  .filter((e) => e.dayLogId === log.id)
                  .reduce((sum, e) => sum + e.totalCalories, 0),
              }
            : log
        );
        const newState = { ...state, foodEntries, dayLogs };
        saveToStorage(newState);
        return newState;
      });
    },

    updateFoodEntry: (id, updates) => {
      set((state) => {
        const foodEntries = state.foodEntries.map((entry) => {
          if (entry.id === id) {
            const updated = { ...entry, ...updates };
            updated.totalCalories = updated.quantity * updated.caloriesPerUnit;
            return updated;
          }
          return entry;
        });

        const dayLogs = state.dayLogs.map((log) => ({
          ...log,
          totalCalories: foodEntries
            .filter((e) => e.dayLogId === log.id)
            .reduce((sum, e) => sum + e.totalCalories, 0),
        }));

        const newState = { ...state, foodEntries, dayLogs };
        saveToStorage(newState);
        return newState;
      });
    },

    deleteFoodEntry: (id) => {
      set((state) => {
        const entry = state.foodEntries.find((e) => e.id === id);
        const foodEntries = state.foodEntries.filter((e) => e.id !== id);

        const dayLogs = state.dayLogs.map((log) =>
          log.id === entry?.dayLogId
            ? {
                ...log,
                totalCalories: foodEntries
                  .filter((e) => e.dayLogId === log.id)
                  .reduce((sum, e) => sum + e.totalCalories, 0),
              }
            : log
        );

        const newState = { ...state, foodEntries, dayLogs };
        saveToStorage(newState);
        return newState;
      });
    },

    addWeightEntry: (date, weight) => {
      const newEntry: WeightEntry = {
        id: crypto.randomUUID(),
        date,
        weight,
      };
      set((state) => {
        const newState = {
          ...state,
          weightEntries: [...state.weightEntries, newEntry].sort(
            (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
          ),
        };
        saveToStorage(newState);
        return newState;
      });
    },

    deleteWeightEntry: (id) => {
      set((state) => {
        const newState = {
          ...state,
          weightEntries: state.weightEntries.filter((entry) => entry.id !== id),
        };
        saveToStorage(newState);
        return newState;
      });
    },

    setTargetWeight: (weight) => {
      set((state) => {
        const newState = { ...state, targetWeight: weight };
        saveToStorage(newState);
        return newState;
      });
    },

    clearAllData: () => {
      set((state) => {
        const newState = { ...initialState, currentPage: state.currentPage };
        localStorage.removeItem(STORAGE_KEY);
        return newState;
      });
    },

    importData: (data) => {
      set((state) => {
        const newState = {
          ...state,
          dayLogs: data.dayLogs || state.dayLogs,
          foodEntries: data.foodEntries || state.foodEntries,
          weightEntries: data.weightEntries || state.weightEntries,
          targetWeight: data.targetWeight ?? state.targetWeight,
        };
        saveToStorage(newState);
        return newState;
      });
    },

    exportData: () => {
      const state = get();
      return {
        dayLogs: state.dayLogs,
        foodEntries: state.foodEntries,
        weightEntries: state.weightEntries,
        targetWeight: state.targetWeight,
        currentPage: state.currentPage,
        selectedDayLogId: state.selectedDayLogId,
      };
    },
  };
});
