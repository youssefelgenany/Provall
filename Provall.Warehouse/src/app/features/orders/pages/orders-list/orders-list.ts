import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs/operators';

import { formatLocalizedDateTime } from '../../../../core/i18n/arabic-numeric.util';
import { TranslationService } from '../../../../core/i18n/translation.service';
import { resolveLoadFailure } from '../../../../core/utils/network.util';
import { PageState } from '../../../../shared/components/page-state/page-state';
import { LocalizeCurrencyPipe } from '../../../../shared/pipes/localize-currency.pipe';
import { LocalizeNumberPipe } from '../../../../shared/pipes/localize-number.pipe';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';
import { WarehouseOrder } from '../../models/orders.models';
import { OrdersDataService } from '../../services/orders-data.service';
import {
  orderStatusKey,
  orderTotalQuantity
} from '../../utils/order-display.util';

@Component({
  selector: 'app-orders-list',
  imports: [
    ReactiveFormsModule,
    PageState,
    TranslatePipe,
    LocalizeNumberPipe,
    LocalizeCurrencyPipe
  ],
  templateUrl: './orders-list.html',
  styleUrl: './orders-list.scss'
})
export class OrdersList implements OnInit {
  private readonly router = inject(Router);
  private readonly ordersService = inject(OrdersDataService);
  private readonly i18n = inject(TranslationService);

  protected readonly loading = signal(true);
  protected readonly failureKind = signal<'error' | 'offline' | null>(null);
  protected readonly orders = signal<WarehouseOrder[]>([]);
  protected readonly searchControl = new FormControl('', { nonNullable: true });

  protected readonly filteredOrders = computed(() => {
    const query = this.searchControl.value.trim().toLowerCase();
    const list = [...this.orders()].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    if (!query) {
      return list;
    }

    return list.filter((order) => {
      const number = order.orderNumber.toLowerCase();
      const client = order.clientName.toLowerCase();
      const phone = order.clientPhone?.toLowerCase() ?? '';
      return number.includes(query) || client.includes(query) || phone.includes(query);
    });
  });

  ngOnInit(): void {
    this.loadOrders();
  }

  protected retry(): void {
    this.loadOrders();
  }

  protected totalQuantity(order: WarehouseOrder): number {
    return orderTotalQuantity(order);
  }

  protected orderDate(order: WarehouseOrder): string {
    return formatLocalizedDateTime(order.createdAt, this.i18n.language());
  }

  protected statusLabel(status: WarehouseOrder['status']): string {
    return this.i18n.t(orderStatusKey(status));
  }

  protected itemCount(order: WarehouseOrder): number {
    return order.details.length;
  }

  protected openOrder(id: number): void {
    void this.router.navigate(['/orders', id]);
  }

  protected createOrder(): void {
    void this.router.navigate(['/orders/create']);
  }

  private loadOrders(): void {
    this.loading.set(true);
    this.failureKind.set(null);

    this.ordersService
      .getOrders()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (orders) => this.orders.set(orders),
        error: (error) => {
          this.failureKind.set(resolveLoadFailure(error));
          this.orders.set([]);
        }
      });
  }
}
