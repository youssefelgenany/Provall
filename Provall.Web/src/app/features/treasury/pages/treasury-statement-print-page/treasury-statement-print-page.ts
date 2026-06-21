import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { forkJoin } from 'rxjs';

import { PrintPageHint } from '../../../../shared/components/print-page-hint/print-page-hint';
import { parsePrintLang, PrintLang } from '../../../clients/utils/print-lang.util';
import { TreasurySummary, TreasuryTransaction } from '../../models/treasury.models';
import { TreasuryService } from '../../services/treasury.service';
import { TreasuryStatementPrintService } from '../../services/treasury-statement-print.service';
import { TreasuryStatementPrintable } from '../../components/treasury-statement-printable/treasury-statement-printable';

@Component({
  selector: 'app-treasury-statement-print-page',
  imports: [MatButtonModule, MatIconModule, MatProgressSpinnerModule, TreasuryStatementPrintable, PrintPageHint],
  templateUrl: './treasury-statement-print-page.html',
  styleUrl: './treasury-statement-print-page.scss'
})
export class TreasuryStatementPrintPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly treasuryService = inject(TreasuryService);
  private readonly treasuryPrint = inject(TreasuryStatementPrintService);

  protected readonly loading = signal(true);
  protected readonly loadError = signal(false);
  protected readonly summary = signal<TreasurySummary | null>(null);
  protected readonly transactions = signal<TreasuryTransaction[]>([]);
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

    const payload = this.treasuryPrint.readPayload();
    if (payload) {
      this.summary.set(payload.summary);
      this.transactions.set(payload.transactions);
      this.exportedAt.set(new Date(payload.exportedAt));
      this.loading.set(false);
      this.triggerAutoPrint();
      return;
    }

    forkJoin({
      summary: this.treasuryService.getSummary(),
      transactions: this.treasuryService.getTransactions({})
    }).subscribe({
      next: ({ summary, transactions }) => {
        this.summary.set(summary);
        this.transactions.set(transactions);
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

  protected language(): 'en' | 'ar' {
    return this.lang();
  }

  private triggerAutoPrint(): void {
    if (this.autoPrint()) {
      setTimeout(() => window.print(), 400);
    }
  }
}
