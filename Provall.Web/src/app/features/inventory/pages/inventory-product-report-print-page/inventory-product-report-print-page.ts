import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { forkJoin } from 'rxjs';
import { parsePrintLang, PrintLang } from '../../../clients/utils/print-lang.util';

import { PrintPageHint } from '../../../../shared/components/print-page-hint/print-page-hint';
import { InventoryProductReportPrintable } from '../../components/inventory-product-report-printable/inventory-product-report-printable';
import { InventoryRow, StockTransaction } from '../../models/inventory.models';
import { InventoryReportPrintService } from '../../services/inventory-report-print.service';
import { InventoryService } from '../../services/inventory.service';
import {
  getActiveBatches,
  getNearestExpiry,
  getProductStatus
} from '../../utils/inventory-status.util';

@Component({
  selector: 'app-inventory-product-report-print-page',
  imports: [MatButtonModule, MatIconModule, MatProgressSpinnerModule, InventoryProductReportPrintable, PrintPageHint],
  templateUrl: './inventory-product-report-print-page.html',
  styleUrl: './inventory-product-report-print-page.scss'
})
export class InventoryProductReportPrintPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly inventoryService = inject(InventoryService);
  private readonly inventoryReportPrint = inject(InventoryReportPrintService);

  protected readonly loading = signal(true);
  protected readonly loadError = signal(false);
  protected readonly row = signal<InventoryRow | null>(null);
  protected readonly transactions = signal<StockTransaction[]>([]);
  protected readonly productTypeName = signal('');
  protected readonly exportedAt = signal(new Date());
  protected readonly autoPrint = signal(false);
  protected readonly lang = signal<PrintLang>('ar');

  ngOnInit(): void {
    const productInventoryId = Number(this.route.snapshot.paramMap.get('productInventoryId'));
    const lang = parsePrintLang(this.route.snapshot.paramMap.get('lang'));
    this.autoPrint.set(this.route.snapshot.queryParamMap.get('print') === '1');

    if (!productInventoryId || !lang) {
      this.loadError.set(true);
      this.loading.set(false);
      return;
    }
    this.lang.set(lang);

    const payload = this.inventoryReportPrint.readInventoryProductPrintPayload();
    if (payload) {
      this.row.set(payload.row);
      this.productTypeName.set(payload.productTypeName);
      this.exportedAt.set(new Date(payload.exportedAt));
      this.loadTransactions(productInventoryId);
      return;
    }

    forkJoin({
      products: this.inventoryService.getProducts(),
      batches: this.inventoryService.getBatches(),
      transactions: this.inventoryService.getStockTransactionsByProduct(productInventoryId)
    }).subscribe({
      next: ({ products, batches, transactions }) => {
        const product = products.find((item) => item.productInventoryId === productInventoryId);
        if (!product) {
          this.loadError.set(true);
          this.loading.set(false);
          return;
        }

        const productBatches = getActiveBatches(
          batches.filter((batch) => batch.productInventoryId === productInventoryId)
        );
        const nearest = getNearestExpiry(productBatches);

        this.row.set({
          product,
          batchCount: productBatches.length,
          nearestExpiryMonth: nearest?.month ?? null,
          nearestExpiryYear: nearest?.year ?? null,
          status: getProductStatus(product.totalStock, productBatches),
          batches: productBatches,
          hasExpiringBatch: false,
          isLowStock: false
        });
        this.productTypeName.set(product.productTypeNameAr);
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

  private loadTransactions(productInventoryId: number): void {
    this.inventoryService.getStockTransactionsByProduct(productInventoryId).subscribe({
      next: (transactions) => {
        this.transactions.set(transactions);
        this.loading.set(false);
        this.triggerAutoPrint();
      },
      error: () => {
        this.loadError.set(true);
        this.loading.set(false);
      }
    });
  }

  private triggerAutoPrint(): void {
    if (this.autoPrint()) {
      setTimeout(() => window.print(), 400);
    }
  }
}
