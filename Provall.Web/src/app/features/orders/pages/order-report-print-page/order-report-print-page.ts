import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { forkJoin } from 'rxjs';

import { PrintPageHint } from '../../../../shared/components/print-page-hint/print-page-hint';
import { parsePrintLang, PrintLang } from '../../../clients/utils/print-lang.util';
import { OrderReportPrintable } from '../../components/order-report-printable/order-report-printable';
import { Order } from '../../models/orders.models';
import { Refund } from '../../models/refunds.models';
import { OrderReportPrintService } from '../../services/order-report-print.service';
import { OrdersService } from '../../services/orders.service';
import { RefundsService } from '../../services/refunds.service';

@Component({
  selector: 'app-order-report-print-page',
  imports: [MatButtonModule, MatIconModule, MatProgressSpinnerModule, OrderReportPrintable, PrintPageHint],
  templateUrl: './order-report-print-page.html',
  styleUrl: './order-report-print-page.scss'
})
export class OrderReportPrintPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly ordersService = inject(OrdersService);
  private readonly refundsService = inject(RefundsService);
  private readonly orderReportPrint = inject(OrderReportPrintService);

  protected readonly loading = signal(true);
  protected readonly loadError = signal(false);
  protected readonly order = signal<Order | null>(null);
  protected readonly refunds = signal<Refund[]>([]);
  protected readonly exportedAt = signal(new Date());
  protected readonly autoPrint = signal(false);
  protected readonly lang = signal<PrintLang>('ar');

  ngOnInit(): void {
    const lang = parsePrintLang(this.route.snapshot.paramMap.get('lang'));
    const orderId = Number(this.route.snapshot.paramMap.get('orderId'));
    this.autoPrint.set(this.route.snapshot.queryParamMap.get('print') === '1');

    if (!lang || !Number.isFinite(orderId) || orderId <= 0) {
      this.loadError.set(true);
      this.loading.set(false);
      return;
    }

    this.lang.set(lang);

    const payload = this.orderReportPrint.readOrderReportPrintPayload();
    if (payload && payload.order.orderId === orderId) {
      this.order.set(payload.order);
      this.refunds.set(payload.refunds);
      this.exportedAt.set(new Date(payload.exportedAt));
      this.loading.set(false);
      this.triggerAutoPrint();
      return;
    }

    forkJoin({
      order: this.ordersService.getOrder(orderId),
      refunds: this.refundsService.getByOrder(orderId)
    }).subscribe({
      next: ({ order, refunds }) => {
        this.order.set(order);
        this.refunds.set(refunds);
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
