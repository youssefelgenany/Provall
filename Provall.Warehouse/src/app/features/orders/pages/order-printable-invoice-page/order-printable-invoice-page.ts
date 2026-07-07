import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { finalize } from 'rxjs/operators';

import { InventoryService } from '../../../inventory/services/inventory-data.service';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';
import { OrderPlainInvoicePrintable } from '../../components/order-plain-invoice-printable/order-plain-invoice-printable';
import { WarehouseOrder } from '../../models/orders.models';
import { OrdersDataService } from '../../services/orders-data.service';

@Component({
  selector: 'app-order-printable-invoice-page',
  imports: [OrderPlainInvoicePrintable, TranslatePipe],
  templateUrl: './order-printable-invoice-page.html',
  styleUrl: './order-printable-invoice-page.scss'
})
export class OrderPrintableInvoicePage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly ordersService = inject(OrdersDataService);
  private readonly inventoryService = inject(InventoryService);

  protected readonly loading = signal(true);
  protected readonly loadError = signal(false);
  protected readonly order = signal<WarehouseOrder | null>(null);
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

    this.ordersService
      .getOrder(orderId)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (order) => {
          this.order.set(order);
          this.loadProductUnits(order);
          this.triggerAutoPrint();
        },
        error: () => this.loadError.set(true)
      });
  }

  protected print(): void {
    window.print();
  }

  private loadProductUnits(order: WarehouseOrder): void {
    this.inventoryService.getProducts().subscribe({
      next: (products) => {
        const productIds = new Set(order.details.map((line) => line.productInventoryId));
        const map: Record<number, string> = {};

        for (const product of products) {
          if (productIds.has(product.productInventoryId)) {
            map[product.productInventoryId] = product.unit?.trim() || '—';
          }
        }

        this.unitByProductId.set(map);
      },
      error: () => this.unitByProductId.set({})
    });
  }

  private triggerAutoPrint(): void {
    if (this.autoPrint()) {
      setTimeout(() => window.print(), 400);
    }
  }
}
