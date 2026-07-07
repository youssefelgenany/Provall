import { Injectable, inject, signal } from '@angular/core';
import { Observable, from, map, switchMap } from 'rxjs';

import { AppRoles } from '../constants/app-roles';
import { STORAGE_KEYS } from '../config/api.config';
import { LoginRequest } from '../models/login-request.model';
import { LoginResponse } from '../models/login-response.model';
import { User } from '../models/user.model';
import { UserProfile } from '../models/user-profile.model';
import { ApiService } from './api.service';
import { StorageService } from './storage.service';

const LEGACY_TOKEN_KEY = 'provall_token';
const LEGACY_USER_KEY = 'provall_user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly api = inject(ApiService);
  private readonly storage = inject(StorageService);
  private readonly currentUserSignal = signal<User | null>(null);
  private token: string | null = null;
  private hydrationPromise: Promise<void> | null = null;

  readonly currentUser = this.currentUserSignal.asReadonly();

  hydrate(): Promise<void> {
    if (!this.hydrationPromise) {
      this.hydrationPromise = this.loadHydration();
    }

    return this.hydrationPromise;
  }

  ensureHydrated(): Promise<void> {
    return this.hydrate();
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

  fetchProfile(): Observable<UserProfile> {
    return this.api.get<UserProfile>('auth/me').pipe(
      map((response) => {
        if (!response.success || !response.data) {
          throw new Error(response.message || 'Failed to load profile.');
        }

        return response.data;
      }),
      switchMap((profile) =>
        from(this.applyProfile(profile)).pipe(map(() => profile))
      )
    );
  }

  private async loadHydration(): Promise<void> {
    let token = await this.storage.get(STORAGE_KEYS.token);
    let rawUser = await this.storage.get(STORAGE_KEYS.user);

    if (!token) {
      token = await this.readLegacyValue(LEGACY_TOKEN_KEY);
      if (token) {
        await this.storage.set(STORAGE_KEYS.token, token);
        await this.storage.remove(LEGACY_TOKEN_KEY);
      }
    }

    if (!rawUser) {
      rawUser = await this.readLegacyValue(LEGACY_USER_KEY);
      if (rawUser) {
        await this.storage.set(STORAGE_KEYS.user, rawUser);
        await this.storage.remove(LEGACY_USER_KEY);
      }
    }

    this.token = token;

    if (rawUser) {
      try {
        this.currentUserSignal.set(JSON.parse(rawUser) as User);
      } catch {
        this.currentUserSignal.set(null);
      }
    } else {
      this.currentUserSignal.set(null);
    }

    if (!this.token) {
      this.currentUserSignal.set(null);
    }
  }

  private async readLegacyValue(key: string): Promise<string | null> {
    if (typeof localStorage === 'undefined') {
      return null;
    }

    return localStorage.getItem(key);
  }

  private async applyProfile(profile: UserProfile): Promise<void> {
    const user: User = {
      userId: profile.userId,
      email: profile.email,
      role: profile.role,
      displayName: profile.displayName,
      lastLoginAt: profile.lastLoginAt ?? null
    };

    this.currentUserSignal.set(user);
    await this.storage.set(STORAGE_KEYS.user, JSON.stringify(user));
  }

  private async persistSession(data: LoginResponse): Promise<void> {
    const displayName =
      data.email?.split('@')[0] ||
      this.currentUserSignal()?.displayName ||
      'Warehouse User';

    const user: User = {
      userId: data.userId,
      email: data.email,
      role: data.role,
      displayName
    };

    this.token = data.token;
    this.currentUserSignal.set(user);

    await this.storage.set(STORAGE_KEYS.token, data.token);
    await this.storage.set(STORAGE_KEYS.user, JSON.stringify(user));
  }
}
