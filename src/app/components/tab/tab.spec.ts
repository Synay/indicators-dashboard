import { TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { Tab } from './tab';
import { State } from '../../services/state';

describe('Tab', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Tab],
      providers: [
        {
          provide: State,
          useValue: {
            indexCode: { set() {} },
            loadConstituents() {}
          }
        },
        provideZonelessChangeDetection() // 👈 igual que en los demás specs
      ]
    }).compileComponents();
  });

  it('creates and changes index', () => {
    const fix = TestBed.createComponent(Tab);
    const comp = fix.componentInstance;
    comp.select('IPSA');
    expect(comp).toBeTruthy();
  });
});
