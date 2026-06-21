import { DatePipe } from '@angular/common';

import { Component, computed, inject, OnDestroy, OnInit, signal } from '@angular/core';

import { FormsModule } from '@angular/forms';

import { MatButtonModule } from '@angular/material/button';

import { MatNativeDateModule, MatOptionModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';

import { MatSelectModule } from '@angular/material/select';

import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { NavigationStart, Router } from '@angular/router';

import { TranslatePipe, TranslateService } from '@ngx-translate/core';

import { forkJoin } from 'rxjs';

import { filter, finalize } from 'rxjs/operators';



import { PdfExportLanguage } from '../clients/models/pdf-export.models';

import { LanguageService } from '../../core/services/language.service';

import { formatCurrency } from '../clients/utils/currency-format.util';
import { formatLocalizedNumber } from '../../shared/utils/arabic-numeric.util';

import { TreasuryDepositDialog } from './components/treasury-deposit-dialog/treasury-deposit-dialog';

import { TreasuryPinPage } from './components/treasury-pin-page/treasury-pin-page';

import { TreasuryWithdrawalDialog } from './components/treasury-withdrawal-dialog/treasury-withdrawal-dialog';

import {

  TreasuryDepositDialogData,

  TreasuryFormDialogResult,

  TreasurySummary,

  TreasuryTransaction,

  TreasuryTransactionFilter,

  TreasuryTransactionType,

  TreasuryWithdrawalDialogData

} from './models/treasury.models';

import { TreasuryService } from './services/treasury.service';

import { exportTreasuryCsv, treasuryTypeLabelKey } from './utils/treasury-api.util';

import { TreasuryStatementPrintService } from './services/treasury-statement-print.service';



interface SummaryCard {

  key: string;

  labelKey: string;

  icon: string;

  value: string;

}



@Component({

  selector: 'app-treasury',

  imports: [

    DatePipe,

    FormsModule,

    MatButtonModule,

    MatDatepickerModule,

    MatDialogModule,

    MatFormFieldModule,

    MatIconModule,

    MatInputModule,

    MatNativeDateModule,

    MatOptionModule,

    MatProgressBarModule,

    MatSelectModule,

    MatSnackBarModule,

    TranslatePipe,

    TreasuryPinPage

  ],

  templateUrl: './treasury.html',

  styleUrl: './treasury.scss'

})

export class Treasury implements OnInit, OnDestroy {

  private readonly treasuryService = inject(TreasuryService);

  private readonly dialog = inject(MatDialog);

  private readonly snackBar = inject(MatSnackBar);

  private readonly translate = inject(TranslateService);

  private readonly languageService = inject(LanguageService);

  private readonly router = inject(Router);
  private readonly treasuryPrint = inject(TreasuryStatementPrintService);



  protected readonly pinVerified = signal(false);

  protected readonly pinStatusLoading = signal(true);

  protected readonly hasPin = signal(true);

  protected readonly loading = signal(false);

  protected readonly loadError = signal(false);

  protected readonly summary = signal<TreasurySummary | null>(null);

  protected readonly transactions = signal<TreasuryTransaction[]>([]);



  protected readonly searchQuery = signal('');

  protected readonly dateFrom = signal<Date | null>(null);

  protected readonly dateTo = signal<Date | null>(null);

  protected readonly typeFilter = signal<TreasuryTransactionType | 'ALL'>('ALL');



  protected readonly currentLanguage = this.languageService.currentLanguage;

  protected readonly filteredTransactions = computed(() => this.transactions());



  protected readonly summaryCards = computed<SummaryCard[]>(() => {

    const data = this.summary();

    if (!data) {

      return [];

    }



    return [

      {

        key: 'balance',

        labelKey: 'TREASURY.SUMMARY.CURRENT_BALANCE',

        icon: 'account_balance_wallet',

        value: this.formatMoney(data.currentBalance)

      },

      {

        key: 'todayIncome',

        labelKey: 'TREASURY.SUMMARY.TODAY_INCOME',

        icon: 'trending_up',

        value: this.formatMoney(data.todayIncome)

      },

      {

        key: 'todayExpenses',

        labelKey: 'TREASURY.SUMMARY.TODAY_EXPENSES',

        icon: 'trending_down',

        value: this.formatMoney(data.todayExpenses)

      },

      {

        key: 'totalIncome',

        labelKey: 'TREASURY.SUMMARY.TOTAL_INCOME',

        icon: 'payments',

        value: this.formatMoney(data.totalIncome)

      },

      {

        key: 'totalExpenses',

        labelKey: 'TREASURY.SUMMARY.TOTAL_EXPENSES',

        icon: 'money_off',

        value: this.formatMoney(data.totalExpenses)

      },

      {

        key: 'count',

        labelKey: 'TREASURY.SUMMARY.TRANSACTIONS',

        icon: 'receipt_long',

        value: formatLocalizedNumber(data.transactionsCount, this.currentLanguage())

      }

    ];

  });



  private readonly routeLeaveSubscription = this.router.events

    .pipe(filter((event): event is NavigationStart => event instanceof NavigationStart))

    .subscribe((event) => {

      if (!event.url.startsWith('/treasury')) {

        this.clearVerificationState();

      }

    });



  ngOnInit(): void {

    this.clearVerificationState();

    this.loadPinStatus();

  }



  ngOnDestroy(): void {

    this.routeLeaveSubscription.unsubscribe();

    this.clearVerificationState();

  }



  onPinVerified(): void {

    this.pinVerified.set(true);

    this.loadPageData();

  }



  formatMoney(amount: number): string {

    return formatCurrency(amount, this.currentLanguage());

  }



  typeLabel(type: TreasuryTransactionType): string {

    return treasuryTypeLabelKey(type);

  }



  onSearchInput(value: string): void {

    this.searchQuery.set(value);

    this.reloadTransactions();

  }



  onDateFromChange(value: Date | null): void {

    this.dateFrom.set(value);

    this.reloadTransactions();

  }



  onDateToChange(value: Date | null): void {

    this.dateTo.set(value);

    this.reloadTransactions();

  }



  onTypeChange(value: TreasuryTransactionType | 'ALL'): void {

    this.typeFilter.set(value);

    this.reloadTransactions();

  }



  resetFilters(): void {

    this.searchQuery.set('');

    this.dateFrom.set(null);

    this.dateTo.set(null);

    this.typeFilter.set('ALL');

    this.reloadTransactions();

  }



  openDepositDialog(): void {

    const summary = this.summary();

    if (!summary) {

      return;

    }



    this.dialog

      .open<TreasuryDepositDialog, TreasuryDepositDialogData, TreasuryFormDialogResult>(

        TreasuryDepositDialog,

        {

          width: '520px',

          maxWidth: '95vw',

          autoFocus: false,

          panelClass: 'provall-form-dialog-panel',

          data: { currentBalance: summary.currentBalance }

        }

      )

      .afterClosed()

      .subscribe((result) => {

        if (result?.saved) {

          this.loadPageData();

        }

      });

  }



  openWithdrawalDialog(): void {

    const summary = this.summary();

    if (!summary) {

      return;

    }



    this.dialog

      .open<TreasuryWithdrawalDialog, TreasuryWithdrawalDialogData, TreasuryFormDialogResult>(

        TreasuryWithdrawalDialog,

        {

          width: '520px',

          maxWidth: '95vw',

          autoFocus: false,

          panelClass: 'provall-form-dialog-panel',

          data: { currentBalance: summary.currentBalance }

        }

      )

      .afterClosed()

      .subscribe((result) => {

        if (result?.saved) {

          this.loadPageData();

        }

      });

  }



  exportExcel(): void {

    const summary = this.summary();

    if (!summary) {

      return;

    }



    exportTreasuryCsv(this.filteredTransactions(), summary, this.currentLanguage());

  }



  exportPdf(): void {
    const summary = this.summary();
    if (!summary) {
      return;
    }
    const language: PdfExportLanguage = this.currentLanguage() === 'ar' ? 'AR' : 'EN';
    this.treasuryPrint.printStatement(summary, this.filteredTransactions(), language);
  }



  private loadPinStatus(): void {

    this.pinStatusLoading.set(true);

    this.treasuryService

      .getPinStatus()

      .pipe(finalize(() => this.pinStatusLoading.set(false)))

      .subscribe({

        next: (status) => this.hasPin.set(status.hasPin),

        error: () => this.hasPin.set(true)

      });

  }



  private loadPageData(): void {

    this.loading.set(true);

    this.loadError.set(false);



    forkJoin({

      summary: this.treasuryService.getSummary(),

      transactions: this.treasuryService.getTransactions(this.buildFilter())

    })

      .pipe(finalize(() => this.loading.set(false)))

      .subscribe({

        next: ({ summary, transactions }) => {

          this.summary.set(summary);

          this.transactions.set(transactions);

        },

        error: () => this.loadError.set(true)

      });

  }



  private reloadTransactions(): void {

    this.treasuryService.getTransactions(this.buildFilter()).subscribe({

      next: (transactions) => this.transactions.set(transactions),

      error: () => {

        this.snackBar.open(this.translate.instant('TREASURY.ERRORS.LOAD_FAILED'), 'Close', {

          duration: 4000

        });

      }

    });

  }



  private buildFilter(): TreasuryTransactionFilter {

    return {

      dateFrom: this.formatFilterDate(this.dateFrom()),

      dateTo: this.formatFilterDate(this.dateTo()),

      transactionType: this.typeFilter(),

      search: this.searchQuery() || undefined

    };

  }



  private formatFilterDate(value: Date | null): string | undefined {

    if (!value) {

      return undefined;

    }



    const year = value.getFullYear();

    const month = String(value.getMonth() + 1).padStart(2, '0');

    const day = String(value.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;

  }



  private clearVerificationState(): void {

    this.pinVerified.set(false);

    this.summary.set(null);

    this.transactions.set([]);

    this.loading.set(false);

    this.loadError.set(false);

    this.searchQuery.set('');

    this.dateFrom.set(null);

    this.dateTo.set(null);

    this.typeFilter.set('ALL');

  }

}


