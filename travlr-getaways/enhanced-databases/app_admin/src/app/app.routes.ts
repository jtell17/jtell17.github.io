import { Routes } from '@angular/router';
import { TripListing } from './trip-listing/trip-listing';
import { AddTrip } from './add-trip/add-trip';
import { EditTrip } from './edit-trip/edit-trip';
import { Login } from './login/login';
import { TripStatistics } from './trip-statistics/trip-statistics';
import { authGuard } from './auth.guard';

export const routes: Routes = [
  { path: '', component: TripListing, canActivate: [authGuard] },
  { path: 'add-trip', component: AddTrip, canActivate: [authGuard] },
  { path: 'edit-trip/:code', component: EditTrip, canActivate: [authGuard] },
  { path: 'statistics', component: TripStatistics, canActivate: [authGuard] },
  { path: 'login', component: Login }
];
