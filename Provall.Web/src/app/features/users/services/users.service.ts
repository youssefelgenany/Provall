import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

import { ApiService } from '../../../core/services/api.service';
import {
  AppUser,
  CreateUserPayload,
  ResetUserPasswordPayload,
  UpdateUserPayload,
  UserSummary
} from '../models/users.models';
import { normalizeUser } from '../utils/users-api.util';

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  private readonly api = inject(ApiService);

  getUsers(): Observable<AppUser[]> {
    return this.api.get<unknown[]>('users').pipe(
      map((response) => {
        const rows = this.unwrap(response);
        return Array.isArray(rows) ? rows.map(normalizeUser) : [];
      })
    );
  }

  getSummary(): Observable<UserSummary> {
    return this.api.get<unknown>('users/summary').pipe(map((response) => this.unwrap(response) as UserSummary));
  }

  getUser(userId: number): Observable<AppUser> {
    return this.api.get<unknown>(`users/${userId}`).pipe(map((response) => normalizeUser(this.unwrap(response))));
  }

  createUser(payload: CreateUserPayload): Observable<AppUser> {
    return this.api.post<unknown>('users', payload).pipe(map((response) => normalizeUser(this.unwrap(response))));
  }

  updateUser(userId: number, payload: UpdateUserPayload): Observable<AppUser> {
    return this.api.put<unknown>(`users/${userId}`, payload).pipe(map((response) => normalizeUser(this.unwrap(response))));
  }

  disableUser(userId: number): Observable<AppUser> {
    return this.api.post<unknown>(`users/${userId}/disable`, {}).pipe(
      map((response) => normalizeUser(this.unwrap(response)))
    );
  }

  enableUser(userId: number): Observable<AppUser> {
    return this.api.post<unknown>(`users/${userId}/enable`, {}).pipe(
      map((response) => normalizeUser(this.unwrap(response)))
    );
  }

  resetPassword(userId: number, payload: ResetUserPasswordPayload): Observable<void> {
    return this.api.post<unknown>(`users/${userId}/reset-password`, payload).pipe(map(() => undefined));
  }

  private unwrap<T>(response: {
    success?: boolean;
    Success?: boolean;
    message?: string;
    Message?: string;
    data?: T | null;
    Data?: T | null;
  }): T {
    const success = response.success ?? response.Success;
    const data = response.data ?? response.Data ?? null;
    const message = response.message ?? response.Message;

    if (!success || data === null || data === undefined) {
      throw new Error(message?.trim() || 'Request failed.');
    }

    return data;
  }
}
