import { Component } from '@angular/core';
import { Header } from '../header/header';
import { SearchBar } from '../search-bar/search-bar';
import { Tab } from '../tab/tab';
import { Chart } from '../chart/chart';
import { Summary } from '../summary/summary';
import { InstrumentList } from '../instrument-list/instrument-list';

@Component({
  selector: 'app-dashboard',
  imports: [Header, SearchBar, Tab, Chart, Summary, InstrumentList],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {

}
