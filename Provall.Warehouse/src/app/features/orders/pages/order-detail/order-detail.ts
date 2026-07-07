import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { finalize } from 'rxjs/operators';

import { formatLocalizedDateTime } from '../../../../core/i18n/arabic-numeric.util';
import { TranslationService } from '../../../../core/i18n/translation.service';
import { MobileHeaderService } from '../../../../core/services/mobile-header.service';
import { resolveLoadFailure } from '../../../../core/utils/network.util';
import { InventoryService } from '../../../inventory/services/inventory-data.service';
import { PageState } from '../../../../shared/components/page-state/page-state';
import { ProvallCard } from '../../../../shared/components/provall-card/provall-card';
import { LocalizeCurrencyPipe } from '../../../../shared/pipes/localize-currency.pipe';
import { LocalizeNumberPipe } from '../../../../shared/pipes/localize-number.pipe';
import { LocalizeUnitPipe } from '../../../../shared/pipes/localize-unit.pipe';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';
import { WarehouseOrder } from '../../models/orders.models';
import { InvoicePrintService } from '../../services/invoice-print.service';
import { OrdersDataService } from '../../services/orders-data.service';
import {
  orderStatusKey,
  orderTotalQuantity,
  productLineLabel
} from '../../utils/order-display.util';

@Component({
  selector: 'app-order-detail',
  imports: [PageState, ProvallCard, TranslatePipe, LocalizeNumberPipe, LocalizeCurrencyPipe, LocalizeUnitPipe],
  templateUrl: './order-detail.html',
  styleUrl: './order-detail.scss'
})
export class OrderDetail implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly ordersService = inject(OrdersDataService);
  private readonly inventoryService = inject(InventoryService);
  private readonly invoicePrint = inject(InvoicePrintService);
  private readonly mobileHeader = inject(MobileHeaderService);
  private readonly i18n = inject(TranslationService);

  protected readonly loading = signal(true);
  protected readonly failureKind = signal<'error' | 'offline' | null>(null);
  protected readonly order = signal<WarehouseOrder | null>(null);
  protected readonly unitByProductId = signal<Record<number, string>>({});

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
          this.loadProductUnits(order);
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
    return order
      ? formatLocalizedDateTime(order.createdAt, this.i18n.language())
      : this.i18n.t('common.emptyValue');
  }

  protected statusLabel(): string {
    const order = this.order();
    return order ? this.i18n.t(orderStatusKey(order.status)) : this.i18n.t('common.emptyValue');
  }

  protected productLabel(line: WarehouseOrder['details'][number]): string {
    return productLineLabel(line);
  }

  protected lineUnit(productInventoryId: number): string {
    return this.unitByProductId()[productInventoryId] ?? '';
  }

  protected goBack(): void {
    void this.router.navigate(['/orders']);
  }

  protected printArabic(): void {
    const order = this.order();
    if (order) {
      this.invoicePrint.printArabic(order.orderId);
    }
  }

  protected printPrintableInvoice(): void {
    const order = this.order();
    if (order) {
      this.invoicePrint.printPrintableInvoice(order.orderId);
    }
  }

  protected printGoodsReceipt(): void {
    const order = this.order();
    if (order) {
      this.invoicePrint.printGoodsReceipt(order.orderId);
    }
  }

  private loadProductUnits(order: WarehouseOrder): void {
    this.inventoryService.getProducts().subscribe({
      next: (products) => {
        const productIds = new Set(order.details.map((line) => line.productInventoryId));
        const map: Record<number, string> = {};

        for (const product of products) {
          if (productIds.has(product.productInventoryId)) {
            map[product.productInventoryId] = product.unit?.trim() || '';
          }
        }

        this.unitByProductId.set(map);
      },
      error: () => this.unitByProductId.set({})
    });
  }
}
