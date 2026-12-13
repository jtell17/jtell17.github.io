import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface TripStatistics {
  totalTrips: number;
  averagePrice: number;
  tripsByLength: {
    _id: string;
    count: number;
  }[];
}

@Injectable({
  providedIn: 'root'
})
export class TripStats {

  private apiUrl = 'http://localhost:3000/api/trips/statistics';

  constructor(private http: HttpClient) {}

  getStatistics(): Observable<TripStatistics> {
    return this.http.get<TripStatistics>(this.apiUrl);
  }
}
