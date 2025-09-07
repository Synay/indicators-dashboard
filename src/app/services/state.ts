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


  // Derivados
  readonly filteredBySearch = signal<Instrument[]>([]);

  readonly headerTitle = computed(() => {
    const s = this.summary();
    return s ? s.info.shortName : this.indexCode();
  });
  readonly headerPrice = computed(() => this.summary()?.price.lastPrice ?? this.selectedInstrument()?.lastPrice ?? 0);
  readonly headerPerfAbs = computed(() => this.summary()?.price.performanceAbsolute ?? this.selectedInstrument()?.performanceAbsolute ?? 0);
  readonly headerPerfRel = computed(() => this.summary()?.price.performanceRelative ?? this.selectedInstrument()?.performanceRelative ?? 0);


  constructor(private api: Data) {
    // cargar constituyentes al inicio
    this.loadConstituents();


    // cuando cambia el instrumento seleccionado, cargamos resumen + historia
    effect(() => {
      const inst = this.selectedInstrument();
      const code = inst?.codeInstrument ?? this.indexCode();
      this.loadSummary(code);
      this.loadHistory(code);
    });
  }


  loadConstituents() {
    this.loading.set(true);
    this.api.getConstituents(this.indexCode())
      .pipe(tap(() => this.error.set(null)))
      .subscribe({
        next: (res) => {
          this.constituents.set(res.data.constituents);
          this.filteredBySearch.set(res.data.constituents);
          console.log((this.filteredBySearch))
          // seleccionar el primero por defecto
          if (!this.selectedInstrument()) {
            this.selectedInstrument.set(res.data.constituents[0] ?? null);
          }
          this.loading.set(false);
        },
        error: (e) => { this.error.set('Error cargando constituyentes'); this.loading.set(false); }
      });
  }


  setSearch(term: string) {
    const list = this.constituents();
    const t = term.toLowerCase();
    this.filteredBySearch.set(
      !t ? list : list.filter(i => (i.name + i.shortName + i.codeInstrument).toLowerCase().includes(t))
    );
  }


  setPeriod(p: Period) { this.period.set(p); }


  selectInstrument(i: Instrument) { this.selectedInstrument.set(i); }


  private loadSummary(code: string) {
    this.api.getSummary(code).subscribe({
      next: (res) => { this.summary.set(res.data); },
      error: () => { this.summary.set(null); }
    });
  }


  private loadHistory(code: string) {
    this.api.getHistory(code).subscribe({
      next: (res) => { this.history.set(res.data.chart); },
      error: () => { this.history.set([]); }
    });
  }
}
