import {
  AfterViewInit,
  Component,
  DestroyRef,
  ElementRef,
  HostListener,
  OnInit,
  computed,
  inject,
  signal,
  viewChild
} from '@angular/core';

import { TranslationService } from '../../../core/i18n/translation.service';
import { AuthService } from '../../../core/services/auth.service';
import { WarehouseAlertsService } from '../../../core/services/warehouse-alerts.service';
import { LocalizeNumberPipe } from '../../pipes/localize-number.pipe';
import { TranslatePipe } from '../../pipes/translate.pipe';
import { NotificationsDropdown } from '../notifications-dropdown/notifications-dropdown';

@Component({
  selector: 'app-mobile-header',
  imports: [TranslatePipe, LocalizeNumberPipe, NotificationsDropdown],
  templateUrl: './mobile-header.html',
  styleUrl: './mobile-header.scss'
})
export class MobileHeader implements OnInit, AfterViewInit {
  private readonly alertsService = inject(WarehouseAlertsService);
  private readonly authService = inject(AuthService);
  private readonly i18n = inject(TranslationService);
  private readonly destroyRef = inject(DestroyRef);

  private readonly headerRoot = viewChild<ElementRef<HTMLElement>>('headerRoot');
  private readonly notificationsHost = viewChild<ElementRef<HTMLElement>>('notificationsHost');

  protected readonly notificationsOpen = signal(false);
  protected readonly notificationCount = computed(() => this.alertsService.unreadCount());

  ngOnInit(): void {
    void this.authService.ensureHydrated().then(() => {
      if (this.authService.isAuthenticated()) {
        this.alertsService.refresh();
      }
    });
  }

  protected languageLabel(): string {
    return this.i18n.languageLabel();
  }

  protected toggleLanguage(): void {
    this.i18n.toggleLanguage();
  }

  protected toggleNotifications(event: Event): void {
    event.stopPropagation();

    const opening = !this.notificationsOpen();
    this.notificationsOpen.set(opening);

    if (opening) {
      this.alertsService.refresh();
    }
  }

  protected closeNotifications(): void {
    this.notificationsOpen.set(false);
  }

  @HostListener('document:click', ['$event'])
  protected onDocumentClick(event: MouseEvent): void {
    if (!this.notificationsOpen()) {
      return;
    }

    const host = this.notificationsHost()?.nativeElement;
    if (host && !host.contains(event.target as Node)) {
      this.closeNotifications();
    }
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    this.closeNotifications();
  }

  ngAfterViewInit(): void {
    this.bindHeaderHeight();
  }

  private bindHeaderHeight(): void {
    const el = this.headerRoot()?.nativeElement;
    if (!el) {
      return;
    }

    let lastHeight = 0;

    const updateHeight = (): void => {
      const height = el.offsetHeight;
      if (height === lastHeight) {
        return;
      }

      lastHeight = height;
      document.documentElement.style.setProperty(
        '--provall-mobile-header-height',
        `${height}px`
      );
    };

    updateHeight();
    const observer = new ResizeObserver(() => updateHeight());
    observer.observe(el);
    this.destroyRef.onDestroy(() => observer.disconnect());
  }
}
