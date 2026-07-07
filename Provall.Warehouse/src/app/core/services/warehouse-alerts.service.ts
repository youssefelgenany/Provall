import { Injectable, computed, inject, signal } from '@angular/core';
import { forkJoin } from 'rxjs';
import { finalize } from 'rxjs/operators';

import { STORAGE_KEYS } from '../config/api.config';
import { WarehouseNotification } from '../models/warehouse-notification.model';
import {
  evaluateNewNotifications,
  sortNotificationsNewestFirst
} from '../utils/warehouse-notification.util';
import {
  InventoryService
} from '../../features/inventory/services/inventory-data.service';
import { StorageService } from './storage.service';

@Injectable({ providedIn: 'root' })
export class WarehouseAlertsService {
  private readonly inventoryService = inject(InventoryService);
  private readonly storage = inject(StorageService);

  private readonly notificationsSignal = signal<WarehouseNotification[]>([]);
  private readonly loadingSignal = signal(false);
  private hydratePromise: Promise<void> | null = null;

  readonly notifications = computed(() => sortNotificationsNewestFirst(this.notificationsSignal()));
  readonly unreadCount = computed(
    () => this.notificationsSignal().filter((notification) => !notification.read).length
  );
  readonly loading = this.loadingSignal.asReadonly();
  readonly hasNotifications = computed(() => this.notificationsSignal().length > 0);

  /** @deprecated Use unreadCount for badge display */
  readonly totalCount = this.unreadCount;

  async hydrate(): Promise<void> {
    if (this.hydratePromise) {
      return this.hydratePromise;
    }

    this.hydratePromise = this.loadFromStorage();
    return this.hydratePromise;
  }

  refresh(): void {
    void this.hydrate().then(() => this.fetchAndEvaluate());
  }

  markAllAsRead(): void {
    const updated = this.notificationsSignal().map((notification) => ({
      ...notification,
      read: true
    }));

    this.notificationsSignal.set(updated);
    void this.persist();
  }

  markAsRead(id: string): void {
    const updated = this.notificationsSignal().map((notification) =>
      notification.id === id ? { ...notification, read: true } : notification
    );

    this.notificationsSignal.set(updated);
    void this.persist();
  }

  private fetchAndEvaluate(): void {
    this.loadingSignal.set(true);

    forkJoin({
      products: this.inventoryService.getProducts(),
      batches: this.inventoryService.getBatches()
    })
      .pipe(finalize(() => this.loadingSignal.set(false)))
      .subscribe({
        next: ({ products, batches }) => {
          const existing = this.notificationsSignal();
          const created = evaluateNewNotifications(existing, products, batches);

          if (created.length === 0) {
            return;
          }

          this.notificationsSignal.set([...existing, ...created]);
          void this.persist();
        },
        error: () => {
          // Keep persisted notifications on fetch failure.
        }
      });
  }

  private async loadFromStorage(): Promise<void> {
    try {
      const raw = await this.storage.get(STORAGE_KEYS.notifications);
      if (!raw) {
        return;
      }

      const parsed = JSON.parse(raw) as WarehouseNotification[];
      if (!Array.isArray(parsed)) {
        return;
      }

      this.notificationsSignal.set(parsed);
    } catch {
      this.notificationsSignal.set([]);
    }
  }

  private async persist(): Promise<void> {
    await this.storage.set(
      STORAGE_KEYS.notifications,
      JSON.stringify(this.notificationsSignal())
    );
  }
}
