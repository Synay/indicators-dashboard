import { TestBed } from '@angular/core/testing';
import { InstrumentItem } from './instrument-item';
import { State } from '../../services/state';

describe('InstrumentItem', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [InstrumentItem],
      providers: [{ provide: State, useValue: { selectInstrument(){} } }]
    });
  });

  it('creates', () => {
    const fix = TestBed.createComponent(InstrumentItem);
    fix.componentInstance.instrument = { codeInstrument:'X', name:'X', shortName:'X', pctDay:0, pct30D:0, pctCY:0, pct1Y:0, lastPrice:0, datetimeLastPrice:'', volumeMoney:0, accumulatedVolumeMoney:0, volumeInstrument:0, accumulatedVolumeInstrument:0, tend:'same', performanceAbsolute:0, performanceRelative:0 };
    fix.detectChanges();
    expect(fix.componentInstance).toBeTruthy();
  });
});
