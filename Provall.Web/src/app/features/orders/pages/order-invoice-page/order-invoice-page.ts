import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { forkJoin } from 'rxjs';

import { OrderPrintableInvoice } from '../../components/order-printable-invoice/order-printable-invoice';
import { Order } from '../../models/orders.models';
import { Refund } from '../../models/refunds.models';
import { OrdersService } from '../../services/orders.service';
import { RefundsService } from '../../services/refunds.service';
import { InvoiceLang } from '../../utils/invoice-labels.util';

@Component({
  selector: 'app-order-invoice-page',
  imports: [MatButtonModule, MatIconModule, MatProgressSpinnerModule, OrderPrintableInvoice],
  templateUrl: './order-invoice-page.html',
  styleUrl: './order-invoice-page.scss'
})
export class OrderInvoicePage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly ordersService = inject(OrdersService);
  private readonly refundsService = inject(RefundsService);

  protected readonly loading = signal(true);
  protected readonly loadError = signal(false);
  protected readonly order = signal<Order | null>(null);
  protected readonly refunds = signal<Refund[]>([]);
  protected readonly lang = signal<InvoiceLang>('en');
  protected readonly autoPrint = signal(false);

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

    forkJoin({
      order: this.ordersService.getOrder(orderId),
      refunds: this.refundsService.getByOrder(orderId)
    }).subscribe({
      next: ({ order, refunds }) => {
        this.order.set(order);
        this.refunds.set(refunds);
        this.loading.set(false);

        if (this.autoPrint()) {
          setTimeout(() => window.print(), 400);
        }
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
}
