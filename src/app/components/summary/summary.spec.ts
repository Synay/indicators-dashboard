import { TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection, signal } from '@angular/core';
import { Summary } from './summary';
import { State } from '../../services/state';

class FakeState {
  summary = signal<any>({
    info: { marketName: 'Bolsa' },
    price: {
      maxDay: 1,
      minDay: 1,
      max52W: 1,
      min52W: 1,
      volumeMoney: 1
    }
  });
}

describe('Summary', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Summary],
      providers: [
        { provide: State, useClass: FakeState },
        provideZonelessChangeDetection() // 👈 igual que en los otros
      ]
    }).compileComponents();
  });

  it('renders summary', () => {
    const fixture = TestBed.createComponent(Summary);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.textContent).toContain('Bolsa');
  });
});
