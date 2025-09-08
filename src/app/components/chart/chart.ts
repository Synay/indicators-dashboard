import { Component, computed, inject} from '@angular/core';
import { State } from '../../services/state';
import { ChartModule } from 'primeng/chart';
import { NgClass, NgIf } from '@angular/common';

@Component({
  selector: 'app-chart',
  imports: [ChartModule, NgClass, NgIf],
  templateUrl: './chart.html',
  styleUrl: './chart.scss'
})
export class Chart {
 private store = inject(State);
  period = this.store.period;

  setP(p: any) {
    this.store.setPeriod(p);
  }

  pts = computed(() => this.store.pointsForCurrentPeriod());

data = computed(() => ({
  labels: this.pts().map(p => p.datetimeLastPrice.split(' ')[0]), // 👈 solo la fecha
  datasets: [
    {
      label: 'Precio',
      data: this.pts().map(p => p.lastPrice),
      borderColor: '#42A5F5',
      backgroundColor: 'rgba(66,165,245,0.3)',
      fill: true,
      tension: 0.4
    }
  ]
}));


options: any = {
  plugins: { legend: { display: false } },
  elements: { point: { radius: 0 } },
  interaction: { mode: 'index', intersect: false },
  scales: {
    x: { grid: { display: false } },
    y: { grid: { color: 'rgba(255,255,255,.06)' } }
  }
};

}
