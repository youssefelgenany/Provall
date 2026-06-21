import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { PrintPageHint } from '../../../../shared/components/print-page-hint/print-page-hint';
import { parsePrintLang, PrintLang } from '../../../clients/utils/print-lang.util';
import { OrdersListPrintable } from '../../components/orders-list-printable/orders-list-printable';
import { Order } from '../../models/orders.models';
import { OrderReportPrintService } from '../../services/order-report-print.service';
import { OrdersService } from '../../services/orders.service';

@Component({
  selector: 'app-orders-list-print-page',
  imports: [MatButtonModule, MatIconModule, MatProgressSpinnerModule, OrdersListPrintable, PrintPageHint],
  templateUrl: './orders-list-print-page.html',
  styleUrl: './orders-list-print-page.scss'
})
export class OrdersListPrintPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly ordersService = inject(OrdersService);
  private readonly orderReportPrint = inject(OrderReportPrintService);

  protected readonly loading = signal(true);
  protected readonly loadError = signal(false);
  protected readonly orders = signal<Order[]>([]);
  protected readonly exportedAt = signal(new Date());
  protected readonly autoPrint = signal(false);
  protected readonly lang = signal<PrintLang>('ar');

  ngOnInit(): void {
    const lang = parsePrintLang(this.route.snapshot.paramMap.get('lang'));
    this.autoPrint.set(this.route.snapshot.queryParamMap.get('print') === '1');

    if (!lang) {
      this.loadError.set(true);
      this.loading.set(false);
      return;
    }

    this.lang.set(lang);

    const payload = this.orderReportPrint.readOrdersListPrintPayload();
    if (payload) {
      this.orders.set(payload.orders);
      this.exportedAt.set(new Date(payload.exportedAt));
      this.loading.set(false);
      this.triggerAutoPrint();
      return;
    }

    this.ordersService.getOrders().subscribe({
      next: (orders) => {
        this.orders.set(orders);
        this.exportedAt.set(new Date());
        this.loading.set(false);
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

  private triggerAutoPrint(): void {
    if (this.autoPrint()) {
      setTimeout(() => window.print(), 400);
    }
  }
}
