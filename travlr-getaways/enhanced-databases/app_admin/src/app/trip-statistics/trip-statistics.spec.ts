import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TripStatistics } from './trip-statistics';

describe('TripStatistics', () => {
  let component: TripStatistics;
  let fixture: ComponentFixture<TripStatistics>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TripStatistics],
    }).compileComponents();

    fixture = TestBed.createComponent(TripStatistics);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
