import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { EditTrip } from './edit-trip';
import { Trip } from '../models/trip';
import { TripDataService } from '../services/trip-data';

describe('EditTrip', () => {
  let component: EditTrip;
  let fixture: ComponentFixture<EditTrip>;
  let tripService: any;
  let router: any;

  const mockTrip = {
    _id: '123',
    code: 'G01',
    name: 'Gale Reef',
    length: '7 Days',
    start: '2027-05-15',
    resort: 'Emerald Bay',
    perPerson: '850',
    image: 'reef1.jpg',
    description: 'A tropical island getaway.'
  };

  beforeEach(async () => {
    tripService = {
      getTrip: vi.fn().mockReturnValue(of(mockTrip as Trip)),
      updateTrip: vi.fn().mockReturnValue(of(mockTrip as Trip))
    };

    router = {
      navigate: vi.fn()
    };

    await TestBed.configureTestingModule({
      imports: [EditTrip],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: () => 'G01'
              }
            }
          }
        },
        {
          provide: Router,
          useValue: router
        },
        {
          provide: TripDataService,
          useValue: tripService
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(EditTrip);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load the existing trip information', () => {
    expect(component.editForm.value.name).toBe('Gale Reef');
    expect(component.editForm.value.code).toBe('G01');
    expect(tripService.getTrip).toHaveBeenCalledWith('G01');
  });

  it('should reject an empty form', () => {
    component.editForm.reset();

    component.onSubmit();

    expect(component.submitted).toBe(true);
    expect(component.editForm.invalid).toBe(true);
    expect(tripService.updateTrip).not.toHaveBeenCalled();
  });

  it('should reject fields containing only spaces', () => {
    component.editForm.patchValue({
      name: '   '
    });

    component.onSubmit();

    expect(component.editForm.controls['name'].invalid).toBe(true);
    expect(tripService.updateTrip).not.toHaveBeenCalled();
  });

  it('should reject a price of zero', () => {
    component.editForm.patchValue({
      perPerson: 0
    });

    component.onSubmit();

    expect(component.editForm.controls['perPerson'].invalid).toBe(true);
    expect(tripService.updateTrip).not.toHaveBeenCalled();
  });

  it('should update a trip when the form is valid', () => {
    component.onSubmit();

    expect(tripService.updateTrip).toHaveBeenCalled();
    expect(router.navigate).toHaveBeenCalledWith(['']);
  });

  it('should display an error when updating a trip fails', () => {
    tripService.updateTrip.mockReturnValue(
      throwError(() => new Error('Update failed'))
    );

    component.onSubmit();

    expect(component.errorMessage).toBe(
      'Unable to update trip. Please try again.'
    );
    expect(component.isSaving).toBe(false);
  });
});
