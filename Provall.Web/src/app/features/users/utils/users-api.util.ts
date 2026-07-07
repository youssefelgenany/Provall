import { AppUser } from '../models/users.models';

function readValue<T>(source: Record<string, unknown>, ...keys: string[]): T | undefined {
  for (const key of keys) {
    if (key in source) {
      return source[key] as T;
    }
  }

  return undefined;
}

function toNumber(value: unknown): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function normalizeUser(source: unknown): AppUser {
  const row = (source ?? {}) as Record<string, unknown>;

  return {
    userId: toNumber(readValue(row, 'userId', 'UserId')),
    username: String(readValue(row, 'username', 'Username') ?? ''),
    email: readValue<string | null>(row, 'email', 'Email') ?? null,
    role: String(readValue(row, 'role', 'Role') ?? ''),
    isActive: Boolean(readValue(row, 'isActive', 'IsActive') ?? true),
    createdByUserName: readValue<string | null>(row, 'createdByUserName', 'CreatedByUserName') ?? null,
    createdAt: String(readValue(row, 'createdAt', 'CreatedAt') ?? ''),
    lastLoginAt: readValue<string | null>(row, 'lastLoginAt', 'LastLoginAt') ?? null
  };
}

export function matchesUserSearch(user: AppUser, query: string): boolean {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return true;
  }

  return (
    user.username.toLowerCase().includes(normalized) ||
    (user.email?.toLowerCase().includes(normalized) ?? false)
  );
}

export function userRoleKey(role: string): string {
  return `USERS.ROLES.${role.toUpperCase()}`;
}
