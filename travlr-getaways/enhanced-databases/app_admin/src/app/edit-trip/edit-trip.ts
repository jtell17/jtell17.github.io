import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Trip } from '../models/trip';
import { TripDataService } from '../services/trip-data';

@Component({
  selector: 'app-edit-trip',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './edit-trip.html',
  styleUrl: './edit-trip.css'
})
export class EditTrip implements OnInit {
  editForm!: FormGroup;
  tripCode = '';
  submitted = false;
  isSaving = false;
  errorMessage = '';

  constructor(
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private tripService: TripDataService
  ) {}

  ngOnInit(): void {
    this.editForm = this.formBuilder.group({
      _id: [''],
      code: ['', [Validators.required, Validators.pattern(/\S/)]],
      name: ['', [Validators.required, Validators.pattern(/\S/)]],
      length: ['', [Validators.required, Validators.pattern(/\S/)]],
      start: ['', Validators.required],
      resort: ['', [Validators.required, Validators.pattern(/\S/)]],
      perPerson: ['', [Validators.required, Validators.min(0.01)]],
      image: ['', [Validators.required, Validators.pattern(/\S/)]],
      description: ['', [Validators.required, Validators.pattern(/\S/)]]
    });

    this.tripCode = this.route.snapshot.paramMap.get('code') || '';

    if (this.tripCode) {
      this.tripService.getTrip(this.tripCode).subscribe({
        next: (trip: Trip) => {
          this.editForm.patchValue(trip);
        },
        error: (err) => {
          this.errorMessage = 'Unable to load trip. Please try again.';
          console.error('Unable to load trip:', err);
        }
      });
    } else {
      this.errorMessage = 'No trip code was provided.';
    }
  }

  onSubmit(): void {
    this.submitted = true;
    this.errorMessage = '';

    if (this.editForm.invalid) {
      this.editForm.markAllAsTouched();
      return;
    }

    if (this.isSaving) {
      return;
    }

    this.isSaving = true;

    this.tripService.updateTrip(
      this.tripCode,
      this.editForm.value as Trip
    ).subscribe({
      next: () => {
        this.router.navigate(['']);
      },
      error: (err) => {
        this.isSaving = false;
        this.errorMessage =
          err.error?.message ||
          'Unable to update trip. Please try again.';
        console.error('Unable to update trip:', err);
      }
    });
  }

  get f() {
    return this.editForm.controls;
  }
}
