import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { PageEvent } from '@angular/material/paginator';
import { CommonModule } from '@angular/common';
import { ApiService } from '../core/services/api.service';
import { MovieResponse } from '../core/models/movie.model';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    FormsModule
  ],
  templateUrl: './movies.component.html',
  styleUrls: ['./movies.component.scss']
})
export class MoviesComponent implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  movies: MovieResponse[] = [];
  displayedColumns: string[] = ['id', 'year', 'title', 'winner'];

  pageSize = 10;
  pageNumber = 0;
  totalElements = 0;

  filterYear: number | null = null;
  filterWinner: boolean | null = null;

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    this.fetchMovies();
  }

  fetchMovies(): void {
    this.apiService.getMovies(this.pageNumber, this.pageSize, this.filterYear, this.filterWinner)
      .subscribe(response => {
        this.movies = response.content;
        this.totalElements = response.totalElements;
      });
  }

  onPageChange(event: PageEvent): void {
    this.pageNumber = event.pageIndex;
    this.pageSize = event.pageSize;
    this.fetchMovies();
  }

  applyFilters(): void {
    this.pageNumber = 0;
    if (this.paginator) {
      this.paginator.firstPage();
    }
    this.fetchMovies();
  }

  clearFilters(): void {
    this.filterYear = null;
    this.filterWinner = null;
    this.pageNumber = 0;
    if (this.paginator) {
      this.paginator.firstPage();
    }
    this.fetchMovies();
  }
}
