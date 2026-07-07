import { Component, inject, OnInit, signal } from '@angular/core';

import { ActivatedRoute } from '@angular/router';

import { MatButtonModule } from '@angular/material/button';

import { MatIconModule } from '@angular/material/icon';

import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';



import { PrintPageHint } from '../../../../shared/components/print-page-hint/print-page-hint';

import { OrderArabicInvoicePrintable } from '../../components/order-arabic-invoice-printable/order-arabic-invoice-printable';

import { OrderGoodsReceiptPrintable } from '../../components/order-goods-receipt-printable/order-goods-receipt-printable';

import { OrderOnlineGoodsReceiptPrintable } from '../../components/order-online-goods-receipt-printable/order-online-goods-receipt-printable';

import { ProductInventory } from '../../../inventory/models/inventory.models';

import { Order } from '../../models/orders.models';

import { OrdersService } from '../../services/orders.service';

import { OrderPrintDocumentType } from '../../services/invoice-print.service';



@Component({

  selector: 'app-order-invoice-page',

  imports: [

    MatButtonModule,

    MatIconModule,

    MatProgressSpinnerModule,

    OrderArabicInvoicePrintable,

    OrderGoodsReceiptPrintable,

    OrderOnlineGoodsReceiptPrintable,

    PrintPageHint

  ],

  templateUrl: './order-invoice-page.html',

  styleUrl: './order-invoice-page.scss'

})

export class OrderInvoicePage implements OnInit {

  private readonly route = inject(ActivatedRoute);

  private readonly ordersService = inject(OrdersService);



  protected readonly loading = signal(true);

  protected readonly loadError = signal(false);

  protected readonly order = signal<Order | null>(null);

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



  private parseDocumentType(value: string | null): OrderPrintDocumentType | null {

    if (value === 'ar' || value === 'receipt' || value === 'online-receipt') {

      return value;

    }

    return null;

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

