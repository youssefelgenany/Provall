export interface UserProfile {
  userId: number;
  email: string | null;
  role: string;
  displayName: string;
  lastLoginAt?: string | null;
}
