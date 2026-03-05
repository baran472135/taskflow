import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-calendar-quote',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './calendar-quote.html',
  styleUrl: './calendar-quote.css',
})
export class CalendarQuote {
  now = new Date();

  quotes = [
    'Bugün küçük bir adım, yarın büyük bir fark.',
    'Disiplin, hedeflerinle arandaki köprüdür.',
    'Başlamak bitirmenin yarısıdır.',
    'İstikrar > motivasyon.',
    'Odaklan. Bitir. Tekrar et.',
  ];

  get dayName() {
    return this.now.toLocaleDateString('tr-TR', { weekday: 'long' });
  }

  get fullDate() {
    return this.now.toLocaleDateString('tr-TR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  }

  get quote() {
    const index = this.now.getDate() % this.quotes.length;
    return this.quotes[index];
  }
}