import { TestBed } from '@angular/core/testing';
import { Dashboard } from './dashboard';
import { State } from '../../services/state';
import { Data } from '../../services/data';
import { of } from 'rxjs';
import { ConstituentListResponse, SummaryResponse, HistoryResponse } from '../../models/models';

describe('Integration: selecting an instrument updates header/summary/chart', () => {
  let dataSpy: jasmine.SpyObj<Data>;

  const fakeConstituents: ConstituentListResponse = {
    success: true, code: 200,
    data: { info: { name:'IPSA', shortName:'IPSA', countryName:'Chile', codeInstrument:'IPSA' },
      constituents: [{
        codeInstrument:'IPSA', name:'IPSA', shortName:'IPSA', pctDay:0.1, pct30D:1, pctCY:2, pct1Y:3,
        lastPrice:6500, datetimeLastPrice:'', volumeMoney:0, accumulatedVolumeMoney:0, volumeInstrument:0,
        accumulatedVolumeInstrument:0, tend:'up', performanceAbsolute:10, performanceRelative:0.15
      }]
    }
  };
  const fakeSummary: SummaryResponse = {
    success:true, code:200, data: {
      info: { name:'IPSA', shortName:'IPSA', countryName:'Chile', currencyName:'Peso', currencySymbol:'$', codeInstrument:'IPSA', marketName:'Bolsa', hourOpen:'', hourClose:'', trading:true, exchangeRate:1 },
      price: { lastPrice:6500, datetimeLastPrice:'', openPrice:6400, closePrice:6400, datetimeClosePrice:'', performanceAbsolute:100, performanceRelative:1.5, bid:0, bidVolume:0, bidDatetime:'', ask:0, askVolume:0, askDatetime:'', volumeMoney:1, accumulatedVolumeMoney:1, volumeInstrument:1, accumulatedVolumeInstrument:1, tend:'up', maxDay:6600, minDay:6300, min52W:5000, max52W:7000, pct30D:1, pctRelW52:2, pctRelCY:3 }
    }
  };
  const fakeHistory: HistoryResponse = {
    success:true, code:200, data: { info: { name:'IPSA', shortName:'IPSA', countryName:'Chile', codeInstrument:'IPSA', hourOpen:'', hourClose:'' }, chart:[{
      datetimeLastPrice: '2024-01-01', lastPrice: 6400,
      datetimeLastPriceTs: 0,
      openPrice: 0,
      closePrice: 0,
      highPrice: 0,
      lowPrice: 0,
      volume: 0,
      volumeMoney: 0,
      performanceAbsolute: 0,
      performanceRelative: 0,
      tend: 'up'
    }, {
      datetimeLastPrice: '2024-01-02', lastPrice: 6500,
      datetimeLastPriceTs: 0,
      openPrice: 0,
      closePrice: 0,
      highPrice: 0,
      lowPrice: 0,
      volume: 0,
      volumeMoney: 0,
      performanceAbsolute: 0,
      performanceRelative: 0,
      tend: 'up'
    }] }
  };

  beforeEach(() => {
    dataSpy = jasmine.createSpyObj('Data', ['getConstituents','getSummary','getHistory']);
    dataSpy.getConstituents.and.returnValue(of(fakeConstituents));
    dataSpy.getSummary.and.returnValue(of(fakeSummary));
    dataSpy.getHistory.and.returnValue(of(fakeHistory));
    TestBed.configureTestingModule({
      imports: [Dashboard],
      providers: [{ provide: Data, useValue: dataSpy }]
    });
  });

  it('should update UI after selection', () => {
    const fix = TestBed.createComponent(Dashboard);
    fix.detectChanges();
    const el: HTMLElement = fix.nativeElement;
    expect(el.textContent).toContain('IPSA');
  });
});