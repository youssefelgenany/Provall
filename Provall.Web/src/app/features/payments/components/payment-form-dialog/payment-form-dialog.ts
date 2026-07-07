import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatOptionModule } from '@angular/material/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { finalize } from 'rxjs';

import { FormDialogGrid } from '../../../../shared/components/form-dialog/form-dialog-grid';
import { FormDialogSection } from '../../../../shared/components/form-dialog/form-dialog-section';
import { FormDialogShell } from '../../../../shared/components/form-dialog/form-dialog-shell';
import { FormField } from '../../../../shared/components/form-dialog/form-field';
import { Client } from '../../../clients/models/clients.models';
import { ClientsService } from '../../../clients/services/clients.service';
import { formatCurrency } from '../../../clients/utils/currency-format.util';
import { LanguageService } from '../../../../core/services/language.service';
import { resolveLocalizedApiErrorMessage } from '../../../../core/utils/api-error.util';
import {
  PaymentFormDialogData,
  PaymentFormDialogResult,
  PaymentMethodValue
} from '../../models/payments.models';
import { PaymentsService } from '../../services/payments.service';

@Component({
  selector: 'app-payment-form-dialog',
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatIconModule,
    MatOptionModule,
    MatProgressSpinnerModule,
    MatSelectModule,
    TranslatePipe,
    FormDialogShell,
    FormDialogSection,
    FormDialogGrid,
    FormField
  ],
  templateUrl: './payment-form-dialog.html',
  styleUrl: './payment-form-dialog.scss'
})
export class PaymentFormDialog implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly dialogRef = inject(MatDialogRef<PaymentFormDialog, PaymentFormDialogResult>);
  private readonly clientsService = inject(ClientsService);
  private readonly paymentsService = inject(PaymentsService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly languageService = inject(LanguageService);
  private readonly translate = inject(TranslateService);
  protected readonly data = inject<PaymentFormDialogData>(MAT_DIALOG_DATA);

  protected readonly loadingClients = signal(true);
  protected readonly submitting = signal(false);
  protected readonly apiError = signal<string | null>(null);
  protected readonly clientSearch = signal('');
  protected readonly clients = signal<Client[]>([]);
  protected readonly formTick = signal(0);
  protected readonly currentLanguage = this.languageService.currentLanguage;

  protected readonly paymentMethods: PaymentMethodValue[] = ['Cash', 'BankTransfer'];

  protected readonly form = this.fb.nonNullable.group({
    clientId: [0, [Validators.required, Validators.min(1)]],
    amount: [null as number | null, [Validators.required, Validators.min(0.01)]],
    paymentMethod: ['' as PaymentMethodValue | '', Validators.required],
    reference: [''],
    notes: ['']
  });

  protected readonly filteredClients = computed(() => {
    const query = this.clientSearch().trim().toLowerCase();
    const list = this.clients();

    if (!query) {
      return list;
    }

    return list.filter((client) => {
      const nameEn = (client.clientNameEn ?? '').toLowerCase();
      const nameAr = (client.clientNameAr ?? '').toLowerCase();
      const phone = (client.phoneNumber ?? '').toLowerCase();
      return nameEn.includes(query) || nameAr.includes(query) || phone.includes(query);
    });
  });

  protected readonly selectedClient = computed(() => {
    this.formTick();
    const clientId = this.form.getRawValue().clientId;
    if (!clientId) {
      return null;
    }

    return this.clients().find((client) => client.clientId === clientId) ?? null;
  });

  protected readonly preview = computed(() => {
    this.formTick();
    const client = this.selectedClient();
    const amount = Number(this.form.getRawValue().amount ?? 0);
    const debt = client?.currentDebt ?? 0;
    const credit = client?.currentBalance ?? 0;

    if (!client || !Number.isFinite(amount) || amount <= 0) {
      return {
        currentDebt: debt,
        currentCredit: credit,
        paymentAmount: amount,
        remainingDebt: debt,
        creditAdded: 0,
        hasOverpay: false
      };
    }

    const appliedToDebt = Math.min(amount, debt);
    const remainingDebt = Math.max(0, debt - amount);
    const creditAdded = Math.max(0, amount - debt);

    return {
      currentDebt: debt,
      currentCredit: credit,
      paymentAmount: amount,
      remainingDebt,
      creditAdded,
      hasOverpay: creditAdded > 0,
      appliedToDebt
    };
  });

  ngOnInit(): void {
    this.loadClients();

    if (this.data.clientId) {
      this.form.patchValue({ clientId: this.data.clientId });
    }

    this.form.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.apiError.set(null);
      this.formTick.update((value) => value + 1);
    });
  }

  clientLabel(client: Client): string {
    const lang = this.currentLanguage();
    const primary = lang === 'ar' ? client.clientNameAr || client.clientNameEn : client.clientNameEn || client.clientNameAr;
    const secondary = lang === 'ar' ? client.clientNameEn : client.clientNameAr;

    if (secondary && secondary !== primary) {
      return `${primary} (${secondary})`;
    }

    return primary || '—';
  }

  formatMoney(amount: number): string {
    return formatCurrency(amount, this.currentLanguage());
  }

  onClientSelected(clientId: number): void {
    this.form.patchValue({ clientId });
    this.form.get('clientId')?.markAsTouched();
  }

  hasError(controlName: 'clientId' | 'amount' | 'paymentMethod'): boolean {
    const control = this.form.get(controlName);
    return !!control && control.invalid && (control.dirty || control.touched);
  }

  cancel(): void {
    this.dialogRef.close({ saved: false });
  }

  save(): void {
    if (this.submitting()) {
      return;
    }

    this.form.markAllAsTouched();

    if (this.form.invalid) {
      return;
    }

    const value = this.form.getRawValue();
    const amount = Number(value.amount);

    if (!value.clientId || !value.paymentMethod || !Number.isFinite(amount) || amount <= 0) {
      return;
    }

    this.submitting.set(true);
    this.apiError.set(null);

    this.paymentsService
      .createPayment({
        clientId: value.clientId,
        amount,
        paymentMethod: value.paymentMethod,
        reference: value.reference.trim() || undefined,
        notes: value.notes.trim() || undefined
      })
      .pipe(finalize(() => this.submitting.set(false)))
      .subscribe({
        next: () => this.dialogRef.close({ saved: true }),
        error: (error: Error) =>
          this.apiError.set(
            resolveLocalizedApiErrorMessage(error, this.translate, 'COMMON.ERRORS.REQUEST_FAILED')
          )
      });
  }

  private loadClients(): void {
    this.loadingClients.set(true);

    this.clientsService
      .getClients()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.loadingClients.set(false))
      )
      .subscribe({
        next: (rows) => this.clients.set(rows),
        error: () =>
          this.apiError.set(this.translate.instant('PAYMENTS.FORM.ERRORS.LOAD_CLIENTS_FAILED'))
      });
  }
}
