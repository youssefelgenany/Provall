import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { PrintPageHint } from '../../../../shared/components/print-page-hint/print-page-hint';
import { InventoryListPrintable } from '../../components/inventory-list-printable/inventory-list-printable';
import { parsePrintLang, PrintLang } from '../../../clients/utils/print-lang.util';
import { InventoryRow } from '../../models/inventory.models';
import { InventoryReportPrintService } from '../../services/inventory-report-print.service';
import { InventoryService } from '../../services/inventory.service';
import {
  EXPIRING_WITHIN_DAYS,
  getActiveBatches,
  getNearestExpiry,
  getProductStatus,
  isBatchExpiringWithinDays,
  LOW_STOCK_THRESHOLD
} from '../../utils/inventory-status.util';

@Component({
  selector: 'app-inventory-list-print-page',
  imports: [MatButtonModule, MatIconModule, MatProgressSpinnerModule, InventoryListPrintable, PrintPageHint],
  templateUrl: './inventory-list-print-page.html',
  styleUrl: './inventory-list-print-page.scss'
})
export class InventoryListPrintPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly inventoryService = inject(InventoryService);
  private readonly inventoryReportPrint = inject(InventoryReportPrintService);

  protected readonly loading = signal(true);
  protected readonly loadError = signal(false);
  protected readonly rows = signal<InventoryRow[]>([]);
  protected readonly exportedAt = signal(new Date());
  protected readonly autoPrint = signal(false);
  protected readonly lang = signal<PrintLang>('ar');
  protected readonly productTypeNames = signal<Record<number, string>>({});

  ngOnInit(): void {
    const lang = parsePrintLang(this.route.snapshot.paramMap.get('lang'));
    this.autoPrint.set(this.route.snapshot.queryParamMap.get('print') === '1');

    if (!lang) {
      this.loadError.set(true);
      this.loading.set(false);
      return;
    }
    this.lang.set(lang);

    const payload = this.inventoryReportPrint.readInventoryListPrintPayload();
    if (payload) {
      this.rows.set(payload.rows);
      this.productTypeNames.set(payload.productTypeNames);
      this.exportedAt.set(new Date(payload.exportedAt));
      this.loading.set(false);
      this.triggerAutoPrint();
      return;
    }

    this.inventoryService.loadInventoryData().subscribe({
      next: ({ products, batches }) => {
        const batchesByProduct = new Map<number, typeof batches>();
        for (const batch of batches) {
          const list = batchesByProduct.get(batch.productInventoryId) ?? [];
          list.push(batch);
          batchesByProduct.set(batch.productInventoryId, list);
        }

        const enrichedRows = products
          .filter((product) => !product.isArchived)
          .map((product) => {
            const productBatches = batchesByProduct.get(product.productInventoryId) ?? [];
            const activeBatches = getActiveBatches(productBatches);
            const nearest = getNearestExpiry(productBatches);

            return {
              product,
              batchCount: activeBatches.length,
              nearestExpiryMonth: nearest?.month ?? null,
              nearestExpiryYear: nearest?.year ?? null,
              status: getProductStatus(product.totalStock, productBatches),
              batches: activeBatches,
              hasExpiringBatch: activeBatches.some(
                (batch) =>
                  batch.quantity > 0 && isBatchExpiringWithinDays(batch, EXPIRING_WITHIN_DAYS)
              ),
              isLowStock: product.totalStock > 0 && product.totalStock <= LOW_STOCK_THRESHOLD
            } satisfies InventoryRow;
          });

        const typeNames: Record<number, string> = {};
        for (const row of enrichedRows) {
          typeNames[row.product.productInventoryId] = row.product.productTypeNameAr;
        }

        this.rows.set(enrichedRows);
        this.productTypeNames.set(typeNames);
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

  productTypeName(row: InventoryRow): string {
    return this.productTypeNames()[row.product.productInventoryId] ?? row.product.productTypeNameAr;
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
