import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { finalize } from 'rxjs';

import { resolveLocalizedApiErrorMessage } from '../../../../core/utils/api-error.util';
import { FormDialogShell } from '../../../../shared/components/form-dialog/form-dialog-shell';
import {
  TreasuryFormDialogResult,
  TreasuryWithdrawalDialogData
} from '../../models/treasury.models';
import { TreasuryService } from '../../services/treasury.service';

@Component({
  selector: 'app-treasury-withdrawal-dialog',
  imports: [
    FormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressSpinnerModule,
    TranslatePipe,
    FormDialogShell
  ],
  templateUrl: './treasury-withdrawal-dialog.html',
  styleUrl: './treasury-withdrawal-dialog.scss'
})
export class TreasuryWithdrawalDialog {
  private readonly dialogRef = inject(MatDialogRef<TreasuryWithdrawalDialog, TreasuryFormDialogResult>);
  private readonly treasuryService = inject(TreasuryService);
  private readonly translate = inject(TranslateService);
  protected readonly data = inject<TreasuryWithdrawalDialogData>(MAT_DIALOG_DATA);

  protected readonly amount = signal<number | null>(null);
  protected readonly transactionDate = signal(new Date().toISOString().slice(0, 10));
  protected readonly reason = signal('');
  protected readonly notes = signal('');
  protected readonly submitting = signal(false);
  protected readonly errorMessage = signal('');
  protected readonly formSubmitted = signal(false);
  protected readonly amountError = signal<string | null>(null);
  protected readonly dateError = signal<string | null>(null);
  protected readonly reasonError = signal<string | null>(null);

  close(): void {
    this.dialogRef.close({ saved: false });
  }

  submit(): void {
    if (this.submitting() || !this.validateForm()) {
      return;
    }

    const amount = this.amount()!;

    if (amount > this.data.currentBalance) {
      this.amountError.set(this.translate.instant('TREASURY.FORM.ERRORS.AMOUNT_EXCEEDS_BALANCE'));
      return;
    }

    this.submitting.set(true);
    this.errorMessage.set('');

    this.treasuryService
      .createWithdrawal({
        amount,
        transactionDate: this.transactionDate(),
        reason: this.reason().trim(),
        notes: this.notes().trim() || undefined
      })
      .pipe(finalize(() => this.submitting.set(false)))
      .subscribe({
        next: () => this.dialogRef.close({ saved: true }),
        error: (error: Error) =>
          this.errorMessage.set(
            resolveLocalizedApiErrorMessage(error, this.translate, 'COMMON.ERRORS.REQUEST_FAILED')
          )
      });
  }

  private validateForm(): boolean {
    this.formSubmitted.set(true);

    let valid = true;
    const amount = this.amount();

    if (amount == null) {
      this.amountError.set(this.translate.instant('TREASURY.FORM.ERRORS.AMOUNT_REQUIRED'));
      valid = false;
    } else if (amount <= 0) {
      this.amountError.set(this.translate.instant('TREASURY.FORM.ERRORS.AMOUNT_MIN'));
      valid = false;
    } else {
      this.amountError.set(null);
    }

    if (!this.transactionDate().trim()) {
      this.dateError.set(this.translate.instant('TREASURY.FORM.ERRORS.DATE_REQUIRED'));
      valid = false;
    } else {
      this.dateError.set(null);
    }

    if (!this.reason().trim()) {
      this.reasonError.set(this.translate.instant('TREASURY.FORM.ERRORS.REASON_REQUIRED'));
      valid = false;
    } else {
      this.reasonError.set(null);
    }

    return valid;
  }
}
