import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../core/services/api.service';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import {
  YearsWithMultipleWinnersResponse,
  StudiosWithWinCountResponse,
  MaxMinWinIntervalForProducersResponse,
  MovieResponse
} from '../core/models/dashboard.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    FormsModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  yearsWithMultipleWinners: YearsWithMultipleWinnersResponse['years'] = [];
  top3StudiosWithWinners: StudiosWithWinCountResponse['studios'] = [];
  producersWithMinInterval: MaxMinWinIntervalForProducersResponse['min'] = [];
  producersWithMaxInterval: MaxMinWinIntervalForProducersResponse['max'] = [];
  winnersByYear: MovieResponse[] = [];

  yearSearch: number | null = null;
  displayedColumnsYears: string[] = ['year', 'winnerCount'];
  displayedColumnsStudios: string[] = ['name', 'winCount'];
  displayedColumnsProducers: string[] = ['producer', 'interval', 'previousWin', 'followingWin'];
  displayedColumnsWinners: string[] = ['id', 'year', 'title'];

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    this.loadYearsWithMultipleWinners();
    this.loadTop3Studios();
    this.loadProducersIntervals();
  }

  loadYearsWithMultipleWinners(): void {
    this.apiService.getYearsWithMultipleWinners().subscribe(data => {
      this.yearsWithMultipleWinners = data.years;
    });
  }

  loadTop3Studios(): void {
    this.apiService.getStudiosWithWinCount().subscribe(data => {
      this.top3StudiosWithWinners = data.studios.sort((a, b) => b.winCount - a.winCount).slice(0, 3);
    });
  }

  loadProducersIntervals(): void {
    this.apiService.getMaxMinWinIntervalForProducers().subscribe(data => {
      this.producersWithMinInterval = data.min;
      this.producersWithMaxInterval = data.max;
    });
  }

  searchWinnersByYear(): void {
    if (this.yearSearch) {
      this.apiService.getWinnersByYear(this.yearSearch).subscribe(data => {
        this.winnersByYear = data;
      });
    }
  }
}