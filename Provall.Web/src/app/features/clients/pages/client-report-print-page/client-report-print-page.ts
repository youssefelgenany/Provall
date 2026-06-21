import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { forkJoin } from 'rxjs';

import { PrintPageHint } from '../../../../shared/components/print-page-hint/print-page-hint';
import { ClientReportPrintable } from '../../components/client-report-printable/client-report-printable';
import { Client } from '../../models/clients.models';
import { Payment } from '../../models/payments.models';
import { Order } from '../../../orders/models/orders.models';
import { Refund } from '../../../orders/models/refunds.models';
import { ClientsService } from '../../services/clients.service';
import { parsePrintLang, PrintLang } from '../../utils/print-lang.util';

@Component({
  selector: 'app-client-report-print-page',
  imports: [MatButtonModule, MatIconModule, MatProgressSpinnerModule, ClientReportPrintable, PrintPageHint],
  templateUrl: './client-report-print-page.html',
  styleUrl: './client-report-print-page.scss'
})
export class ClientReportPrintPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly clientsService = inject(ClientsService);

  protected readonly loading = signal(true);
  protected readonly loadError = signal(false);
  protected readonly client = signal<Client | null>(null);
  protected readonly orders = signal<Order[]>([]);
  protected readonly payments = signal<Payment[]>([]);
  protected readonly refunds = signal<Refund[]>([]);
  protected readonly exportedAt = signal(new Date());
  protected readonly autoPrint = signal(false);
  protected readonly lang = signal<PrintLang>('ar');

  ngOnInit(): void {
    const clientId = Number(this.route.snapshot.paramMap.get('clientId'));
    const lang = parsePrintLang(this.route.snapshot.paramMap.get('lang'));
    this.autoPrint.set(this.route.snapshot.queryParamMap.get('print') === '1');

    if (!Number.isFinite(clientId) || clientId <= 0 || !lang) {
      this.loadError.set(true);
      this.loading.set(false);
      return;
    }
    this.lang.set(lang);

    forkJoin({
      client: this.clientsService.getClient(clientId),
      orders: this.clientsService.getClientOrders(clientId),
      payments: this.clientsService.getClientPayments(clientId),
      refunds: this.clientsService.getClientRefunds(clientId)
    }).subscribe({
      next: ({ client, orders, payments, refunds }) => {
        this.client.set(client);
        this.orders.set(orders);
        this.payments.set(payments);
        this.refunds.set(refunds);
        this.exportedAt.set(new Date());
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
