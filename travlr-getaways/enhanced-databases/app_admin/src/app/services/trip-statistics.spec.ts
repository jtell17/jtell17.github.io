import { TestBed } from '@angular/core/testing';
import { TripStatistics } from './trip-statistics';

describe('TripStatistics', () => {
  let service: TripStatistics;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TripStatistics);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
