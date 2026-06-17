import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

import { ApiResponse } from '../../../core/models/api-response.model';
import { ApiService } from '../../../core/services/api.service';
import { AuditLogDetail, AuditLogFilter, AuditLogListItem } from '../models/activity-log.models';
import {
  buildAuditLogQueryParams,
  normalizeAuditLogDetail,
  normalizeAuditLogListItem
} from '../utils/activity-log-api.util';

@Injectable({
  providedIn: 'root'
})
export class ActivityLogService {
  private readonly api = inject(ApiService);

  getAuditLogs(filter: AuditLogFilter = {}): Observable<AuditLogListItem[]> {
    const query = new URLSearchParams(buildAuditLogQueryParams(filter)).toString();
    const path = query ? `audit-logs?${query}` : 'audit-logs';

    return this.api.get<unknown[]>(path).pipe(
      map((response) => {
        const rows = this.unwrap(response);
        return Array.isArray(rows) ? rows.map(normalizeAuditLogListItem) : [];
      })
    );
  }

  getAuditLog(id: number): Observable<AuditLogDetail> {
    return this.api
      .get<unknown>(`audit-logs/${id}`)
      .pipe(map((response) => normalizeAuditLogDetail(this.unwrap(response))));
  }

  private unwrap<T>(response: ApiResponse<T>): T {
    if (!response.success || response.data == null) {
      throw new Error(response.message || 'Activity log request failed.');
    }

    return response.data;
  }
}
