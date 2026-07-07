export interface Client {
  clientId: number;
  clientNameEn: string;
  clientNameAr: string;
  clientName: string;
  phoneNumber?: string | null;
  address?: string | null;
  openingBalance: number;
  yearlySales: number;
  yearlyRefunds: number;
  netProfit: number;
  totalPaid: number;
  currentDebt: number;
  currentBalance: number;
  createdAt: string;
}

export interface ClientViewDialogData {
  clientId: number;
  client?: Client;
}

export interface CreateClientRequest {
  clientNameEn: string;
  clientNameAr: string;
  phoneNumber?: string | null;
  address?: string | null;
  openingBalance?: number;
}

export interface UpdateClientRequest {
  clientNameEn: string;
  clientNameAr: string;
  phoneNumber?: string | null;
  address?: string | null;
}

export interface ClientProfileData {
  client: Client;
  orders: import('../../orders/models/orders.models').Order[];
  refunds: import('../../orders/models/refunds.models').Refund[];
}
