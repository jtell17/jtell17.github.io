import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  public formError: string = '';
  public credentials = {
    email: '',
    password: ''
  };

  constructor(
    private auth: Auth,
    private router: Router
  ) {}

  public onLoginSubmit(): void {
    this.formError = '';

    this.auth.login(
      this.credentials.email,
      this.credentials.password
    ).subscribe({
      next: () => {
        this.auth.authStatus.set(this.auth.isLoggedIn());
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error('Login failed:', err);
        this.formError = 'Login failed. Please check your email and password.';
      }
    });
  }
}
