import { TestBed } from '@angular/core/testing';
import { InstrumentList } from './instrument-list';
import { State } from '../../services/state';
import { signal } from '@angular/core';
import { InstrumentItem } from '../instrument-item/instrument-item';

class FakeState {
  filteredBySearch = signal<any[]>([{shortName:'IPSA', name:'IPSA'}]);
}

describe('InstrumentList', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [InstrumentList],
      providers: [{ provide: State, useClass: FakeState }]
    });
  });

  it('renders rows from state', () => {
    const fixture = TestBed.createComponent(InstrumentList);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.textContent).toContain('IPSA');
  });
});