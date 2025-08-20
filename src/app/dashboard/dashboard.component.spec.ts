import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { DashboardComponent } from './dashboard.component';
import { ApiService } from '../core/services/api.service';
import { MatTableModule } from '@angular/material/table';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MovieResponse } from '../core/models/movie.model'; // É uma boa prática importar a interface

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;
  let apiServiceMock: any;

  const mockYearsWithMultipleWinners = { years: [{ year: 2020, winnerCount: 2 }] };
  const mockStudiosWithWinCount = { studios: [{ name: 'Studio A', winCount: 5 }, { name: 'Studio B', winCount: 4 }] };
  const mockProducersIntervals = { min: [{ producer: 'P1', interval: 1, previousWin: 2010, followingWin: 2011 }], max: [] };
  const mockWinnersByYear: MovieResponse[] = [{ id: 1, year: 2020, title: 'Movie 1', winner: true, studios: ['Studio A'], producers: ['Produtor B'] }];

  beforeEach(async () => {

    apiServiceMock = {
      getYearsWithMultipleWinners: jasmine.createSpy('getYearsWithMultipleWinners').and.returnValue(of(mockYearsWithMultipleWinners)),
      getStudiosWithWinCount: jasmine.createSpy('getStudiosWithWinCount').and.returnValue(of(mockStudiosWithWinCount)),
      getMaxMinWinIntervalForProducers: jasmine.createSpy('getMaxMinWinIntervalForProducers').and.returnValue(of(mockProducersIntervals)),
      getWinnersByYear: jasmine.createSpy('getWinnersByYear').and.returnValue(of(mockWinnersByYear))
    };

    await TestBed.configureTestingModule({
      imports: [
        DashboardComponent,
        MatTableModule,
        FormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatIconModule,
        BrowserAnimationsModule
      ],
      providers: [
        { provide: ApiService, useValue: apiServiceMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load years with multiple winners on init', () => {
    expect(apiServiceMock.getYearsWithMultipleWinners).toHaveBeenCalled();
    expect(component.yearsWithMultipleWinners).toEqual(mockYearsWithMultipleWinners.years);
  });

  it('should load top 3 studios on init', () => {
    expect(apiServiceMock.getStudiosWithWinCount).toHaveBeenCalled();
    expect(component.top3StudiosWithWinners).toEqual([{ name: 'Studio A', winCount: 5 }, { name: 'Studio B', winCount: 4 }]);
  });

  it('should load producers intervals on init', () => {
    expect(apiServiceMock.getMaxMinWinIntervalForProducers).toHaveBeenCalled();
    expect(component.producersWithMinInterval).toEqual(mockProducersIntervals.min);
    expect(component.producersWithMaxInterval).toEqual(mockProducersIntervals.max);
  });

  it('should call searchWinnersByYear on button click', () => {
    component.yearSearch = 2020;
    const searchButton = fixture.nativeElement.querySelector('button');
    searchButton.click();
    fixture.detectChanges();

    expect(apiServiceMock.getWinnersByYear).toHaveBeenCalledWith(2020);
    expect(component.winnersByYear).toEqual(mockWinnersByYear);
  });
});