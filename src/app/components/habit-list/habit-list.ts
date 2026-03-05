import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StorageService, HabitItem } from '../../services/storage';

@Component({
  selector: 'app-habit-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './habit-list.html',
  styleUrl: './habit-list.css',
})
export class HabitList implements OnInit {
  @Output() habitsChange = new EventEmitter<HabitItem[]>();

  habits: HabitItem[] = [];
  newHabit = '';

  constructor(private storage: StorageService) {}

  ngOnInit(): void {
    this.habits = this.storage.getHabits();
    this.habitsChange.emit(this.habits);
  }

  addHabit(): void {
    const title = this.newHabit.trim();
    if (!title) return;

    this.habits.unshift({ title, done: false });
    this.newHabit = '';
    this.update();
  }

  toggleDone(habit: HabitItem): void {
    habit.done = !habit.done;
    this.update();
  }

  deleteHabit(habit: HabitItem): void {
    this.habits = this.habits.filter((h) => h !== habit);
    this.update();
  }

  clearCompleted(): void {
    this.habits = this.habits.filter((h) => !h.done);
    this.update();
  }

  private update(): void {
    this.storage.saveHabits(this.habits);
    this.habitsChange.emit(this.habits);
  }
}