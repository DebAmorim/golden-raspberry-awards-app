import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PageMovieResponse } from '../models/movie.model';
import {
  YearsWithMultipleWinnersResponse,
  StudiosWithWinCountResponse,
  MaxMinWinIntervalForProducersResponse,
  MovieResponse
} from '../models/dashboard.model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'https://challenge.outsera.tech/api';

  constructor(private http: HttpClient) { }

  /**
   * Busca a lista de filmes com paginação e filtros.
   * @param page O número da página (baseado em 0).
   * @param size O número de itens por página.
   * @param year O ano para filtrar (opcional).
   * @param winner O status de vencedor (true/false, opcional).
   */
  getMovies(page: number, size: number, year?: number | null, winner?: boolean | null): Observable<PageMovieResponse> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());

    if (year) {
      params = params.set('year', year.toString());
    }

if (winner != null) {
  params = params.set('winner', winner.toString());
}

    return this.http.get<PageMovieResponse>(`${this.apiUrl}/movies`, { params });
  }

  getYearsWithMultipleWinners(): Observable<YearsWithMultipleWinnersResponse> {
    return this.http.get<YearsWithMultipleWinnersResponse>(`${this.apiUrl}/movies/yearsWithMultipleWinners`);
  }

  getStudiosWithWinCount(): Observable<StudiosWithWinCountResponse> {
    return this.http.get<StudiosWithWinCountResponse>(`${this.apiUrl}/movies/studiosWithWinCount`);
  }

  getMaxMinWinIntervalForProducers(): Observable<MaxMinWinIntervalForProducersResponse> {
    return this.http.get<MaxMinWinIntervalForProducersResponse>(`${this.apiUrl}/movies/maxMinWinIntervalForProducers`);
  }

  getWinnersByYear(year: number): Observable<MovieResponse[]> {
    const params = new HttpParams().set('year', year.toString());
    return this.http.get<MovieResponse[]>(`${this.apiUrl}/movies/winnersByYear`, { params });
  }
}