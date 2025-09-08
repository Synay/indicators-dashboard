export type Period = '1M' | '3M' | '6M' | '1A';

export interface Instrument {
  codeInstrument: string;
  name: string;
  shortName: string;
  pctDay: number;
  pct30D: number;
  pctCY: number;
  pct1Y: number;
  lastPrice: number;
  datetimeLastPrice: string;
  volumeMoney: number;
  accumulatedVolumeMoney: number;
  volumeInstrument: number;
  accumulatedVolumeInstrument: number;
  tend: 'up'|'down'|'same';
  performanceAbsolute: number;
  performanceRelative: number;
}

export interface ConstituentListResponse {
  success: boolean;
  code: number;
  data: {
    info: {
      name: string;
      shortName: string;
      countryName: string;
      codeInstrument: string;
    };
    constituents: Instrument[];
  };
}

export interface SummaryResponse {
  success: boolean;
  code: number;
  data: {
    info: {
      name: string;
      shortName: string;
      countryName: string;
      currencyName: string;
      currencySymbol: string;
      codeInstrument: string;
      marketName: string;
      hourOpen: string;
      hourClose: string;
      trading: boolean;
      exchangeRate: number;
    };
    price: {
      lastPrice: number;
      datetimeLastPrice: string;
      openPrice: number;
      closePrice: number;
      datetimeClosePrice: string;
      performanceAbsolute: number;
      performanceRelative: number;
      bid: number;
      bidVolume: number;
      bidDatetime: string;
      ask: number;
      askVolume: number;
      askDatetime: string;
      volumeMoney: number;
      accumulatedVolumeMoney: number;
      volumeInstrument: number;
      accumulatedVolumeInstrument: number;
      tend: 'up'|'down'|'same';
      maxDay: number;
      minDay: number;
      min52W: number;
      max52W: number;
      pct30D: number;
      pctRelW52: number;
      pctRelCY: number;
    };
  };
}

export interface HistoryPoint {
  datetimeLastPrice: string;     // "06-11-2023 09:00:00"
  datetimeLastPriceTs: number;   // 1699272000 (timestamp)
  lastPrice: number;             // 267.94
  openPrice: number;
  closePrice: number;
  highPrice: number;
  lowPrice: number;
  volume: number;
  volumeMoney: number;
  performanceAbsolute: number;
  performanceRelative: number;
  tend: 'up'|'down'|'same';
}

export interface HistoryResponse {
  success: boolean;
  code: number;
  data: {
    info: {
      name: string;
      shortName: string;
      countryName: string;
      currencyName?: string;
      currencySymbol?: string;
      codeInstrument: string;
      hourOpen: string;
      hourClose: string;
    };
    chart: HistoryPoint[];
  };
}