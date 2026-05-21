export type Priority = 'high' | 'medium' | 'low';

export type Category = 'work' | 'personal' | 'shopping' | 'health' | 'other';

export type DayOfWeek = 
  | 'monday' 
  | 'tuesday' 
  | 'wednesday' 
  | 'thursday' 
  | 'friday' 
  | 'saturday' 
  | 'sunday';

export interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
  priority: Priority;
  category: Category;
  day: DayOfWeek | 'weekly';
  weekKey: string; // e.g. "2026-W21" (YYYY-Www)
}

export interface DayInfo {
  key: DayOfWeek;
  label: string;
  date: Date;
  dateString: string;
}
