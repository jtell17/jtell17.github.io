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
  public authStatus;

  constructor(private auth: Auth) {
    this.authStatus = this.auth.authStatus;
  }

  public onLogout(): void {
    this.auth.logout();
  }
}
