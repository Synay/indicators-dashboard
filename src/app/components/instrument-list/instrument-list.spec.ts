import { TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection, signal } from '@angular/core';
import { InstrumentList } from './instrument-list';
import { State } from '../../services/state';

class FakeState {
  filteredBySearch = signal<any[]>([{ shortName: 'IPSA', name: 'IPSA' }]);
}

describe('InstrumentList', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InstrumentList],
      providers: [
        { provide: State, useClass: FakeState },
        provideZonelessChangeDetection() // 👈 igual que los otros
      ]
    }).compileComponents();
  });

  it('renders rows from state', () => {
    const fixture = TestBed.createComponent(InstrumentList);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.textContent).toContain('IPSA');
  });
});
