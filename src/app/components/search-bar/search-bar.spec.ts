import { TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { SearchBar } from './search-bar';
import { State } from '../../services/state';
import { Instrument } from '../../models/models';

class FakeState {
  constituents() {
    return [{ shortName: 'IPSA', name: 'IPSA' } as Instrument];
  }
  selectInstrument(inst: Instrument) {}
}

describe('SearchBar', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchBar],
      providers: [
        { provide: State, useClass: FakeState },
        provideZonelessChangeDetection() // 👈 igual que en los demás specs
      ]
    }).compileComponents();
  });

  it('filters suggestions', () => {
    const fixture = TestBed.createComponent(SearchBar);
    const comp = fixture.componentInstance;
    comp.complete({ query: 'ip' } as any);
    expect(comp.filtered.length).toBe(1);
  });
});
