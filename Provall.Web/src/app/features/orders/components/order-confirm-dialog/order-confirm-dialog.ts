import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { TranslatePipe } from '@ngx-translate/core';

import { OrderConfirmDialogData, OrderConfirmDialogResult } from '../../models/orders.models';

@Component({
  selector: 'app-order-confirm-dialog',
  imports: [MatButtonModule, TranslatePipe],
  template: `
    <div class="confirm-dialog">
      <h2 class="confirm-dialog__title">{{ data.titleKey | translate }}</h2>
      <p class="confirm-dialog__message">{{ data.messageKey | translate }}</p>
      <div class="confirm-dialog__actions">
        <button type="button" mat-stroked-button class="confirm-dialog__btn" (click)="cancel()">
          {{ data.cancelKey | translate }}
        </button>
        <button type="button" mat-flat-button color="warn" class="confirm-dialog__btn" (click)="confirm()">
          {{ data.confirmKey | translate }}
        </button>
      </div>
    </div>
  `,
  styles: `
    .confirm-dialog {
      padding: 1.5rem 1.75rem;
      max-width: 420px;
    }

    .confirm-dialog__title {
      margin: 0;
      font-size: 1.125rem;
      font-weight: 700;
      color: var(--provall-primary);
    }

    .confirm-dialog__message {
      margin: 0.75rem 0 1.25rem;
      font-size: var(--provall-font-nav);
      color: var(--provall-text-secondary);
      line-height: 1.45;
    }

    .confirm-dialog__actions {
      display: flex;
      justify-content: flex-end;
      gap: 0.5rem;
    }

    .confirm-dialog__btn {
      height: 2.25rem;
      font-size: var(--provall-font-label);
      font-weight: 600;
    }
  `
})
export class OrderConfirmDialog {
  private readonly dialogRef = inject(MatDialogRef<OrderConfirmDialog, OrderConfirmDialogResult>);
  protected readonly data = inject<OrderConfirmDialogData>(MAT_DIALOG_DATA);

  cancel(): void {
    this.dialogRef.close({ confirmed: false });
  }

  confirm(): void {
    this.dialogRef.close({ confirmed: true });
  }
}
