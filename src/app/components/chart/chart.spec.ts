import { TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection, signal } from '@angular/core';
import { Chart } from './chart';
import { State } from '../../services/state';

// Fake State para pruebas
class FakeState {
  period = signal<'1M' | '3M' | '6M' | '1A'>('1M');

  setPeriod(p: any) {
    this.period.set(p);
  }

  pointsForCurrentPeriod() {
    return [
      { datetimeLastPrice: '2024-01-01 12:00:00', lastPrice: 1 },
      { datetimeLastPrice: '2024-01-02 12:00:00', lastPrice: 2 },
    ];
  }
}

describe('ChartComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Chart], // standalone component
      providers: [
        { provide: State, useClass: FakeState },
        provideZonelessChangeDetection() // igual que en App
      ],
    }).compileComponents();
  });

  it('creates and responds to period change', () => {
    const fixture = TestBed.createComponent(Chart);
    const comp = fixture.componentInstance;
    fixture.detectChanges();

    // estado inicial
    expect(comp.period()).toBe('1M');

    // cambiar el periodo
    comp.setP('3M');
    fixture.detectChanges();

    expect(comp.period()).toBe('3M');

    // verificar datos computados
    expect(comp.pts().length).toBe(2);
    expect(comp.data().labels).toEqual(['2024-01-01', '2024-01-02']);
    expect(comp.data().datasets[0].data).toEqual([1, 2]);
  });
});
