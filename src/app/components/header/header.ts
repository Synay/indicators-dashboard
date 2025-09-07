import { Component, computed, inject } from '@angular/core';
import { State } from '../../services/state';
import { DecimalPipe, NgClass } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [DecimalPipe, NgClass],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {
  private store = inject(State);
  title = this.store.headerTitle;
  price = this.store.headerPrice;
  perfAbs = this.store.headerPerfAbs;
  perfRel = this.store.headerPerfRel;

}
