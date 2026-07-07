import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { finalize } from 'rxjs/operators';

import { InventoryService } from '../../../inventory/services/inventory-data.service';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';
import { OrderArabicInvoicePrintable } from '../../components/order-arabic-invoice-printable/order-arabic-invoice-printable';
import { OrderGoodsReceiptPrintable } from '../../components/order-goods-receipt-printable/order-goods-receipt-printable';
import { WarehouseOrder } from '../../models/orders.models';
import { OrderPrintDocumentType } from '../../services/invoice-print.service';
import { OrdersDataService } from '../../services/orders-data.service';

@Component({
  selector: 'app-order-invoice-page',
  imports: [OrderArabicInvoicePrintable, OrderGoodsReceiptPrintable, TranslatePipe],
  templateUrl: './order-invoice-page.html',
  styleUrl: './order-invoice-page.scss'
})
export class OrderInvoicePage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly ordersService = inject(OrdersDataService);
  private readonly inventoryService = inject(InventoryService);

  protected readonly loading = signal(true);
  protected readonly loadError = signal(false);
  protected readonly order = signal<WarehouseOrder | null>(null);
  protected readonly unitByProductId = signal<Record<number, string>>({});
  protected readonly documentType = signal<OrderPrintDocumentType>('ar');
  protected readonly autoPrint = signal(false);

  ngOnInit(): void {
    const orderId = Number(this.route.snapshot.paramMap.get('orderId'));
    const typeParam = this.route.snapshot.paramMap.get('lang');
    const documentType = this.parseDocumentType(typeParam);
    this.autoPrint.set(this.route.snapshot.queryParamMap.get('print') === '1');

    if (!Number.isFinite(orderId) || orderId <= 0 || !documentType) {
      this.loadError.set(true);
      this.loading.set(false);
      return;
    }

    this.documentType.set(documentType);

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

  private parseDocumentType(value: string | null): OrderPrintDocumentType | null {
    if (value === 'ar' || value === 'receipt') {
      return value;
    }

    return null;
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
