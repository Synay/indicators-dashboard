import { TestBed } from '@angular/core/testing';
import { Tab } from './tab';
import { State } from '../../services/state';

describe('Tab', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [Tab],
      providers: [{ provide: State, useValue: { indexCode: { set(){} }, loadConstituents(){} } }]
    });
  });

  it('creates and changes index', () => {
    const fix = TestBed.createComponent(Tab);
    const comp = fix.componentInstance;
    comp.select('IPSA');
    expect(comp).toBeTruthy();
  });
});