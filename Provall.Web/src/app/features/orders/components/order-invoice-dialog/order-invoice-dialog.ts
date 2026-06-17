import { Component, inject, viewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';

import { FormDialogShell } from '../../../../shared/components/form-dialog/form-dialog-shell';
import { OrderInvoiceDialogData } from '../../models/orders.models';
import { OrderInvoice } from '../order-invoice/order-invoice';

@Component({
  selector: 'app-order-invoice-dialog',
  imports: [MatButtonModule, MatIconModule, TranslatePipe, FormDialogShell, OrderInvoice],
  templateUrl: './order-invoice-dialog.html',
  styleUrl: './order-invoice-dialog.scss'
})
export class OrderInvoiceDialog {
  private readonly dialogRef = inject(MatDialogRef<OrderInvoiceDialog>);
  protected readonly data = inject<OrderInvoiceDialogData>(MAT_DIALOG_DATA);

  private readonly invoice = viewChild(OrderInvoice);

  protected readonly order = this.data.order;

  close(): void {
    this.dialogRef.close();
  }

  print(): void {
    this.invoice()?.print();
  }
}
