import { DatePipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatOptionModule } from '@angular/material/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { finalize } from 'rxjs/operators';

import { ProvallDatePicker } from '../../shared/components/form-dialog/provall-date-picker';
import {
  AUDIT_ACTION_TYPES,
  AUDIT_ENTITY_TYPES,
  ActivityLogDetailDialogData,
  AuditLogListItem
} from './models/activity-log.models';
import { ActivityLogDetailDialog } from './components/activity-log-detail-dialog/activity-log-detail-dialog';
import { ActivityLogService } from './services/activity-log.service';
import { auditActionTypeKey, auditEntityTypeKey } from './utils/activity-log-api.util';

@Component({
  selector: 'app-activity-log',
  imports: [
    DatePipe,
    FormsModule,
    MatButtonModule,
    MatDialogModule,
    MatIconModule,
    MatOptionModule,
    MatProgressBarModule,
    MatSelectModule,
    MatSnackBarModule,
    ProvallDatePicker,
    TranslatePipe
  ],
  templateUrl: './activity-log.html',
  styleUrl: './activity-log.scss'
})
export class ActivityLog implements OnInit {
  private readonly activityLogService = inject(ActivityLogService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);
  private readonly translate = inject(TranslateService);

  protected readonly loading = signal(false);
  protected readonly loadError = signal(false);
  protected readonly logs = signal<AuditLogListItem[]>([]);

  protected readonly searchQuery = signal('');
  protected readonly dateFrom = signal('');
  protected readonly dateTo = signal('');
  protected readonly entityTypeFilter = signal<string>('ALL');
  protected readonly actionTypeFilter = signal<string>('ALL');

  protected readonly entityTypes = AUDIT_ENTITY_TYPES;
  protected readonly actionTypes = AUDIT_ACTION_TYPES;

  ngOnInit(): void {
    this.loadLogs();
  }

  actionLabel(actionType: string): string {
    return auditActionTypeKey(actionType);
  }

  entityLabel(entityType: string): string {
    return auditEntityTypeKey(entityType);
  }

  hasActiveFilters(): boolean {
    return (
      !!this.searchQuery().trim() ||
      !!this.dateFrom() ||
      !!this.dateTo() ||
      this.entityTypeFilter() !== 'ALL' ||
      this.actionTypeFilter() !== 'ALL'
    );
  }

  onSearchInput(value: string): void {
    this.searchQuery.set(value);
    this.reloadLogs();
  }

  onDateFromChange(value: string): void {
    this.dateFrom.set(value);
    this.reloadLogs();
  }

  onDateToChange(value: string): void {
    this.dateTo.set(value);
    this.reloadLogs();
  }

  onEntityTypeChange(value: string): void {
    this.entityTypeFilter.set(value);
    this.reloadLogs();
  }

  onActionTypeChange(value: string): void {
    this.actionTypeFilter.set(value);
    this.reloadLogs();
  }

  resetFilters(): void {
    this.searchQuery.set('');
    this.dateFrom.set('');
    this.dateTo.set('');
    this.entityTypeFilter.set('ALL');
    this.actionTypeFilter.set('ALL');
    this.reloadLogs();
  }

  openDetail(log: AuditLogListItem): void {
    this.dialog.open(ActivityLogDetailDialog, {
      width: '760px',
      maxWidth: '95vw',
      maxHeight: '92vh',
      autoFocus: false,
      panelClass: 'provall-form-dialog-panel',
      data: { auditLogId: log.auditLogId } satisfies ActivityLogDetailDialogData
    });
  }

  private loadLogs(): void {
    this.loading.set(true);
    this.loadError.set(false);

    this.activityLogService
      .getAuditLogs(this.buildFilter())
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (logs) => this.logs.set(logs),
        error: () => this.loadError.set(true)
      });
  }

  private reloadLogs(): void {
    this.activityLogService.getAuditLogs(this.buildFilter()).subscribe({
      next: (logs) => this.logs.set(logs),
      error: () => {
        this.snackBar.open(this.translate.instant('ACTIVITY_LOG.ERRORS.LOAD_FAILED'), 'Close', {
          duration: 4000
        });
      }
    });
  }

  private buildFilter() {
    return {
      search: this.searchQuery() || undefined,
      fromDate: this.dateFrom() || undefined,
      toDate: this.dateTo() || undefined,
      entityType: this.entityTypeFilter() === 'ALL' ? undefined : this.entityTypeFilter(),
      actionType: this.actionTypeFilter() === 'ALL' ? undefined : this.actionTypeFilter()
    };
  }
}
