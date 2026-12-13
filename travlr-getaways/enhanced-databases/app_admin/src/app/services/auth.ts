import { Injectable, Inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { BROWSER_STORAGE } from '../storage';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  private apiBaseUrl = 'http://localhost:3000/api';
  public user: User = new User();
  public authResp: AuthResponse = new AuthResponse();
  public authStatus = signal(false);

  constructor(
    @Inject(BROWSER_STORAGE) private storage: Storage,
    private http: HttpClient
  ) {
    this.authStatus.set(this.isLoggedIn());
  }

  public getToken(): string {
    return this.storage.getItem('travlr-token') || '';
  }

  public isLoggedIn(): boolean {
    const token = this.getToken();

    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        return payload.exp > (Date.now() / 1000);
      } catch {
        return false;
      }
    }

    return false;
  }

  public getCurrentUser(): User {
    if (!this.isLoggedIn()) {
      return new User();
    }

    const token = this.getToken();
    const { email, name } = JSON.parse(atob(token.split('.')[1]));

    return { email, name } as User;
  }

  public login(email: string, password: string): Observable<AuthResponse> {
    const credentials = new URLSearchParams();
    credentials.set('email', email);
    credentials.set('password', password);

    return this.http.post<AuthResponse>(
      `${this.apiBaseUrl}/login`,
      credentials.toString(),
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        }
      }
    ).pipe(
      tap(response => {
        if (response.token) {
          this.authResp = response;
          this.saveToken(response.token);
        }

        this.user = this.getCurrentUser();
      })
    );
  }

  public register(
    name: string,
    email: string,
    password: string
  ): Observable<AuthResponse> {
    const credentials = new URLSearchParams();
    credentials.set('name', name);
    credentials.set('email', email);
    credentials.set('password', password);

    return this.http.post<AuthResponse>(
      `${this.apiBaseUrl}/register`,
      credentials.toString(),
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        }
      }
    ).pipe(
      tap(response => {
        if (response.token) {
          this.authResp = response;
          this.saveToken(response.token);
        }

        this.user = this.getCurrentUser();
      })
    );
  }

  public saveToken(token: string): void {
    this.storage.setItem('travlr-token', token);
    this.authStatus.set(this.isLoggedIn());
  }

  public logout(): void {
    this.storage.removeItem('travlr-token');
    this.user = new User();
    this.authStatus.set(false);
  }
}
