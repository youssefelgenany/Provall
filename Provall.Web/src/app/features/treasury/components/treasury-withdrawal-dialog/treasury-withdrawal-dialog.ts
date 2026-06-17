import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslatePipe } from '@ngx-translate/core';
import { finalize } from 'rxjs';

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
  protected readonly data = inject<TreasuryWithdrawalDialogData>(MAT_DIALOG_DATA);

  protected readonly amount = signal<number | null>(null);
  protected readonly transactionDate = signal(new Date().toISOString().slice(0, 10));
  protected readonly reason = signal('');
  protected readonly notes = signal('');
  protected readonly submitting = signal(false);
  protected readonly errorMessage = signal('');

  close(): void {
    this.dialogRef.close({ saved: false });
  }

  submit(): void {
    const amount = this.amount();

    if (this.submitting() || amount == null || amount <= 0 || !this.reason().trim()) {
      return;
    }

    if (amount > this.data.currentBalance) {
      this.errorMessage.set('Withdrawal amount exceeds the current treasury balance.');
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
        error: (error: Error) => this.errorMessage.set(error.message)
      });
  }
}
