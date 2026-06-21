import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { PrintPageHint } from '../../../../shared/components/print-page-hint/print-page-hint';
import { PaymentsListPrintable } from '../../components/payments-list-printable/payments-list-printable';
import { parsePrintLang, PrintLang } from '../../../clients/utils/print-lang.util';
import { Payment } from '../../models/payments.models';
import { PaymentReportPrintService } from '../../services/payment-report-print.service';
import { PaymentsService } from '../../services/payments.service';

@Component({
  selector: 'app-payments-list-print-page',
  imports: [MatButtonModule, MatIconModule, MatProgressSpinnerModule, PaymentsListPrintable, PrintPageHint],
  templateUrl: './payments-list-print-page.html',
  styleUrl: './payments-list-print-page.scss'
})
export class PaymentsListPrintPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly paymentsService = inject(PaymentsService);
  private readonly paymentReportPrint = inject(PaymentReportPrintService);

  protected readonly loading = signal(true);
  protected readonly loadError = signal(false);
  protected readonly payments = signal<Payment[]>([]);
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

    const payload = this.paymentReportPrint.readPaymentsListPrintPayload();
    if (payload) {
      this.payments.set(payload.payments);
      this.exportedAt.set(new Date(payload.exportedAt));
      this.loading.set(false);
      this.triggerAutoPrint();
      return;
    }

    this.paymentsService.getPayments().subscribe({
      next: (payments) => {
        this.payments.set(payments);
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
