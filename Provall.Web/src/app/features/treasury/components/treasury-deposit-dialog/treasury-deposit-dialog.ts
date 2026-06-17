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
  TreasuryDepositDialogData,
  TreasuryFormDialogResult
} from '../../models/treasury.models';
import { TreasuryService } from '../../services/treasury.service';

@Component({
  selector: 'app-treasury-deposit-dialog',
  imports: [
    FormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressSpinnerModule,
    TranslatePipe,
    FormDialogShell
  ],
  templateUrl: './treasury-deposit-dialog.html',
  styleUrl: './treasury-deposit-dialog.scss'
})
export class TreasuryDepositDialog {
  private readonly dialogRef = inject(MatDialogRef<TreasuryDepositDialog, TreasuryFormDialogResult>);
  private readonly treasuryService = inject(TreasuryService);
  protected readonly data = inject<TreasuryDepositDialogData>(MAT_DIALOG_DATA);

  protected readonly amount = signal<number | null>(null);
  protected readonly transactionDate = signal(new Date().toISOString().slice(0, 10));
  protected readonly description = signal('');
  protected readonly notes = signal('');
  protected readonly submitting = signal(false);
  protected readonly errorMessage = signal('');

  close(): void {
    this.dialogRef.close({ saved: false });
  }

  submit(): void {
    const amount = this.amount();

    if (this.submitting() || amount == null || amount <= 0 || !this.description().trim()) {
      return;
    }

    this.submitting.set(true);
    this.errorMessage.set('');

    this.treasuryService
      .createDeposit({
        amount,
        transactionDate: this.transactionDate(),
        description: this.description().trim(),
        notes: this.notes().trim() || undefined
      })
      .pipe(finalize(() => this.submitting.set(false)))
      .subscribe({
        next: () => this.dialogRef.close({ saved: true }),
        error: (error: Error) => this.errorMessage.set(error.message)
      });
  }
}
