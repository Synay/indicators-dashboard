import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Instrument } from '../../models/models';
import { DecimalPipe, NgClass } from '@angular/common';
import { State } from '../../services/state';

@Component({
  selector: 'app-instrument-item',
  imports: [DecimalPipe, NgClass],
  templateUrl: './instrument-item.html',
  styleUrl: './instrument-item.scss'
})
export class InstrumentItem {
  @Input() instrument!: Instrument;

  constructor(private store: State) {}

  selectInstrument() {
    this.store.selectInstrument(this.instrument);
  }

}
