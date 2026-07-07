import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { InvoicePrintService } from '../../services/invoice-print.service';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';

@Component({
  selector: 'app-invoice-actions',
  imports: [TranslatePipe],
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

  protected printArabic(): void {
    this.invoicePrint.printArabic(this.orderId);
  }

  protected printPrintableInvoice(): void {
    this.invoicePrint.printPrintableInvoice(this.orderId);
  }

  protected printGoodsReceipt(): void {
    this.invoicePrint.printGoodsReceipt(this.orderId);
  }

  protected previewArabic(): void {
    this.invoicePrint.openDocument(this.orderId, 'ar', false);
  }

  protected previewPrintableInvoice(): void {
    this.invoicePrint.openPrintableInvoice(this.orderId, false);
  }

  protected previewGoodsReceipt(): void {
    this.invoicePrint.openDocument(this.orderId, 'receipt', false);
  }
}
