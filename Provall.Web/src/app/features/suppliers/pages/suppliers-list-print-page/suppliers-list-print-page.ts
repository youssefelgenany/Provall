import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { PrintPageHint } from '../../../../shared/components/print-page-hint/print-page-hint';
import { SuppliersListPrintable } from '../../components/suppliers-list-printable/suppliers-list-printable';
import { parsePrintLang, PrintLang } from '../../../clients/utils/print-lang.util';
import { Supplier } from '../../models/suppliers.models';
import { SupplierReportPrintService } from '../../services/supplier-report-print.service';
import { SuppliersService } from '../../services/suppliers.service';

@Component({
  selector: 'app-suppliers-list-print-page',
  imports: [MatButtonModule, MatIconModule, MatProgressSpinnerModule, SuppliersListPrintable, PrintPageHint],
  templateUrl: './suppliers-list-print-page.html',
  styleUrl: './suppliers-list-print-page.scss'
})
export class SuppliersListPrintPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly suppliersService = inject(SuppliersService);
  private readonly supplierReportPrint = inject(SupplierReportPrintService);

  protected readonly loading = signal(true);
  protected readonly loadError = signal(false);
  protected readonly suppliers = signal<Supplier[]>([]);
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

    const payload = this.supplierReportPrint.readSuppliersListPrintPayload();
    if (payload) {
      this.suppliers.set(payload.suppliers);
      this.exportedAt.set(new Date(payload.exportedAt));
      this.loading.set(false);
      this.triggerAutoPrint();
      return;
    }

    this.suppliersService.getSuppliers().subscribe({
      next: (suppliers) => {
        this.suppliers.set(suppliers);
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
