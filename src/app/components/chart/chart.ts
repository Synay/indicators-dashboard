import { Component, computed, inject} from '@angular/core';
import { State } from '../../services/state';
import { ChartModule } from 'primeng/chart';
import { NgClass, NgIf } from '@angular/common';

@Component({
  selector: 'app-chart',
  imports: [ChartModule, NgClass],
  templateUrl: './chart.html',
  styleUrl: './chart.scss'
})
export class Chart {
  private store = inject(State);
  period = this.store.period;
  setP(p: any) { this.store.setPeriod(p); }
  private filtered = computed(() => {
    const months = { '1M': 1, '3M': 3, '6M': 6, '1A': 12 }
    [this.store.period()];
    const all = this.store.history();
    if (!all?.length) return [];
    const end = all[all.length - 1].datetimeLastPriceTs * 1000;
    const millis = months * 30 * 24 * 3600 * 1000;
    return all.filter(pt => pt.datetimeLastPriceTs * 1000 >= (end - millis));
  });
  data = computed(() => ({
    labels: this.filtered().map(p => new Date(p.datetimeLastPriceTs *
      1000).toLocaleDateString()),
    datasets: [{
      label: this.store.headerTitle(),
      data: this.filtered().map(p => p.lastPrice ?? p.closePrice),
      tension: 0.25,
      fill: true
    }]
  }));
  options: any = {
    plugins: {
      legend: { display: false },
      tooltip: { mode: 'index', intersect: false }
    },
    elements: { point: { radius: 0 } },
    scales: {
      x: { grid: { display: false } },
      y: { grid: { color: 'rgba(255,255,255,.06)' } }
    }
  };
}
