import { Component, inject } from '@angular/core';
import { InputTextModule } from 'primeng/inputtext';
import { State } from '../../services/state';
import { Instrument } from '../../models/models';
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
  private store = inject(State);

  query = '';
  filtered: Instrument[] = [];
  selected: Instrument | null = null;

  complete(event: AutoCompleteCompleteEvent) {
    const q = (event.query ?? '').toLowerCase();
    const list = this.store.constituents();
    this.filtered = list.filter(i => i.shortName.toLowerCase().includes(q) || i.name.toLowerCase().includes(q));
  }

  onSelect(e: AutoCompleteSelectEvent) {
    const inst = e.value as Instrument;
    this.selected = inst;
    this.store.selectInstrument(inst);
  }
}
