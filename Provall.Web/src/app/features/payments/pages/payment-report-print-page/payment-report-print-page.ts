import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { forkJoin, of } from 'rxjs';

import { Client } from '../../../clients/models/clients.models';
import { ClientsService } from '../../../clients/services/clients.service';
import { Order } from '../../../orders/models/orders.models';
import { OrdersService } from '../../../orders/services/orders.service';
import { PrintPageHint } from '../../../../shared/components/print-page-hint/print-page-hint';
import { PaymentReportPrintable } from '../../components/payment-report-printable/payment-report-printable';
import { parsePrintLang, PrintLang } from '../../../clients/utils/print-lang.util';
import { Payment } from '../../models/payments.models';
import { PaymentReportPrintService } from '../../services/payment-report-print.service';
import { PaymentsService } from '../../services/payments.service';

@Component({
  selector: 'app-payment-report-print-page',
  imports: [MatButtonModule, MatIconModule, MatProgressSpinnerModule, PaymentReportPrintable, PrintPageHint],
  templateUrl: './payment-report-print-page.html',
  styleUrl: './payment-report-print-page.scss'
})
export class PaymentReportPrintPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly paymentsService = inject(PaymentsService);
  private readonly clientsService = inject(ClientsService);
  private readonly ordersService = inject(OrdersService);
  private readonly paymentReportPrint = inject(PaymentReportPrintService);

  protected readonly loading = signal(true);
  protected readonly loadError = signal(false);
  protected readonly payment = signal<Payment | null>(null);
  protected readonly client = signal<Client | null>(null);
  protected readonly order = signal<Order | null>(null);
  protected readonly exportedAt = signal(new Date());
  protected readonly autoPrint = signal(false);
  protected readonly lang = signal<PrintLang>('ar');

  ngOnInit(): void {
    const lang = parsePrintLang(this.route.snapshot.paramMap.get('lang'));
    const paymentId = Number(this.route.snapshot.paramMap.get('paymentId'));
    this.autoPrint.set(this.route.snapshot.queryParamMap.get('print') === '1');

    if (!lang || !Number.isFinite(paymentId) || paymentId <= 0) {
      this.loadError.set(true);
      this.loading.set(false);
      return;
    }
    this.lang.set(lang);

    const payload = this.paymentReportPrint.readPaymentReportPrintPayload();
    if (payload && payload.payment.paymentId === paymentId) {
      this.payment.set(payload.payment);
      this.client.set(payload.client);
      this.order.set(payload.order ?? null);
      this.exportedAt.set(new Date(payload.exportedAt));
      this.loading.set(false);
      this.triggerAutoPrint();
      return;
    }

    this.paymentsService.getPayment(paymentId).subscribe({
      next: (payment) => {
        const order$ = payment.orderId ? this.ordersService.getOrder(payment.orderId) : of(null);

        forkJoin({
          client: this.clientsService.getClient(payment.clientId),
          order: order$
        }).subscribe({
          next: ({ client, order }) => {
            this.payment.set(payment);
            this.client.set(client);
            this.order.set(order);
            this.exportedAt.set(new Date());
            this.loading.set(false);
            this.triggerAutoPrint();
          },
          error: () => {
            this.loadError.set(true);
            this.loading.set(false);
          }
        });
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
