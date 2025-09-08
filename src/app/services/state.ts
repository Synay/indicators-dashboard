import { Injectable, computed, effect, signal } from '@angular/core';
import { Data } from './data';
import { Instrument, Period, SummaryResponse, HistoryPoint } from '../models/models';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class State {
  readonly indexCode = signal<string>('IPSA');
  readonly period = signal<Period>('1M');
  readonly constituents = signal<Instrument[]>([]);
  readonly selectedInstrument = signal<Instrument | null>(null);

  readonly summary = signal<SummaryResponse['data'] | null>(null);
  readonly history = signal<HistoryPoint[]>([]);

  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  // derived
  readonly filteredBySearch = signal<Instrument[]>([]);
  readonly headerTitle = computed(() => this.summary()?.info.shortName ?? this.indexCode());
  readonly headerPrice = computed(() => this.summary()?.price.lastPrice ?? this.selectedInstrument()?.lastPrice ?? 0);
  readonly headerPerfAbs = computed(() => this.summary()?.price.performanceAbsolute ?? this.selectedInstrument()?.performanceAbsolute ?? 0);
  readonly headerPerfRel = computed(() => this.summary()?.price.performanceRelative ?? this.selectedInstrument()?.performanceRelative ?? 0);

  constructor(private api: Data) {
    this.loadConstituents();

    // when index or selection changes -> refresh summary & history
    effect(() => {
      const selected = this.selectedInstrument();
      const code = selected?.codeInstrument ?? this.indexCode();
      this.loadSummary(code);
      this.loadHistory(code);
    });
  }

  // actions
  loadConstituents() {
    this.loading.set(true);
    this.api.getConstituents(this.indexCode())
      .pipe(tap(() => this.error.set(null)))
      .subscribe({
        next: (res) => {
          const list = res.data.constituents;
          this.constituents.set(list);
          this.filteredBySearch.set(list);
          if (!this.selectedInstrument() && list.length) {
            this.selectedInstrument.set(list[0]);
          }
          this.loading.set(false);
        },
        error: (e) => {
          this.error.set('Error cargando constituyentes');
          this.loading.set(false);
        }
      });
  }

  setSearch(term: string) {
    const t = term.toLowerCase();
    this.filteredBySearch.set(this.constituents().filter(i =>
      i.shortName.toLowerCase().includes(t) ||
      i.name.toLowerCase().includes(t)
    ));
  }

  selectInstrument(inst: Instrument) {
    this.selectedInstrument.set(inst);
  }

  setPeriod(p: Period) {
    this.period.set(p);
  }

  // data loading helpers
  private loadSummary(code: string) {
    this.api.getSummary(code).subscribe({
      next: (res) => this.summary.set(res.data),
      error: () => this.summary.set(null)
    });
  }

  private loadHistory(code: string) {
  this.api.getHistory(code).subscribe({
    next: (res) => {
      //console.log('History response:', res.data.chart);
      this.history.set(res.data.chart);
    },
    error: () => this.history.set([])
  });
}

  // view helpers
  pointsForCurrentPeriod() {
    const daysByPeriod: Record<Period, number> = { '1M': 22, '3M': 66, '6M': 132, '1A': 264 };
    const take = daysByPeriod[this.period()];
    const hist = this.history();
    if (hist.length <= take) return hist;
    return hist.slice(hist.length - take);
  }
}
