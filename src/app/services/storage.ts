import { Injectable } from '@angular/core';

export type HabitItem = {
  title: string;
  done: boolean;
};

@Injectable({
  providedIn: 'root',
})
export class StorageService {
  private readonly HABITS_KEY = 'habits';

  getHabits(): HabitItem[] {
    const data = localStorage.getItem(this.HABITS_KEY);
    if (!data) return [];

    try {
      const parsed = JSON.parse(data);
      
      if (!Array.isArray(parsed)) return [];
      return parsed.map((x: any) => ({
        title: String(x?.title ?? ''),
        done: Boolean(x?.done ?? false),
      }));
    } catch {
      return [];
    }
  }

  saveHabits(habits: HabitItem[]): void {
    localStorage.setItem(this.HABITS_KEY, JSON.stringify(habits));
  }
}