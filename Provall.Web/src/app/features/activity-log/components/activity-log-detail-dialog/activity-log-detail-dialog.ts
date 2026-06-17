import { DatePipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslatePipe } from '@ngx-translate/core';
import { finalize } from 'rxjs/operators';

import { FormDialogShell } from '../../../../shared/components/form-dialog/form-dialog-shell';
import { ActivityLogDetailDialogData, AuditLogDetail } from '../../models/activity-log.models';
import { ActivityLogService } from '../../services/activity-log.service';
import { auditActionTypeKey, auditEntityTypeKey } from '../../utils/activity-log-api.util';

@Component({
  selector: 'app-activity-log-detail-dialog',
  imports: [DatePipe, FormDialogShell, MatProgressSpinnerModule, TranslatePipe],
  templateUrl: './activity-log-detail-dialog.html',
  styleUrl: './activity-log-detail-dialog.scss'
})
export class ActivityLogDetailDialog implements OnInit {
  private readonly activityLogService = inject(ActivityLogService);
  private readonly dialogRef = inject(MatDialogRef<ActivityLogDetailDialog>);
  private readonly data = inject<ActivityLogDetailDialogData>(MAT_DIALOG_DATA);

  protected readonly loading = signal(true);
  protected readonly loadError = signal(false);
  protected readonly detail = signal<AuditLogDetail | null>(null);

  ngOnInit(): void {
    this.activityLogService
      .getAuditLog(this.data.auditLogId)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (detail) => this.detail.set(detail),
        error: () => this.loadError.set(true)
      });
  }

  actionLabel(actionType: string): string {
    return auditActionTypeKey(actionType);
  }

  entityLabel(entityType: string): string {
    return auditEntityTypeKey(entityType);
  }

  displayValue(value?: string | null): string {
    const trimmed = value?.trim();
    return trimmed ? trimmed : '—';
  }

  close(): void {
    this.dialogRef.close();
  }
}
