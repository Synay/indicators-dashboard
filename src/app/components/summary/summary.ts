import { Component, inject } from '@angular/core';
import { DecimalPipe, NgClass, NgIf } from '@angular/common';
import { State } from '../../services/state';

@Component({
  selector: 'app-summary',
  imports: [DecimalPipe, NgIf, NgClass],
  templateUrl: './summary.html',
  styleUrl: './summary.scss'
})
export class Summary {
  store = inject(State);

}
