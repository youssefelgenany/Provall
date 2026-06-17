export interface MockOrder {
  id: number;
  number: string;
  client: string;
  status: 'Completed' | 'Cancelled';
  total: number;
  date: string;
}

export const MOCK_ORDERS: MockOrder[] = [
  { id: 1, number: 'ORD-1042', client: 'Al Noor Pharmacy', status: 'Completed', total: 12500, date: '2026-06-17' },
  { id: 2, number: 'ORD-1041', client: 'City Vet Clinic', status: 'Completed', total: 4800, date: '2026-06-16' },
  { id: 3, number: 'ORD-1040', client: 'Green Farms Co.', status: 'Cancelled', total: 2200, date: '2026-06-15' }
];
