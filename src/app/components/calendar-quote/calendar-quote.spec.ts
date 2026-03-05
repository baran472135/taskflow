import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CalendarQuote } from './calendar-quote';

describe('CalendarQuote', () => {
  let component: CalendarQuote;
  let fixture: ComponentFixture<CalendarQuote>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalendarQuote]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CalendarQuote);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
