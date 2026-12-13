import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Auth } from '../services/auth';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
  constructor(private auth: Auth) {}

  public isLoggedIn(): boolean {
    return this.auth.isLoggedIn();
  }

  public onLogout(): void {
    this.auth.logout();
  }
}
