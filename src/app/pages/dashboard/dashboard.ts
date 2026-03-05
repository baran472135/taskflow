import { Component } from '@angular/core';
import { HabitList } from '../../components/habit-list/habit-list';
import { Pomodoro } from '../../components/pomodoro/pomodoro';
import { Stats } from '../../components/stats/stats';
import { StorageService, HabitItem } from '../../services/storage';
import { CalendarQuote } from '../../components/calendar-quote/calendar-quote';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [HabitList, Pomodoro, Stats, CalendarQuote],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent {

  habits: HabitItem[] = [];

  constructor(private storage: StorageService) {
    this.habits = this.storage.getHabits();
  }

  onHabitsChange(updated: HabitItem[]) {
    this.habits = updated;
    this.storage.saveHabits(this.habits);
  }

}