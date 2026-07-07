import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import { WarehouseNotification } from '../../../core/models/warehouse-notification.model';
import { TranslationService } from '../../../core/i18n/translation.service';
import { formatRelativeTime } from '../../../core/utils/relative-time.util';
import { WarehouseAlertsService } from '../../../core/services/warehouse-alerts.service';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'app-notifications-dropdown',
  imports: [TranslatePipe],
  templateUrl: './notifications-dropdown.html',
  styleUrl: './notifications-dropdown.scss'
})
export class NotificationsDropdown {
  private readonly alertsService = inject(WarehouseAlertsService);
  private readonly router = inject(Router);
  private readonly i18n = inject(TranslationService);

  protected readonly loading = this.alertsService.loading;
  protected readonly notifications = this.alertsService.notifications;
  protected readonly unreadCount = this.alertsService.unreadCount;
  protected readonly hasNotifications = this.alertsService.hasNotifications;

  protected markAllAsRead(): void {
    this.alertsService.markAllAsRead();
  }

  protected typeLabel(notification: WarehouseNotification): string {
    return notification.type === 'low_stock'
      ? this.i18n.t('notifications.typeLowStock')
      : this.i18n.t('notifications.typeExpiringBatch');
  }

  protected description(notification: WarehouseNotification): string {
    if (notification.type === 'low_stock' && notification.threshold) {
      return this.i18n.t('notifications.lowStockDescription', {
        product: notification.productName,
        threshold: notification.threshold
      });
    }

    return this.i18n.t('notifications.expiringBatchDescription', {
      batchNumber: notification.batchNumber ?? ''
    });
  }

  protected relativeTime(value: string): string {
    return formatRelativeTime(value, this.i18n);
  }

  protected openNotification(notification: WarehouseNotification): void {
    this.alertsService.markAsRead(notification.id);
    void this.router.navigate(['/inventory', notification.productInventoryId]);
  }
}
