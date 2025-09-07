import { Component, effect, signal } from '@angular/core';
import { State } from '../../services/state';
import { InstrumentItem } from '../instrument-item/instrument-item';
import { NgFor } from '@angular/common';
import { Instrument } from '../../models/models';

@Component({
  selector: 'app-instrument-list',
  imports: [NgFor, InstrumentItem],
  templateUrl: './instrument-list.html',
  styleUrl: './instrument-list.scss'
})
export class InstrumentList {
  instruments = signal<Instrument[]>([]);

  constructor(private store: State) {
    // 👇 efecto que sincroniza la lista de instrumentos
    effect(() => {
      this.instruments.set(this.store.filteredBySearch());
    });
  }

  ngOnInit(): void {} 
}
