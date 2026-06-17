import {
  AuditFieldChange,
  AuditLogDetail,
  AuditLogFilter,
  AuditLogListItem
} from '../models/activity-log.models';

type LooseRecord = Record<string, unknown>;

function readValue<T>(source: LooseRecord, ...keys: string[]): T | undefined {
  for (const key of keys) {
    if (source[key] !== undefined && source[key] !== null) {
      return source[key] as T;
    }
  }

  return undefined;
}

function toNumber(value: unknown, fallback = 0): number {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return value;
  }

  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : fallback;
  }

  return fallback;
}

function normalizeFieldChange(raw: unknown): AuditFieldChange {
  const source = (raw ?? {}) as LooseRecord;

  return {
    field: String(readValue(source, 'field', 'Field') ?? ''),
    oldValue: readValue<string | null>(source, 'oldValue', 'OldValue') ?? null,
    newValue: readValue<string | null>(source, 'newValue', 'NewValue') ?? null
  };
}

export function normalizeAuditLogListItem(raw: unknown): AuditLogListItem {
  const source = (raw ?? {}) as LooseRecord;

  return {
    auditLogId: toNumber(readValue(source, 'auditLogId', 'AuditLogId')),
    createdAt: String(readValue(source, 'createdAt', 'CreatedAt') ?? ''),
    userId: toNumber(readValue(source, 'userId', 'UserId')),
    userName: String(readValue(source, 'userName', 'UserName') ?? ''),
    actionType: String(readValue(source, 'actionType', 'ActionType') ?? ''),
    entityType: String(readValue(source, 'entityType', 'EntityType') ?? ''),
    entityId: String(readValue(source, 'entityId', 'EntityId') ?? ''),
    description: String(readValue(source, 'description', 'Description') ?? '')
  };
}

export function normalizeAuditLogDetail(raw: unknown): AuditLogDetail {
  const source = (raw ?? {}) as LooseRecord;
  const changesRaw = readValue<unknown[]>(source, 'changes', 'Changes') ?? [];
  const base = normalizeAuditLogListItem(source);

  return {
    ...base,
    ipAddress: readValue<string | null>(source, 'ipAddress', 'IPAddress') ?? null,
    oldValues: readValue<string | null>(source, 'oldValues', 'OldValues') ?? null,
    newValues: readValue<string | null>(source, 'newValues', 'NewValues') ?? null,
    changes: changesRaw.map(normalizeFieldChange)
  };
}

export function buildAuditLogQueryParams(filter: AuditLogFilter): Record<string, string> {
  const params: Record<string, string> = {};

  if (filter.fromDate) {
    params['fromDate'] = filter.fromDate;
  }

  if (filter.toDate) {
    params['toDate'] = filter.toDate;
  }

  if (filter.userId != null) {
    params['userId'] = String(filter.userId);
  }

  if (filter.entityType?.trim()) {
    params['entityType'] = filter.entityType.trim();
  }

  if (filter.actionType?.trim()) {
    params['actionType'] = filter.actionType.trim();
  }

  if (filter.search?.trim()) {
    params['search'] = filter.search.trim();
  }

  return params;
}

export function auditActionTypeKey(actionType: string): string {
  return `ACTIVITY_LOG.ACTION_TYPES.${actionType.toUpperCase()}`;
}

export function auditEntityTypeKey(entityType: string): string {
  const normalized = entityType.replace(/\s+/g, '');
  return `ACTIVITY_LOG.ENTITY_TYPES.${normalized}`;
}
