import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TripDataService } from '../services/trip-data';

@Component({
  selector: 'app-add-trip',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-trip.html',
  styleUrl: './add-trip.css'
})
export class AddTrip implements OnInit {
  public addForm!: FormGroup;
  submitted = false;
  isSaving = false;
  errorMessage = '';

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private tripService: TripDataService
  ) {}

  ngOnInit(): void {
    this.addForm = this.formBuilder.group({
      _id: [],
      code: ['', [Validators.required, Validators.pattern(/\S/)]],
      name: ['', [Validators.required, Validators.pattern(/\S/)]],
      length: ['', [Validators.required, Validators.pattern(/\S/)]],
      start: ['', Validators.required],
      resort: ['', [Validators.required, Validators.pattern(/\S/)]],
      perPerson: ['', [Validators.required, Validators.min(0.01)]],
      image: ['', [Validators.required, Validators.pattern(/\S/)]],
      description: ['', [Validators.required, Validators.pattern(/\S/)]]
    });
  }

  public onSubmit(): void {
    this.submitted = true;
    this.errorMessage = '';

    if (this.addForm.invalid) {
      this.addForm.markAllAsTouched();
      return;
    }

    if (this.isSaving) {
      return;
    }

    this.isSaving = true;

    this.tripService.addTrip(this.addForm.value).subscribe({
      next: () => {
        this.router.navigate(['']);
      },
      error: (error: any) => {
        this.isSaving = false;
        this.errorMessage =
          error.error?.message ||
          'Unable to save the trip. Please try again.';
      }
    });
  }

  get f() {
    return this.addForm.controls;
  }
}
