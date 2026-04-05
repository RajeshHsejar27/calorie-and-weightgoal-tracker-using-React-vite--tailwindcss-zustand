export interface FoodEntry {
  id: string;
  dayLogId: string;
  name: string;
  quantity: number;
  unit: 'g' | 'ml' | 'pieces';
  caloriesPerUnit: number;
  totalCalories: number;
}

export interface DayLog {
  id: string;
  title: string;
  date: string;
  totalCalories: number;
}

export interface WeightEntry {
  id: string;
  date: string;
  weight: number;
}

export interface AppState {
  dayLogs: DayLog[];
  foodEntries: FoodEntry[];
  weightEntries: WeightEntry[];
  targetWeight: number | null;
  currentPage: 'home' | 'progress' | 'settings';
  selectedDayLogId: string | null;
}
