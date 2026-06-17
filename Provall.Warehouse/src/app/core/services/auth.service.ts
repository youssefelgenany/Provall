import { Injectable, inject, signal } from '@angular/core';
import { Observable, from, map, switchMap } from 'rxjs';

import { AppRoles } from '../constants/app-roles';
import { STORAGE_KEYS } from '../config/api.config';
import { LoginRequest } from '../models/login-request.model';
import { LoginResponse } from '../models/login-response.model';
import { User } from '../models/user.model';
import { ApiService } from './api.service';
import { StorageService } from './storage.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly api = inject(ApiService);
  private readonly storage = inject(StorageService);
  private readonly currentUserSignal = signal<User | null>(null);
  private token: string | null = null;
  private hydrated = false;

  readonly currentUser = this.currentUserSignal.asReadonly();

  async hydrate(): Promise<void> {
    if (this.hydrated) {
      return;
    }

    this.token = await this.storage.get(STORAGE_KEYS.token);
    const rawUser = await this.storage.get(STORAGE_KEYS.user);

    if (rawUser) {
      try {
        this.currentUserSignal.set(JSON.parse(rawUser) as User);
      } catch {
        this.currentUserSignal.set(null);
      }
    }

    this.hydrated = true;
  }

  login(request: LoginRequest): Observable<LoginResponse> {
    return this.api.post<LoginResponse>('auth/login', request).pipe(
      map((response) => {
        if (!response.success || !response.data) {
          throw new Error(response.message || 'Login failed.');
        }

        return response.data;
      }),
      switchMap((data) => from(this.persistSession(data)).pipe(map(() => data)))
    );
  }

  async logout(): Promise<void> {
    this.token = null;
    this.currentUserSignal.set(null);
    await this.storage.clear([STORAGE_KEYS.token, STORAGE_KEYS.user]);
  }

  getToken(): string | null {
    return this.token;
  }

  isAuthenticated(): boolean {
    return !!this.token;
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

  private async persistSession(data: LoginResponse): Promise<void> {
    const user: User = {
      userId: data.userId,
      email: data.email,
      role: data.role,
      displayName: data.email.split('@')[0]
    };

    this.token = data.token;
    this.currentUserSignal.set(user);

    await this.storage.set(STORAGE_KEYS.token, data.token);
    await this.storage.set(STORAGE_KEYS.user, JSON.stringify(user));
  }
}
