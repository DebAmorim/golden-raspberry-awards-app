import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { MoviesComponent } from './movies.component';
import { ApiService } from '../core/services/api.service';
import { PageEvent } from '@angular/material/paginator';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MovieResponse, PageMovieResponse } from '../core/models/movie.model';

describe('MoviesComponent', () => {
  let component: MoviesComponent;
  let fixture: ComponentFixture<MoviesComponent>;
  let apiServiceMock: any;

  const mockMovies: MovieResponse[] = [
    { id: 1, year: 2020, title: 'Movie 1', studios: ['Studio A'], producers: ['Producer B'], winner: true },
    { id: 2, year: 2021, title: 'Movie 2', studios: ['Studio C'], producers: ['Producer D'], winner: false },
  ];

  const mockPageResponse: PageMovieResponse = {
    content: mockMovies,
    totalElements: 2,
    totalPages: 1,
    number: 0,
  };

  beforeEach(async () => {
    apiServiceMock = {
      getMovies: jasmine.createSpy('getMovies').and.returnValue(of(mockPageResponse))
    };

    await TestBed.configureTestingModule({
      imports: [
        MoviesComponent,
        BrowserAnimationsModule,
        FormsModule,
        MatPaginatorModule,
        MatTableModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule
      ],
      providers: [{ provide: ApiService, useValue: apiServiceMock }]
    }).compileComponents();

    fixture = TestBed.createComponent(MoviesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call fetchMovies on ngOnInit', () => {
    expect(apiServiceMock.getMovies).toHaveBeenCalledWith(0, 10, null, null);
    expect(component.movies).toEqual(mockMovies);
    expect(component.totalElements).toEqual(mockPageResponse.totalElements);
  });

  it('should update pagination onPageChange and fetch movies', () => {
    const pageEvent: PageEvent = {
      pageIndex: 1,
      pageSize: 20,
      length: mockPageResponse.totalElements
    };
    component.onPageChange(pageEvent);

    expect(component.pageNumber).toEqual(1);
    expect(component.pageSize).toEqual(20);
    expect(apiServiceMock.getMovies).toHaveBeenCalledWith(1, 20, null, null);
  });

  it('should apply filters and reset paginator', () => {
    component.filterYear = 2020;
    component.filterWinner = true;

    spyOn(component.paginator, 'firstPage');

    component.applyFilters();

    expect(component.pageNumber).toEqual(0);
    expect(component.paginator.firstPage).toHaveBeenCalled();
    expect(apiServiceMock.getMovies).toHaveBeenCalledWith(0, 10, 2020, true);
  });

  it('should clear filters and reset paginator', () => {
    component.filterYear = 2020;
    component.filterWinner = true;

    spyOn(component.paginator, 'firstPage');

    component.clearFilters();

    expect(component.filterYear).toBeNull();
    expect(component.filterWinner).toBeNull();
    expect(component.pageNumber).toEqual(0);
    expect(component.paginator.firstPage).toHaveBeenCalled();
    expect(apiServiceMock.getMovies).toHaveBeenCalledWith(0, 10, null, null);
  });

  it('should filter movies by year only', () => {
    component.filterYear = 2020;
    component.filterWinner = null;

    component.fetchMovies();

    expect(apiServiceMock.getMovies).toHaveBeenCalledWith(0, 10, 2020, null);
  });

  it('should filter movies by winner only', () => {
    component.filterYear = null;
    component.filterWinner = true;

    component.fetchMovies();

    expect(apiServiceMock.getMovies).toHaveBeenCalledWith(0, 10, null, true);
  });
});
