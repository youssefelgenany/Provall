import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { ProvallCard } from '../../../../shared/components/provall-card/provall-card';
import { InvoicePrintService } from '../../services/invoice-print.service';

@Component({
  selector: 'app-invoice-actions',
  imports: [ProvallCard],
  templateUrl: './invoice-actions.html',
  styleUrl: './invoice-actions.scss'
})
export class InvoiceActions {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly invoicePrint = inject(InvoicePrintService);

  protected readonly orderId = Number(this.route.snapshot.paramMap.get('id'));

  protected goBack(): void {
    void this.router.navigate(['/orders', this.orderId]);
  }

  protected printEnglish(): void {
    this.invoicePrint.printEnglish(this.orderId);
  }

  protected printArabic(): void {
    this.invoicePrint.printArabic(this.orderId);
  }

  protected previewEnglish(): void {
    this.invoicePrint.openInvoice(this.orderId, 'en', false);
  }

  protected previewArabic(): void {
    this.invoicePrint.openInvoice(this.orderId, 'ar', false);
  }
}
