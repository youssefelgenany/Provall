import { AppRole } from '../constants/app-roles';

export interface User {
  userId: number;
  email: string | null;
  role: AppRole | string;
  displayName?: string;
  lastLoginAt?: string | null;
}
