import { ProvallNumberPipe } from '../../../../shared/pipes/provall-number.pipe';
import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatOptionModule } from '@angular/material/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatRadioModule } from '@angular/material/radio';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { finalize } from 'rxjs';

import { LanguageService } from '../../../../core/services/language.service';
import { FormDialogShell } from '../../../../shared/components/form-dialog/form-dialog-shell';
import { OrderDetail } from '../../models/orders.models';
import {
  CreateRefundRequest,
  OrderRefundDialogData,
  OrderRefundDialogResult,
  Refund,
  RefundMethod,
  RefundType
} from '../../models/refunds.models';
import { RefundsService } from '../../services/refunds.service';
import { formatClientLabel } from '../../utils/orders-api.util';
import { formatProductLabel, orderStatusClass, orderStatusKey } from '../../utils/order-status.util';
import { paymentMethodKey, paymentStatusKey } from '../../utils/payment-status.util';
import { computeRefundedQuantityByDetail } from '../../utils/refunds-api.util';

interface RefundLineState {
  detail: OrderDetail;
  alreadyRefunded: number;
  remaining: number;
  refundQuantity: number;
}

@Component({
  selector: 'app-order-refund-dialog',
  imports: [
    ProvallNumberPipe,
    ReactiveFormsModule,
    MatButtonModule,
    MatIconModule,
    MatOptionModule,
    MatProgressSpinnerModule,
    MatRadioModule,
    MatSnackBarModule,
    TranslatePipe,
    FormDialogShell
  ],
  templateUrl: './order-refund-dialog.html',
  styleUrl: './order-refund-dialog.scss'
})
export class OrderRefundDialog implements OnInit {
  private readonly dialogRef = inject(MatDialogRef<OrderRefundDialog, OrderRefundDialogResult>);
  private readonly refundsService = inject(RefundsService);
  private readonly fb = inject(FormBuilder);
  private readonly translate = inject(TranslateService);
  private readonly snackBar = inject(MatSnackBar);
  private readonly destroyRef = inject(DestroyRef);
  private readonly languageService = inject(LanguageService);
  protected readonly data = inject<OrderRefundDialogData>(MAT_DIALOG_DATA);

  protected readonly RefundType = RefundType;
  protected readonly RefundMethod = RefundMethod;
  protected readonly order = this.data.order;
  protected readonly loadingRefunds = signal(true);
  protected readonly submitting = signal(false);
  protected readonly existingRefunds = signal<Refund[]>([]);
  protected readonly lines = signal<RefundLineState[]>([]);
  protected readonly currentLanguage = this.languageService.currentLanguage;

  protected readonly form = this.fb.nonNullable.group({
    refundType: [RefundType.Full, Validators.required],
    refundMethod: [RefundMethod.AccountAdjustment, Validators.required],
    reason: ['', Validators.required]
  });

  protected readonly grandTotal = computed(() => this.order.totalAmount);

  ngOnInit(): void {
    this.refundsService
      .getByOrder(this.order.orderId)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.loadingRefunds.set(false))
      )
      .subscribe({
        next: (refunds) => {
          this.existingRefunds.set(refunds);
          this.initializeLines(refunds);
        },
        error: () => {
          this.initializeLines([]);
        }
      });

    this.form.controls.refundType.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((type) => {
        if (type === RefundType.Full) {
          this.setFullRefundQuantities();
        }
      });
  }

  clientDisplay(): string {
    return formatClientLabel({
      clientId: this.order.clientId,
      clientNameEn: this.order.clientNameEn,
      clientNameAr: this.order.clientNameAr,
      clientName: this.order.clientName
    });
  }

  productLabel(line: OrderDetail): string {
    return formatProductLabel(line.productNameEn, line.productNameAr);
  }

  statusKey(): string {
    return orderStatusKey(this.order.status);
  }

  statusClass(): string {
    return orderStatusClass(this.order.status);
  }

  paymentStatusLabel(): string {
    return paymentStatusKey(this.order.paymentStatus);
  }

  paymentMethodLabel(): string {
    return paymentMethodKey(this.order.paymentMethod);
  }

  formatDate(value: string): string {
    return new Date(value).toLocaleDateString(
      this.currentLanguage() === 'ar' ? 'ar-EG' : 'en-US',
      { year: 'numeric', month: 'short', day: 'numeric' }
    );
  }

  onQuantityChange(orderDetailId: number, value: string): void {
    const parsed = Number(value);
    const quantity = Number.isFinite(parsed) ? Math.max(0, parsed) : 0;

    this.lines.update((rows) =>
      rows.map((row) => {
        if (row.detail.orderDetailId !== orderDetailId) {
          return row;
        }

        return {
          ...row,
          refundQuantity: Math.min(quantity, row.remaining)
        };
      })
    );
  }

  submit(): void {
    if (this.form.invalid || this.submitting()) {
      this.form.markAllAsTouched();
      return;
    }

    const items = this.buildRefundItems();
    if (items.length === 0) {
      return;
    }

    const payload: CreateRefundRequest = {
      orderId: this.order.orderId,
      refundMethod: this.form.controls.refundMethod.value,
      notes: this.form.controls.reason.value.trim(),
      items
    };

    this.submitting.set(true);
    this.refundsService.createRefund(payload).subscribe({
      next: (refund) => {
        this.dialogRef.close({ refunded: true, refund });
      },
      error: (error: unknown) => {
        this.submitting.set(false);
        const message =
          error instanceof Error
            ? error.message
            : this.translate.instant('ORDERS.REFUND.ERRORS.REQUEST_FAILED');
        this.snackBar.open(message, undefined, { duration: 5000 });
      }
    });
  }

  close(): void {
    this.dialogRef.close({ refunded: false });
  }

  canSubmit(): boolean {
    if (this.form.invalid || this.loadingRefunds() || this.submitting()) {
      return false;
    }

    return this.buildRefundItems().length > 0;
  }

  private initializeLines(refunds: Refund[]): void {
    const refundedByDetail = computeRefundedQuantityByDetail(refunds);

    const rows = this.order.details.map((detail) => {
      const alreadyRefunded = refundedByDetail.get(detail.orderDetailId) ?? 0;
      const remaining = Math.max(0, detail.quantity - alreadyRefunded);

      return {
        detail,
        alreadyRefunded,
        remaining,
        refundQuantity: remaining
      };
    });

    this.lines.set(rows);
    this.setFullRefundQuantities();
  }

  private setFullRefundQuantities(): void {
    this.lines.update((rows) =>
      rows.map((row) => ({
        ...row,
        refundQuantity: row.remaining
      }))
    );
  }

  private buildRefundItems(): CreateRefundRequest['items'] {
    const refundType = this.form.controls.refundType.value;

    if (refundType === RefundType.Full) {
      return this.lines()
        .filter((row) => row.remaining > 0)
        .map((row) => ({
          orderDetailId: row.detail.orderDetailId,
          quantity: row.remaining
        }));
    }

    return this.lines()
      .filter((row) => row.refundQuantity > 0)
      .map((row) => ({
        orderDetailId: row.detail.orderDetailId,
        quantity: row.refundQuantity
      }));
  }
}
