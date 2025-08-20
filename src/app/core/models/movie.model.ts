export interface MovieResponse {
  id: number;
  year: number;
  title: string;
  studios: string[];
  producers: string[];
  winner: boolean;
}

export interface PageMovieResponse {
  content: MovieResponse[];
  totalElements: number;
  totalPages: number;
  number: number;
}