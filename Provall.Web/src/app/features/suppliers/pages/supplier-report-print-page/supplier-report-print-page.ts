import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { forkJoin } from 'rxjs';
import { parsePrintLang, PrintLang } from '../../../clients/utils/print-lang.util';

import { PrintPageHint } from '../../../../shared/components/print-page-hint/print-page-hint';
import { SupplierReportPrintable } from '../../components/supplier-report-printable/supplier-report-printable';
import {
  Supplier,
  SupplierBatchHistory,
  SupplierLedgerEntry,
  SupplierPayment
} from '../../models/suppliers.models';
import { SuppliersService } from '../../services/suppliers.service';

@Component({
  selector: 'app-supplier-report-print-page',
  imports: [MatButtonModule, MatIconModule, MatProgressSpinnerModule, SupplierReportPrintable, PrintPageHint],
  templateUrl: './supplier-report-print-page.html',
  styleUrl: './supplier-report-print-page.scss'
})
export class SupplierReportPrintPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly suppliersService = inject(SuppliersService);

  protected readonly loading = signal(true);
  protected readonly loadError = signal(false);
  protected readonly supplier = signal<Supplier | null>(null);
  protected readonly batches = signal<SupplierBatchHistory[]>([]);
  protected readonly payments = signal<SupplierPayment[]>([]);
  protected readonly ledger = signal<SupplierLedgerEntry[]>([]);
  protected readonly exportedAt = signal(new Date());
  protected readonly autoPrint = signal(false);
  protected readonly lang = signal<PrintLang>('ar');

  ngOnInit(): void {
    const lang = parsePrintLang(this.route.snapshot.paramMap.get('lang'));
    const supplierId = Number(this.route.snapshot.paramMap.get('supplierId'));
    this.autoPrint.set(this.route.snapshot.queryParamMap.get('print') === '1');

    if (!lang || !Number.isFinite(supplierId) || supplierId <= 0) {
      this.loadError.set(true);
      this.loading.set(false);
      return;
    }
    this.lang.set(lang);

    forkJoin({
      supplier: this.suppliersService.getSupplier(supplierId),
      batches: this.suppliersService.getBatchHistory(supplierId),
      payments: this.suppliersService.getPayments(supplierId),
      ledger: this.suppliersService.getLedger(supplierId)
    }).subscribe({
      next: (result) => {
        this.supplier.set(result.supplier);
        this.batches.set(result.batches);
        this.payments.set(result.payments);
        this.ledger.set(result.ledger);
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
