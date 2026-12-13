import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Auth } from '../services/auth';

@Component({
  selector: 'app-trip-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trip-card.html',
  styleUrl: './trip-card.css'
})
export class TripCard {
  @Input() trip: any = {};

  constructor(
    private router: Router,
    private auth: Auth
  ) {}

  public isLoggedIn(): boolean {
    return this.auth.isLoggedIn();
  }

  editTrip(): void {
    this.router.navigate(['/edit-trip', this.trip.code]);
  }
}
