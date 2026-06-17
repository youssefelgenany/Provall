export interface Payment {
  paymentId: number;
  orderId?: number | null;
  clientId: number;
  clientName: string;
  clientNameAr: string;
  clientPhone?: string | null;
  orderNumber?: string | null;
  amount: number;
  paymentStatus: string;
  remainingBalance: number;
  paymentMethod?: string | null;
  reference?: string | null;
  notes?: string | null;
  createdAt: string;
  createdByUserId: number;
  createdByUserName?: string | null;
}
