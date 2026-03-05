import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HabitItem } from '../../services/storage';

@Component({
  selector: 'app-stats',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stats.html',
  styleUrl: './stats.css'
})
export class Stats {
  @Input() habits: HabitItem[] = [];

  get total(): number {
    return this.habits.length;
  }


  get completedCount(): number {
    return this.habits.filter(h => (h as any).done).length;
  }

  get percent(): number {
    return this.total ? Math.round((this.completedCount / this.total) * 100) : 0;
  }
}