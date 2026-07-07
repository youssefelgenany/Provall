import { Injectable, computed, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { AdminNotification } from '../models/admin-notification.model';
import { ApiService } from './api.service';
import { AuthService } from './auth.service';

function normalizeNotification(raw: Record<string, unknown>): AdminNotification {
  return {
    notificationId: Number(raw['notificationId']),
    recipientUserId: Number(raw['recipientUserId']),
    actorUserId: Number(raw['actorUserId']),
    actorName: String(raw['actorName'] ?? ''),
    actorRole: String(raw['actorRole'] ?? ''),
    notificationType: raw['notificationType'] as AdminNotification['notificationType'],
    title: String(raw['title'] ?? ''),
    message: String(raw['message'] ?? ''),
    isRead: Boolean(raw['isRead']),
    createdAt: String(raw['createdAt'] ?? '')
  };
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private readonly api = inject(ApiService);
  private readonly auth = inject(AuthService);

  private readonly notificationsSignal = signal<AdminNotification[]>([]);
  private readonly unreadCountSignal = signal(0);
  private readonly loadingSignal = signal(false);

  readonly notifications = this.notificationsSignal.asReadonly();
  readonly unreadCount = this.unreadCountSignal.asReadonly();
  readonly loading = this.loadingSignal.asReadonly();
  readonly hasNotifications = computed(() => this.notifications().length > 0);

  async refresh(): Promise<void> {
    if (!this.auth.isAdmin() || !this.auth.isAuthenticated()) {
      this.notificationsSignal.set([]);
      this.unreadCountSignal.set(0);
      return;
    }

    this.loadingSignal.set(true);

    try {
      const [listResponse, countResponse] = await Promise.all([
        firstValueFrom(this.api.get<unknown[]>('notifications')),
        firstValueFrom(this.api.get<number>('notifications/unread-count'))
      ]);

      const rows = listResponse.success && Array.isArray(listResponse.data)
        ? listResponse.data.map((row) => normalizeNotification(row as Record<string, unknown>))
        : [];

      this.notificationsSignal.set(rows);
      this.unreadCountSignal.set(
        countResponse.success && typeof countResponse.data === 'number' ? countResponse.data : 0
      );
    } catch {
      // Keep existing notification state when refresh fails.
    } finally {
      this.loadingSignal.set(false);
    }
  }

  async markAsRead(notificationId: number): Promise<void> {
    const response = await firstValueFrom(
      this.api.put<boolean>(`notifications/${notificationId}/read`, {})
    );

    if (!response.success) {
      return;
    }

    const wasUnread = this.notificationsSignal().some(
      (item) => item.notificationId === notificationId && !item.isRead
    );

    this.notificationsSignal.update((items) =>
      items.map((item) =>
        item.notificationId === notificationId ? { ...item, isRead: true } : item
      )
    );

    if (wasUnread) {
      this.unreadCountSignal.update((count) => Math.max(0, count - 1));
    }
  }

  async markAllAsRead(): Promise<void> {
    const response = await firstValueFrom(this.api.put<boolean>('notifications/mark-all-read', {}));

    if (!response.success) {
      return;
    }

    this.notificationsSignal.update((items) => items.map((item) => ({ ...item, isRead: true })));
    this.unreadCountSignal.set(0);
  }
}
