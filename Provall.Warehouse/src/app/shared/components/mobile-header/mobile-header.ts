import {
  AfterViewInit,
  Component,
  DestroyRef,
  ElementRef,
  OnInit,
  afterNextRender,
  computed,
  inject,
  viewChild
} from '@angular/core';
import { RouterLink } from '@angular/router';

import { WarehouseAlertsService } from '../../../core/services/warehouse-alerts.service';

@Component({
  selector: 'app-mobile-header',
  imports: [RouterLink],
  templateUrl: './mobile-header.html',
  styleUrl: './mobile-header.scss'
})
export class MobileHeader implements OnInit, AfterViewInit {
  private readonly alertsService = inject(WarehouseAlertsService);
  private readonly destroyRef = inject(DestroyRef);

  private readonly headerRoot = viewChild<ElementRef<HTMLElement>>('headerRoot');

  protected readonly notificationCount = computed(() => this.alertsService.totalCount());

  ngOnInit(): void {
    this.alertsService.refresh();
  }

  ngAfterViewInit(): void {
    afterNextRender(() => this.bindHeaderHeight());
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
