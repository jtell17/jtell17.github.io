import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TripStats, TripStatistics as StatisticsData } from '../services/trip-stats';

@Component({
  selector: 'app-trip-statistics',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trip-statistics.html',
  styleUrl: './trip-statistics.css'
})
export class TripStatistics implements OnInit {

  statistics: StatisticsData | null = null;
  errorMessage = '';
  isLoading = true;

  constructor(
    private tripStats: TripStats,
    private changeDetector: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.tripStats.getStatistics().subscribe({
      next: (data) => {
        console.log('Statistics received:', data);
        this.statistics = data;
        this.isLoading = false;
        this.changeDetector.markForCheck();
      },
      error: (error) => {
        console.error('Statistics error:', error);
        this.errorMessage = 'Unable to load trip statistics.';
        this.isLoading = false;
        this.changeDetector.markForCheck();
      }
    });
  }
}
