import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { finalize } from 'rxjs/operators';

import { OrderPrintableInvoice } from '../../components/order-printable-invoice/order-printable-invoice';
import { WarehouseOrder } from '../../models/orders.models';
import { OrdersDataService } from '../../services/orders-data.service';
import { InvoiceLang } from '../../utils/invoice-labels.util';

@Component({
  selector: 'app-order-invoice-page',
  imports: [OrderPrintableInvoice],
  templateUrl: './order-invoice-page.html',
  styleUrl: './order-invoice-page.scss'
})
export class OrderInvoicePage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly ordersService = inject(OrdersDataService);

  protected readonly loading = signal(true);
  protected readonly loadError = signal(false);
  protected readonly lang = signal<InvoiceLang>('en');
  protected readonly autoPrint = signal(false);
  protected readonly order = signal<WarehouseOrder | null>(null);

  ngOnInit(): void {
    const orderId = Number(this.route.snapshot.paramMap.get('orderId'));
    const langParam = this.route.snapshot.paramMap.get('lang');
    this.lang.set(langParam === 'ar' ? 'ar' : 'en');
    this.autoPrint.set(this.route.snapshot.queryParamMap.get('print') === '1');

    if (!orderId) {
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

          if (this.autoPrint()) {
            setTimeout(() => window.print(), 400);
          }
        },
        error: () => this.loadError.set(true)
      });
  }

  protected print(): void {
    window.print();
  }
}
