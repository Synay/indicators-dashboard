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
  store = inject(State);
  items: MenuItem[] = [
    { label: 'IPSA', command: () => this.onChange('IPSA') },
    { label: 'IGPA', command: () => this.onChange('IGPA') },
    { label: 'NASDAQ', command: () => this.onChange('NASDAQ') },
    { label: 'DOW JONES', command: () => this.onChange('DJI') },
    { label: 'SP/BVL', command: () => this.onChange('SPBVL') },
  ];
  onChange(code: string) {
    this.store.indexCode.set(code);
    this.store.loadConstituents();
  }
}
