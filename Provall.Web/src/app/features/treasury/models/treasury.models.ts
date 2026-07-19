export type TreasuryTransactionType =
  | 'PaymentReceived'
  | 'RefundIssued'
  | 'ManualDeposit'
  | 'ManualWithdrawal'
  | 'OpeningBalance'
  | 'Adjustment'
  | 'SupplierPayment'
  | 'SupplierReturnReceived';

export interface TreasuryTransaction {
  treasuryTransactionId: number;
  transactionType: TreasuryTransactionType;
  referenceNumber: string;
  description: string;
  incomingAmount: number;
  outgoingAmount: number;
  balanceAfterTransaction: number;
  transactionDate: string;
  createdAt: string;
  createdByUserId: number;
  createdByUserName: string;
  notes?: string | null;
}

export interface TreasurySummary {
  currentBalance: number;
  todayIncome: number;
  todayExpenses: number;
  totalIncome: number;
  totalExpenses: number;
  transactionsCount: number;
  hasOpeningBalance: boolean;
}

export interface TreasuryPinStatus {
  hasPin: boolean;
}

export interface TreasuryTransactionFilter {
  dateFrom?: string;
  dateTo?: string;
  transactionType?: TreasuryTransactionType | 'ALL';
  search?: string;
}

export interface CreateTreasuryDepositRequest {
  amount: number;
  transactionDate?: string;
  description: string;
  notes?: string;
}

export interface CreateTreasuryWithdrawalRequest {
  amount: number;
  transactionDate?: string;
  reason: string;
  notes?: string;
}

export interface CreateOpeningBalanceRequest {
  amount: number;
  transactionDate?: string;
  notes?: string;
}

export interface TreasuryDepositDialogData {
  currentBalance: number;
}

export interface TreasuryWithdrawalDialogData {
  currentBalance: number;
}

export interface TreasuryOpeningBalanceDialogData {
  currentBalance: number;
}

export interface TreasuryFormDialogResult {
  saved: boolean;
}
