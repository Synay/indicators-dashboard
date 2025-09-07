import { Component, inject } from '@angular/core';
import { InputTextModule } from 'primeng/inputtext';
import { State } from '../../services/state';
import { Instrument } from '../../models/models';
import { Data } from '../../services/data';
import { AutoCompleteCompleteEvent,  AutoCompleteModule, AutoCompleteSelectEvent  } from 'primeng/autocomplete';
import { FormsModule } from '@angular/forms';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-search-bar',
  imports: [InputTextModule, AutoCompleteModule, FormsModule, DecimalPipe],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.scss'
})
export class SearchBar {
  instruments: Instrument[] = [];
  filtered: Instrument[] = [];
  selected: Instrument | null = null;

  constructor(
    private instrumentService: Data,
    private store: State
  ) {}

  ngOnInit() {
    this.instrumentService.getConstituents('IPSA').subscribe(res => {
      this.instruments = res.data.constituents;
    });
  }

  filter(event: AutoCompleteCompleteEvent) {
    const query = event.query.toLowerCase();
    this.filtered = this.instruments.filter(instr =>
      instr.shortName.toLowerCase().includes(query) ||
      instr.name.toLowerCase().includes(query)
    );
  }

  onSelect(event: AutoCompleteSelectEvent) {
    const instrument = event.value as Instrument;
    console.log('Instrumento seleccionado:', instrument);
    this.selected = instrument;

    // 🔹 Notificar al store global
    this.store.selectInstrument(instrument);
  }
}
