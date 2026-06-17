export interface MockSupplier {
  id: number;
  name: string;
  phone: string;
  address: string;
}

export const MOCK_SUPPLIERS: MockSupplier[] = [
  { id: 1, name: 'VetPharma Supplies', phone: '+20 100 777 8888', address: 'Cairo' },
  { id: 2, name: 'AgriSource Ltd.', phone: '+20 101 999 0000', address: 'Tanta' },
  { id: 3, name: 'Global Animal Health', phone: '+20 102 123 4567', address: 'Mansoura' }
];
