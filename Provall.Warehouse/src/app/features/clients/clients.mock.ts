export interface MockClient {
  id: number;
  name: string;
  phone: string;
  address: string;
}

export const MOCK_CLIENTS: MockClient[] = [
  { id: 1, name: 'Al Noor Pharmacy', phone: '+20 100 111 2222', address: 'Cairo' },
  { id: 2, name: 'City Vet Clinic', phone: '+20 101 333 4444', address: 'Giza' },
  { id: 3, name: 'Green Farms Co.', phone: '+20 102 555 6666', address: 'Alexandria' }
];
