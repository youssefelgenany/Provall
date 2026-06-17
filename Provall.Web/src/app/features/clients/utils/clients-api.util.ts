import { Client } from '../models/clients.models';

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

export function normalizeClient(raw: unknown): Client {
  const source = (raw ?? {}) as LooseRecord;
  const clientNameEn = String(readValue(source, 'clientNameEn', 'ClientNameEn') ?? '');
  const clientNameAr = String(readValue(source, 'clientNameAr', 'ClientNameAr') ?? '');
  const legacyName = String(readValue(source, 'clientName', 'ClientName') ?? '');

  return {
    clientId: toNumber(readValue(source, 'clientId', 'ClientId')),
    clientNameEn: clientNameEn || legacyName,
    clientNameAr: clientNameAr || legacyName,
    clientName:
      legacyName ||
      (clientNameEn || clientNameAr ? `${clientNameEn} - ${clientNameAr}` : ''),
    phoneNumber: readValue<string | null>(source, 'phoneNumber', 'PhoneNumber') ?? null,
    address: readValue<string | null>(source, 'address', 'Address') ?? null,
    openingBalance: toNumber(readValue(source, 'openingBalance', 'OpeningBalance')),
    yearlySales: toNumber(readValue(source, 'yearlySales', 'YearlySales')),
    yearlyRefunds: toNumber(readValue(source, 'yearlyRefunds', 'YearlyRefunds')),
    netProfit: toNumber(readValue(source, 'netProfit', 'NetProfit')),
    totalPaid: toNumber(readValue(source, 'totalPaid', 'TotalPaid')),
    currentDebt: toNumber(readValue(source, 'currentDebt', 'CurrentDebt')),
    currentBalance: toNumber(readValue(source, 'currentBalance', 'CurrentBalance')),
    createdAt: String(readValue(source, 'createdAt', 'CreatedAt') ?? '')
  };
}

export function formatClientLabel(client: Pick<Client, 'clientNameEn' | 'clientNameAr' | 'clientName'>): string {
  const en = client.clientNameEn?.trim() || '—';
  const ar = client.clientNameAr?.trim() || '—';
  return client.clientName?.trim() || `${en} - ${ar}`;
}

export function matchesClientSearch(client: Client, query: string): boolean {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return true;
  }

  const idMatch = String(client.clientId).includes(normalized);
  const enMatch = client.clientNameEn.toLowerCase().includes(normalized);
  const arMatch = client.clientNameAr.toLowerCase().includes(normalized);
  const phoneMatch = (client.phoneNumber ?? '').toLowerCase().includes(normalized);
  const legacyMatch = client.clientName.toLowerCase().includes(normalized);

  return idMatch || enMatch || arMatch || phoneMatch || legacyMatch;
}
