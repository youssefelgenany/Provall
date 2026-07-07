import { Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

import { AdminNotification } from '../../../core/models/admin-notification.model';
import { LanguageService } from '../../../core/services/language.service';
import { NotificationService } from '../../../core/services/notification.service';
import { formatRelativeTime, localizedAdminNotification, notificationIcon } from '../../../core/utils/notification.util';

@Component({
  selector: 'app-notifications-dropdown',
  imports: [TranslatePipe, MatIconModule],
  templateUrl: './notifications-dropdown.html',
  styleUrl: './notifications-dropdown.scss'
})
export class NotificationsDropdown {
  private readonly notificationService = inject(NotificationService);
  private readonly translate = inject(TranslateService);
  private readonly languageService = inject(LanguageService);

  protected readonly loading = this.notificationService.loading;
  protected readonly notifications = this.notificationService.notifications;
  protected readonly unreadCount = this.notificationService.unreadCount;
  protected readonly hasNotifications = this.notificationService.hasNotifications;

  protected iconFor(notification: AdminNotification): string {
    return notificationIcon(notification.notificationType);
  }

  protected localizedNotification(notification: AdminNotification): { title: string; message: string } {
    return localizedAdminNotification(notification, this.translate);
  }

  protected relativeTime(value: string): string {
    return formatRelativeTime(value, this.translate, this.languageService.currentLanguage());
  }

  protected markAllAsRead(): void {
    void this.notificationService.markAllAsRead();
  }

  protected openNotification(notification: AdminNotification): void {
    if (!notification.isRead) {
      void this.notificationService.markAsRead(notification.notificationId);
    }
  }
}
