import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SidebarComponent } from './sidebar.component';
import { RouterTestingModule } from '@angular/router/testing';

describe('SidebarComponent', () => {
  let component: SidebarComponent;
  let fixture: ComponentFixture<SidebarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        SidebarComponent,
        RouterTestingModule
      ]
    }).compileComponents();
    
    fixture = TestBed.createComponent(SidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render dashboard and movies links', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    const dashboardLink = compiled.querySelector('a[routerLink="/dashboard"]');
    const moviesLink = compiled.querySelector('a[routerLink="/movies"]');

    expect(dashboardLink).toBeTruthy();
    expect(dashboardLink?.textContent).toContain('Dashboard');

    expect(moviesLink).toBeTruthy();
    expect(moviesLink?.textContent).toContain('List');
  });
});
