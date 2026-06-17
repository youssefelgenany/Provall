import {
  CreateOpeningBalanceRequest,
  CreateTreasuryDepositRequest,
  CreateTreasuryWithdrawalRequest,
  TreasuryPinStatus,
  TreasurySummary,
  TreasuryTransaction,
  TreasuryTransactionFilter,
  TreasuryTransactionType
} from '../models/treasury.models';

function readNumber(value: unknown, fallback = 0): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function readString(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value : fallback;
}

function readOptionalString(value: unknown): string | null | undefined {
  if (value == null) {
    return null;
  }

  return typeof value === 'string' ? value : null;
}

export function normalizeTreasuryTransaction(raw: unknown): TreasuryTransaction {
  const row = (raw ?? {}) as Record<string, unknown>;

  return {
    treasuryTransactionId: readNumber(row['treasuryTransactionId'] ?? row['TreasuryTransactionId']),
    transactionType: readString(
      row['transactionType'] ?? row['TransactionType'],
      'ManualDeposit'
    ) as TreasuryTransactionType,
    referenceNumber: readString(row['referenceNumber'] ?? row['ReferenceNumber']),
    description: readString(row['description'] ?? row['Description']),
    incomingAmount: readNumber(row['incomingAmount'] ?? row['IncomingAmount']),
    outgoingAmount: readNumber(row['outgoingAmount'] ?? row['OutgoingAmount']),
    balanceAfterTransaction: readNumber(
      row['balanceAfterTransaction'] ?? row['BalanceAfterTransaction']
    ),
    transactionDate: readString(row['transactionDate'] ?? row['TransactionDate']),
    createdAt: readString(row['createdAt'] ?? row['CreatedAt']),
    createdByUserId: readNumber(row['createdByUserId'] ?? row['CreatedByUserId']),
    createdByUserName: readString(row['createdByUserName'] ?? row['CreatedByUserName']),
    notes: readOptionalString(row['notes'] ?? row['Notes'])
  };
}

export function normalizeTreasurySummary(raw: unknown): TreasurySummary {
  const row = (raw ?? {}) as Record<string, unknown>;

  return {
    currentBalance: readNumber(row['currentBalance'] ?? row['CurrentBalance']),
    todayIncome: readNumber(row['todayIncome'] ?? row['TodayIncome']),
    todayExpenses: readNumber(row['todayExpenses'] ?? row['TodayExpenses']),
    totalIncome: readNumber(row['totalIncome'] ?? row['TotalIncome']),
    totalExpenses: readNumber(row['totalExpenses'] ?? row['TotalExpenses']),
    transactionsCount: readNumber(row['transactionsCount'] ?? row['TransactionsCount']),
    hasOpeningBalance: Boolean(row['hasOpeningBalance'] ?? row['HasOpeningBalance'])
  };
}

export function normalizeTreasuryPinStatus(raw: unknown): TreasuryPinStatus {
  const row = (raw ?? {}) as Record<string, unknown>;
  return {
    hasPin: Boolean(row['hasPin'] ?? row['HasPin'])
  };
}

export function buildTreasuryQueryParams(filter: TreasuryTransactionFilter): Record<string, string> {
  const params: Record<string, string> = {};

  if (filter.dateFrom) {
    params['dateFrom'] = filter.dateFrom;
  }

  if (filter.dateTo) {
    params['dateTo'] = filter.dateTo;
  }

  if (filter.transactionType && filter.transactionType !== 'ALL') {
    params['transactionType'] = filter.transactionType;
  }

  if (filter.search?.trim()) {
    params['search'] = filter.search.trim();
  }

  return params;
}

export function treasuryTypeLabelKey(type: TreasuryTransactionType): string {
  return `TREASURY.TYPES.${type.toUpperCase()}`;
}

export function matchesTreasurySearch(transaction: TreasuryTransaction, query: string): boolean {
  const normalized = query.trim().toLowerCase();

  if (!normalized) {
    return true;
  }

  return (
    transaction.referenceNumber.toLowerCase().includes(normalized) ||
    transaction.description.toLowerCase().includes(normalized) ||
    transaction.createdByUserName.toLowerCase().includes(normalized) ||
    (transaction.notes?.toLowerCase().includes(normalized) ?? false)
  );
}

export function toCreateDepositPayload(
  request: CreateTreasuryDepositRequest
): Record<string, unknown> {
  return {
    amount: request.amount,
    transactionDate: request.transactionDate || null,
    description: request.description,
    notes: request.notes || null
  };
}

export function toCreateWithdrawalPayload(
  request: CreateTreasuryWithdrawalRequest
): Record<string, unknown> {
  return {
    amount: request.amount,
    transactionDate: request.transactionDate || null,
    reason: request.reason,
    notes: request.notes || null
  };
}

export function toOpeningBalancePayload(
  request: CreateOpeningBalanceRequest
): Record<string, unknown> {
  return {
    amount: request.amount,
    transactionDate: request.transactionDate || null,
    notes: request.notes || null
  };
}

export function exportTreasuryCsv(
  transactions: TreasuryTransaction[],
  summary: TreasurySummary,
  language: 'en' | 'ar'
): void {
  const locale = language === 'ar' ? 'ar-EG' : 'en-US';
  const headers =
    language === 'ar'
      ? ['التاريخ', 'النوع', 'المرجع', 'الوصف', 'وارد', 'صادر', 'الرصيد', 'بواسطة']
      : ['Date', 'Type', 'Reference', 'Description', 'Incoming', 'Outgoing', 'Balance', 'Created By'];

  const rows = transactions.map((transaction) => [
    new Date(transaction.transactionDate).toLocaleDateString(locale),
    transaction.transactionType,
    transaction.referenceNumber,
    transaction.description,
    transaction.incomingAmount.toFixed(2),
    transaction.outgoingAmount.toFixed(2),
    transaction.balanceAfterTransaction.toFixed(2),
    transaction.createdByUserName
  ]);

  const totalsRow =
    language === 'ar'
      ? ['', 'الإجمالي', '', '', summary.totalIncome.toFixed(2), summary.totalExpenses.toFixed(2), summary.currentBalance.toFixed(2), '']
      : ['', 'Totals', '', '', summary.totalIncome.toFixed(2), summary.totalExpenses.toFixed(2), summary.currentBalance.toFixed(2), ''];

  const csv = [headers, ...rows, totalsRow]
    .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    .join('\n');

  const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `treasury-statement-${new Date().toISOString().slice(0, 10)}.csv`;
  anchor.click();
  URL.revokeObjectURL(url);
}
