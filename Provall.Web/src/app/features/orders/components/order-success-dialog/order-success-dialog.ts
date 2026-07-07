import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';

import { OrderSuccessDialogData, OrderSuccessDialogResult } from '../../models/orders.models';

@Component({
  selector: 'app-order-success-dialog',
  imports: [MatButtonModule, MatIconModule, TranslatePipe],
  template: `
    <div class="order-success">
      <div class="order-success__icon-wrap">
        <mat-icon fontSet="material-symbols-outlined">check_circle</mat-icon>
      </div>
      <h2 class="order-success__title">{{ 'ORDERS.SUCCESS.CREATED' | translate }}</h2>
      <p class="order-success__subtitle">{{ data.order.orderNumber }}</p>
      <div class="order-success__actions">
        <button type="button" mat-stroked-button (click)="close()">{{ 'ORDERS.SUCCESS.CLOSE' | translate }}</button>
        <button type="button" mat-stroked-button (click)="printOnlineInvoice()">
          <mat-icon fontSet="material-symbols-outlined">print</mat-icon>
          {{ 'ORDERS.INVOICE.PRINT_ONLINE_INVOICE' | translate }}
        </button>
        <button type="button" mat-stroked-button (click)="printWarehouseInvoice()">
          <mat-icon fontSet="material-symbols-outlined">print</mat-icon>
          {{ 'ORDERS.INVOICE.PRINT_WAREHOUSE_INVOICE' | translate }}
        </button>
        <button type="button" mat-stroked-button (click)="printOnlineReceipt()">
          <mat-icon fontSet="material-symbols-outlined">print</mat-icon>
          {{ 'ORDERS.INVOICE.PRINT_ONLINE_RECEIPT' | translate }}
        </button>
        <button type="button" mat-flat-button color="primary" (click)="printWarehouseReceipt()">
          <mat-icon fontSet="material-symbols-outlined">print</mat-icon>
          {{ 'ORDERS.INVOICE.PRINT_WAREHOUSE_RECEIPT' | translate }}
        </button>
      </div>
    </div>
  `,
  styles: `
    .order-success {
      padding: 1.75rem;
      text-align: center;
      max-width: 560px;
    }

    .order-success__icon-wrap mat-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
      color: #166534;
    }

    .order-success__title {
      margin: 0.75rem 0 0.25rem;
      font-size: 1.125rem;
      font-weight: 700;
      color: var(--provall-primary);
    }

    .order-success__subtitle {
      margin: 0 0 1.25rem;
      color: var(--provall-text-muted);
      font-size: var(--provall-font-nav);
    }

    .order-success__actions {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.5rem;
      justify-items: stretch;
    }

    .order-success__actions button:first-child {
      grid-column: 1 / -1;
    }
  `
})
export class OrderSuccessDialog {
  private readonly dialogRef = inject(MatDialogRef<OrderSuccessDialog, OrderSuccessDialogResult>);
  protected readonly data = inject<OrderSuccessDialogData>(MAT_DIALOG_DATA);

  close(): void {
    this.dialogRef.close({ action: 'close' });
  }

  printOnlineInvoice(): void {
    this.dialogRef.close({ action: 'print-online-invoice' });
  }

  printWarehouseInvoice(): void {
    this.dialogRef.close({ action: 'print-warehouse-invoice' });
  }

  printOnlineReceipt(): void {
    this.dialogRef.close({ action: 'print-online-receipt' });
  }

  printWarehouseReceipt(): void {
    this.dialogRef.close({ action: 'print-warehouse-receipt' });
  }
}
