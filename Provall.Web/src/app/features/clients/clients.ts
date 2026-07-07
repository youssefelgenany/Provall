import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslatePipe } from '@ngx-translate/core';
import { finalize } from 'rxjs';

import { SnackbarService } from '../../core/services/snackbar.service';
import { LanguageService } from '../../core/services/language.service';
import { AuthService } from '../../core/services/auth.service';
import { ProvallNumericTextPipe } from '../../shared/pipes/provall-numeric-text.pipe';
import { ClientViewDialog } from './components/client-view-dialog/client-view-dialog';
import {
  ClientCreateDialog,
  ClientCreateDialogData,
  ClientCreateDialogResult
} from '../orders/components/client-create-dialog/client-create-dialog';
import { Client, ClientViewDialogData } from './models/clients.models';
import { PdfExportLanguage } from './models/pdf-export.models';
import { ClientsExportService } from './services/clients-export.service';
import { ClientsService } from './services/clients.service';
import { matchesClientSearch } from './utils/clients-api.util';
import { formatCurrency } from './utils/currency-format.util';

@Component({
  selector: 'app-clients',
  imports: [
    FormsModule,
    MatButtonModule,
    MatDialogModule,
    MatIconModule,
    MatMenuModule,
    MatProgressBarModule,
    MatTooltipModule,
    TranslatePipe,
    ProvallNumericTextPipe
  ],
  templateUrl: './clients.html',
  styleUrl: './clients.scss'
})
export class Clients implements OnInit {
  private readonly clientsService = inject(ClientsService);
  private readonly clientsExportService = inject(ClientsExportService);
  private readonly authService = inject(AuthService);
  private readonly dialog = inject(MatDialog);
  private readonly snackbar = inject(SnackbarService);
  private readonly languageService = inject(LanguageService);

  protected readonly loading = signal(true);
  protected readonly exporting = signal(false);
  protected readonly loadError = signal(false);
  protected readonly clients = signal<Client[]>([]);
  protected readonly searchQuery = signal('');
  protected readonly currentLanguage = this.languageService.currentLanguage;

  protected readonly filteredClients = computed(() => {
    const query = this.searchQuery();

    return this.clients()
      .filter((client) => matchesClientSearch(client, query))
      .sort((a, b) => a.clientNameEn.localeCompare(b.clientNameEn));
  });

  protected readonly isSimplifiedView = computed(() => this.authService.isWarehouseManager());

  ngOnInit(): void {
    this.loadData();
  }

  formatMoney(amount: number): string {
    return formatCurrency(amount, this.currentLanguage());
  }

  onSearchInput(value: string): void {
    this.searchQuery.set(value);
  }

  isAdmin(): boolean {
    return this.authService.isAdmin();
  }

  openCreateClient(): void {
    const dialogRef = this.dialog.open<ClientCreateDialog, ClientCreateDialogData, ClientCreateDialogResult>(
      ClientCreateDialog,
      {
        width: '560px',
        maxWidth: '95vw',
        autoFocus: false,
        panelClass: 'provall-form-dialog-panel',
        data: { mode: 'create', context: 'clients' }
      }
    );

    dialogRef.afterClosed().subscribe((result) => {
      if (!result?.saved) {
        return;
      }

      this.snackbar.showSuccess(
        result.created ? 'CLIENTS.SUCCESS.CREATED' : 'CLIENTS.SUCCESS.UPDATED'
      );
      this.loadData();
    });
  }

  openEditClient(client: Client): void {
    const dialogRef = this.dialog.open<ClientCreateDialog, ClientCreateDialogData, ClientCreateDialogResult>(
      ClientCreateDialog,
      {
        width: '560px',
        maxWidth: '95vw',
        autoFocus: false,
        panelClass: 'provall-form-dialog-panel',
        data: { mode: 'edit', context: 'clients', client }
      }
    );

    dialogRef.afterClosed().subscribe((result) => {
      if (!result?.saved) {
        return;
      }

      this.snackbar.showSuccess('CLIENTS.SUCCESS.UPDATED');
      this.loadData();
    });
  }

  viewClient(client: Client): void {
    this.dialog.open<ClientViewDialog, ClientViewDialogData>(ClientViewDialog, {
      width: '1150px',
      maxWidth: '96vw',
      maxHeight: '92vh',
      autoFocus: false,
      panelClass: ['provall-form-dialog-panel', 'client-profile-dialog-panel'],
      data: { clientId: client.clientId, client }
    });
  }

  exportClientsPdf(language: PdfExportLanguage): void {
    if (this.exporting()) {
      return;
    }

    this.exporting.set(true);

    this.clientsExportService
      .exportAllClientsFiltered((client) => matchesClientSearch(client, this.searchQuery()), language)
      .pipe(finalize(() => this.exporting.set(false)))
      .subscribe({
        error: () => {
          this.snackbar.show('CLIENTS.ACTIONS.EXPORT_ERROR', undefined, {
            duration: 4000,
            withCloseAction: true
          });
        }
      });
  }

  loadData(): void {
    this.loading.set(true);
    this.loadError.set(false);

    this.clientsService
      .getClients()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (rows) => this.clients.set(rows),
        error: () => this.loadError.set(true)
      });
  }
}
