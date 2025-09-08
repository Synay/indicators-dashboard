import { Component, inject } from '@angular/core';
import { MenubarModule } from 'primeng/menubar';
import { MenuItem } from 'primeng/api';
import { State } from '../../services/state';

@Component({
  selector: 'app-tab',
  imports: [MenubarModule],
  templateUrl: './tab.html',
  styleUrl: './tab.scss'
})
export class Tab {
    private store = inject(State);
  items: MenuItem[] = [
    { label: 'IPSA', command: () => this.select('IPSA') },
    { label: 'IGPA', command: () => this.select('IGPA') },
    { label: 'NASDAQ', command: () => this.select('NASDAQ') },
    { label: 'DOW JONES', command: () => this.select('DJI') },
    { label: 'SP/BVL', command: () => this.select('SPBVL') },
  ];
  select(code: string) {
    this.store.indexCode.set(code);
    this.store.loadConstituents();
  }
}
