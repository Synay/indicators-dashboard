import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ConstituentListResponse, HistoryResponse, SummaryResponse } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class Data {

  private http = inject(HttpClient);
  private base = 'assets/json-angular';

  getConstituents(indexCode = 'IPSA') {
    return this.http.get<ConstituentListResponse>(`${this.base}/constituyentes/constituensList.json`);
  }

  getSummary(code: string) {
    return this.http.get<SummaryResponse>(`${this.base}/resumen/${code}.json`);
  }

  getHistory(code: string) {
    return this.http.get<HistoryResponse>(`${this.base}/history/history-${code}.json`);
  }

}
