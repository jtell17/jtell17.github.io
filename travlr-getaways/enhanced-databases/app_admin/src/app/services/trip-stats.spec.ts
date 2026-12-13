import { TestBed } from '@angular/core/testing';
import { TripStats } from './trip-stats';

describe('TripStats', () => {
  let service: TripStats;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TripStats);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
