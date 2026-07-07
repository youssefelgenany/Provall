import { Injectable, inject, signal } from '@angular/core';
import { Observable, map, tap } from 'rxjs';

import { AppRoles } from '../constants/app-roles';
import { LoginRequest } from '../models/login-request.model';
import { LoginResponse } from '../models/login-response.model';
import { User } from '../models/user.model';
import { ApiService } from './api.service';

const TOKEN_KEY = 'provall_token';
const USER_KEY = 'provall_user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly api = inject(ApiService);
  private readonly currentUserSignal = signal<User | null>(this.readStoredUser());

  readonly currentUser = this.currentUserSignal.asReadonly();

  login(request: LoginRequest): Observable<LoginResponse> {
    return this.api.post<LoginResponse>('auth/login', request).pipe(
      map((response) => {
        if (!response.success || !response.data) {
          throw new Error(response.message || 'Login failed.');
        }

        return response.data;
      }),
      tap((data) => this.storeSession(data))
    );
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this.currentUserSignal.set(null);
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  isAdmin(): boolean {
    return this.currentUserSignal()?.role === AppRoles.Admin;
  }

  isWarehouseManager(): boolean {
    return this.currentUserSignal()?.role === AppRoles.WarehouseManager;
  }

  getCurrentUser(): User | null {
    return this.currentUserSignal();
  }

  ensureSession(): void {
    const token = this.getToken();
    const user = this.getCurrentUser();

    if (!token) {
      if (user) {
        localStorage.removeItem(USER_KEY);
        this.currentUserSignal.set(null);
      }
      return;
    }

    if (!user) {
      const restored = this.readStoredUser();
      if (restored) {
        this.currentUserSignal.set(restored);
      }
    }
  }

  private storeSession(data: LoginResponse): void {
    const user: User = {
      userId: data.userId,
      email: data.email,
      role: data.role
    };

    localStorage.setItem(TOKEN_KEY, data.token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    this.currentUserSignal.set(user);
  }

  private readStoredUser(): User | null {
    const raw = localStorage.getItem(USER_KEY);

    if (!raw) {
      return null;
    }

    try {
      return JSON.parse(raw) as User;
    } catch {
      return null;
    }
  }
}
