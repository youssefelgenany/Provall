export interface UserProfile {
  userId: number;
  email: string;
  role: string;
  displayName: string;
  lastLoginAt?: string | null;
}
