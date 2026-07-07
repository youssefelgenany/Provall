export interface LoginResponse {
  userId: number;
  email: string | null;
  role: string;
  token: string;
}
