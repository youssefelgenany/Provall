import type { Payment } from '../../clients/models/payments.models';

export type { Payment } from '../../clients/models/payments.models';

export interface PaymentSummary {
  totalPayments: number;
  todayPayments: number;
  outstandingClientDebt: number;
  paymentsCount: number;
}

export interface PaymentFilter {
  search?: string;
  paymentMethod?: string;
  dateFrom?: string;
  dateTo?: string;
}

export interface CreatePaymentRequest {
  clientId: number;
  orderId?: number | null;
  amount: number;
  paymentMethod: string;
  reference?: string;
  notes?: string;
}

export interface PaymentFormDialogData {
  clientId?: number;
}

export interface PaymentViewDialogData {
  paymentId: number;
  payment?: Payment;
}

export interface PaymentFormDialogResult {
  saved: boolean;
}

export type PaymentMethodValue = 'Cash' | 'BankTransfer';
