import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ApiService } from './api.service';
import { MovieResponse, PageMovieResponse } from '../models/movie.model';

describe('ApiService', () => {
  let service: ApiService;
  let httpTestingController: HttpTestingController;
  const apiUrl = 'https://challenge.outsera.tech/api';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ApiService]
    });
    service = TestBed.inject(ApiService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {

    httpTestingController.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should call getMovies with correct params', () => {

    const mockResponse: PageMovieResponse = { content: [], totalElements: 0, totalPages: 0, number: 0 };
    service.getMovies(0, 10, 2020, true).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpTestingController.expectOne(req => req.url === `${apiUrl}/movies`);
    expect(req.request.method).toBe('GET');
    expect(req.request.params.get('page')).toBe('0');
    expect(req.request.params.get('size')).toBe('10');
    expect(req.request.params.get('year')).toBe('2020');
    expect(req.request.params.get('winner')).toBe('true');

    req.flush(mockResponse);
  });

  it('should call getYearsWithMultipleWinners', () => {
    const mockResponse = { years: [] };
    service.getYearsWithMultipleWinners().subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpTestingController.expectOne(`${apiUrl}/movies/yearsWithMultipleWinners`);
    expect(req.request.method).toBe('GET');

    req.flush(mockResponse);
  });

  it('should call getStudiosWithWinCount', () => {
    const mockResponse = { studios: [] };
    service.getStudiosWithWinCount().subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpTestingController.expectOne(`${apiUrl}/movies/studiosWithWinCount`);
    expect(req.request.method).toBe('GET');

    req.flush(mockResponse);
  });

  it('should call getMaxMinWinIntervalForProducers', () => {
    const mockResponse = { min: [], max: [] };
    service.getMaxMinWinIntervalForProducers().subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpTestingController.expectOne(`${apiUrl}/movies/maxMinWinIntervalForProducers`);
    expect(req.request.method).toBe('GET');

    req.flush(mockResponse);
  });

  it('should call getWinnersByYear with correct year', () => {

    const mockResponse: MovieResponse[] = [{
      id: 1,
      title: 'Movie 1',
      year: 2020,
      studios: ['Studio A'],
      producers: ['Producer B'],
      winner: true
    }];
    const year = 2020;
    service.getWinnersByYear(year).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpTestingController.expectOne(req => req.url === `${apiUrl}/movies/winnersByYear`);
    expect(req.request.method).toBe('GET');
    expect(req.request.params.get('year')).toBe(year.toString());

    req.flush(mockResponse);
  });
});