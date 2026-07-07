import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { PrintPageHint } from '../../../../shared/components/print-page-hint/print-page-hint';
import { OrderPlainInvoicePrintable } from '../../components/order-plain-invoice-printable/order-plain-invoice-printable';
import { ProductInventory } from '../../../inventory/models/inventory.models';
import { Order } from '../../models/orders.models';
import { OrdersService } from '../../services/orders.service';

@Component({
  selector: 'app-order-printable-invoice-page',
  imports: [
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    OrderPlainInvoicePrintable,
    PrintPageHint
  ],
  templateUrl: './order-printable-invoice-page.html',
  styleUrl: './order-printable-invoice-page.scss'
})
export class OrderPrintableInvoicePage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly ordersService = inject(OrdersService);

  protected readonly loading = signal(true);
  protected readonly loadError = signal(false);
  protected readonly order = signal<Order | null>(null);
  protected readonly unitByProductId = signal<Record<number, string>>({});
  protected readonly autoPrint = signal(false);

  ngOnInit(): void {
    const orderId = Number(this.route.snapshot.paramMap.get('orderId'));
    this.autoPrint.set(this.route.snapshot.queryParamMap.get('print') === '1');

    if (!Number.isFinite(orderId) || orderId <= 0) {
      this.loadError.set(true);
      this.loading.set(false);
      return;
    }

    this.ordersService.getOrder(orderId).subscribe({
      next: (order) => {
        this.order.set(order);
        this.loading.set(false);
        this.loadProductUnits(order);
        this.triggerAutoPrint();
      },
      error: () => {
        this.loadError.set(true);
        this.loading.set(false);
      }
    });
  }

  print(): void {
    window.print();
  }

  private loadProductUnits(order: Order): void {
    this.ordersService.getProducts().subscribe({
      next: (products) => this.unitByProductId.set(this.buildUnitMap(products, order)),
      error: () => this.unitByProductId.set({})
    });
  }

  private triggerAutoPrint(): void {
    if (this.autoPrint()) {
      setTimeout(() => window.print(), 400);
    }
  }

  private buildUnitMap(products: ProductInventory[], order: Order): Record<number, string> {
    const productIds = new Set(order.details.map((line) => line.productInventoryId));
    const map: Record<number, string> = {};

    for (const product of products) {
      if (productIds.has(product.productInventoryId)) {
        map[product.productInventoryId] = product.unit?.trim() || '—';
      }
    }

    return map;
  }
}
