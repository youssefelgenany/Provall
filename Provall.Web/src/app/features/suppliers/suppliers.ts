import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { finalize } from 'rxjs';

import { LanguageService } from '../../core/services/language.service';
import { ProvallNumericTextPipe } from '../../shared/pipes/provall-numeric-text.pipe';
import { PdfExportLanguage } from '../clients/models/pdf-export.models';
import { formatCurrency } from '../clients/utils/currency-format.util';
import { SupplierViewDialog } from './components/supplier-view-dialog/supplier-view-dialog';
import { Supplier, SupplierViewDialogData } from './models/suppliers.models';
import { SuppliersExportService } from './services/suppliers-export.service';
import { SuppliersService } from './services/suppliers.service';
import { matchesSupplierSearch, supplierDisplayName } from './utils/suppliers-api.util';

@Component({
  selector: 'app-suppliers',
  imports: [
    FormsModule,
    MatButtonModule,
    MatDialogModule,
    MatIconModule,
    MatMenuModule,
    MatProgressBarModule,
    MatSnackBarModule,
    MatTooltipModule,
    TranslatePipe,
    ProvallNumericTextPipe
  ],
  templateUrl: './suppliers.html',
  styleUrl: './suppliers.scss'
})
export class Suppliers implements OnInit {
  private readonly suppliersService = inject(SuppliersService);
  private readonly suppliersExport = inject(SuppliersExportService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);
  private readonly translate = inject(TranslateService);
  private readonly languageService = inject(LanguageService);

  protected readonly loading = signal(true);
  protected readonly exporting = signal(false);
  protected readonly loadError = signal(false);
  protected readonly suppliers = signal<Supplier[]>([]);
  protected readonly searchQuery = signal('');
  protected readonly currentLanguage = this.languageService.currentLanguage;

  protected readonly filteredSuppliers = computed(() => {
    const query = this.searchQuery();

    return this.suppliers()
      .filter((supplier) => matchesSupplierSearch(supplier, query))
      .sort((a, b) => a.supplierNameEn.localeCompare(b.supplierNameEn));
  });

  ngOnInit(): void {
    this.loadData();
  }

  formatMoney(amount: number): string {
    return formatCurrency(amount, this.currentLanguage());
  }

  displayName(supplier: Supplier): string {
    return supplierDisplayName(supplier, this.currentLanguage());
  }

  onSearchInput(value: string): void {
    this.searchQuery.set(value);
  }

  viewSupplier(supplier: Supplier): void {
    this.dialog.open<SupplierViewDialog, SupplierViewDialogData>(SupplierViewDialog, {
      width: '1150px',
      maxWidth: '96vw',
      maxHeight: '92vh',
      autoFocus: false,
      panelClass: ['provall-form-dialog-panel', 'supplier-profile-dialog-panel'],
      data: { supplierId: supplier.supplierId, supplier }
    });
  }

  exportSuppliersPdf(language: PdfExportLanguage): void {
    if (this.exporting() || this.filteredSuppliers().length === 0) {
      return;
    }

    this.exporting.set(true);

    this.suppliersExport
      .exportSuppliersList(this.filteredSuppliers(), language)
      .pipe(finalize(() => this.exporting.set(false)))
      .subscribe({
        error: () => {
          this.snackBar.open(this.translate.instant('SUPPLIERS.ACTIONS.EXPORT_ERROR'), 'Close', {
            duration: 4000
          });
        }
      });
  }

  loadData(): void {
    this.loading.set(true);
    this.loadError.set(false);

    this.suppliersService
      .getSuppliers()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (rows) => this.suppliers.set(rows),
        error: () => this.loadError.set(true)
      });
  }
}
