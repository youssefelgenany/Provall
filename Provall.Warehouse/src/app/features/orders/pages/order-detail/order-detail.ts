import { DecimalPipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { finalize } from 'rxjs/operators';

import { MobileHeaderService } from '../../../../core/services/mobile-header.service';
import { resolveLoadFailure } from '../../../../core/utils/network.util';
import { PageState } from '../../../../shared/components/page-state/page-state';
import { ProvallCard } from '../../../../shared/components/provall-card/provall-card';
import { WarehouseOrder } from '../../models/orders.models';
import { OrdersDataService } from '../../services/orders-data.service';
import {
  formatOrderDate,
  formatOrderStatus,
  orderTotalQuantity,
  productLineLabel
} from '../../utils/order-display.util';

@Component({
  selector: 'app-order-detail',
  imports: [DecimalPipe, PageState, ProvallCard],
  templateUrl: './order-detail.html',
  styleUrl: './order-detail.scss'
})
export class OrderDetail implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly ordersService = inject(OrdersDataService);
  private readonly mobileHeader = inject(MobileHeaderService);

  protected readonly loading = signal(true);
  protected readonly failureKind = signal<'error' | 'offline' | null>(null);
  protected readonly order = signal<WarehouseOrder | null>(null);

  ngOnInit(): void {
    const orderId = Number(this.route.snapshot.paramMap.get('id'));
    if (!orderId) {
      this.loading.set(false);
      return;
    }

    this.ordersService
      .getOrder(orderId)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (order) => {
          this.order.set(order);
          this.mobileHeader.setPageHeader({ title: order.orderNumber });
        },
        error: (error) => {
          this.failureKind.set(resolveLoadFailure(error));
          this.order.set(null);
        }
      });
  }

  protected retry(): void {
    this.ngOnInit();
  }

  protected totalQuantity(): number {
    const order = this.order();
    return order ? orderTotalQuantity(order) : 0;
  }

  protected orderDate(): string {
    const order = this.order();
    return order ? formatOrderDate(order.createdAt) : '—';
  }

  protected statusLabel(): string {
    const order = this.order();
    return order ? formatOrderStatus(order.status) : '—';
  }

  protected productLabel(line: WarehouseOrder['details'][number]): string {
    return productLineLabel(line);
  }

  protected goBack(): void {
    void this.router.navigate(['/orders']);
  }

  protected openInvoiceActions(): void {
    const order = this.order();
    if (order) {
      void this.router.navigate(['/orders', order.orderId, 'invoice']);
    }
  }
}
