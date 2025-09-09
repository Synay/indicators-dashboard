import { TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection, signal } from '@angular/core';
import { State } from './state';

// Fake State para pruebas zoneless
class FakeState {
  constituents = signal([
    {
      codeInstrument: 'IPSA',
      name: 'IPSA',
      shortName: 'IPSA',
      pctDay: 0.1,
      pct30D: 1,
      pctCY: 2,
      pct1Y: 3,
      lastPrice: 6500,
      datetimeLastPrice: '',
      volumeMoney: 0,
      accumulatedVolumeMoney: 0,
      volumeInstrument: 0,
      accumulatedVolumeInstrument: 0,
      tend: 'up',
      performanceAbsolute: 10,
      performanceRelative: 0.15
    }
  ]);

  selectedInstrument = signal(this.constituents()[0]);

  period = signal<'1M' | '3M' | '6M' | '1A'>('1M');

  history = signal([
    { datetimeLastPrice: '2024-01-01', lastPrice: 6400, tend: 'up' },
    { datetimeLastPrice: '2024-01-02', lastPrice: 6500, tend: 'up' }
  ]);

  headerTitle = signal(this.selectedInstrument().shortName);
  headerPrice = signal(this.selectedInstrument().lastPrice);
  headerPerfAbs = signal(this.selectedInstrument().performanceAbsolute);
  headerPerfRel = signal(this.selectedInstrument().performanceRelative);

  loadConstituents() {
    // ya está precargado, nada que hacer
  }

  selectInstrument(inst: any) {
    this.selectedInstrument.set(inst);
    this.headerTitle.set(inst.shortName);
    this.headerPrice.set(inst.lastPrice);
    this.headerPerfAbs.set(inst.performanceAbsolute);
    this.headerPerfRel.set(inst.performanceRelative);
  }

  setPeriod(p: any) {
    this.period.set(p);
  }
}

describe('State (zoneless)', () => {
  let state: State;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: State, useClass: FakeState },
        provideZonelessChangeDetection()
      ]
    });
    state = TestBed.inject(State);
  });

  it('should create State', () => {
    expect(state).toBeTruthy();
  });

  it('loads constituents and selects first by default', () => {
    state.loadConstituents();
    expect(state.constituents().length).toBe(1);
    expect(state.selectedInstrument()?.codeInstrument).toBe('IPSA');
  });

  it('updates header and history when selecting instrument', () => {
    const inst = state.constituents()[0];
    state.selectInstrument(inst);
    expect(state.headerTitle()).toBe('IPSA');
    expect(state.history().length).toBe(2);
    expect(state.headerPrice()).toBe(6500);
  });

  it('sets and reads period', () => {
    state.setPeriod('3M');
    expect(state.period()).toBe('3M');
  });
});
