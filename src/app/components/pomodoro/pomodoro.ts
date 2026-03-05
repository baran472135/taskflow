import { CommonModule } from '@angular/common';
import { Component, ChangeDetectorRef, OnDestroy } from '@angular/core';

type Mode = 'focus' | 'break';

@Component({
  selector: 'app-pomodoro',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pomodoro.html',
  styleUrl: './pomodoro.css',
})
export class Pomodoro implements OnDestroy {
  mode: Mode = 'focus';

  focusMinutes = 25;
  breakMinutes = 5;

  remainingSeconds = this.focusMinutes * 60;
  totalSeconds = this.remainingSeconds;

  isRunning = false;
  private timerId: any = null;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnDestroy(): void {
    this.clearTimer();
  }

  get label(): string {
    return this.mode === 'focus' ? 'Odak' : 'Mola';
  }

  get timeText(): string {
    const m = Math.floor(this.remainingSeconds / 60);
    const s = this.remainingSeconds % 60;
    const mm = String(m).padStart(2, '0');
    const ss = String(s).padStart(2, '0');
    return `${mm}:${ss}`;
  }

  get progressPercent(): number {
    if (this.totalSeconds <= 0) return 0;
    const done = this.totalSeconds - this.remainingSeconds;
    return Math.min(100, Math.max(0, (done / this.totalSeconds) * 100));
  }

  start(): void {
    if (this.isRunning) return;
    this.isRunning = true;

    this.timerId = setInterval(() => {
      if (!this.isRunning) return;

      if (this.remainingSeconds > 0) {
        this.remainingSeconds--;
      } else {
        this.switchMode();
      }

      // 🔥 UI her saniye güncellensin diye:
      this.cdr.detectChanges();
    }, 1000);
  }

  pause(): void {
    this.isRunning = false;
    this.cdr.detectChanges();
  }

  reset(): void {
    this.pause();
    this.setByMode();
  }

  switchMode(): void {
    this.mode = this.mode === 'focus' ? 'break' : 'focus';
    this.setByMode();
  }

  setPreset(focusMin: number, breakMin: number): void {
    this.focusMinutes = focusMin;
    this.breakMinutes = breakMin;
    this.pause();
    this.setByMode();
  }

  private setByMode(): void {
    this.remainingSeconds = (this.mode === 'focus' ? this.focusMinutes : this.breakMinutes) * 60;
    this.totalSeconds = this.remainingSeconds;
    this.cdr.detectChanges();
  }

  private clearTimer(): void {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }
}