import { MANAGEABLE_ROLES } from '../../../core/constants/app-roles';

export interface AppUser {
  userId: number;
  username: string;
  email: string | null;
  role: string;
  isActive: boolean;
  createdByUserName?: string | null;
  createdAt: string;
  lastLoginAt?: string | null;
}

export interface UserSummary {
  totalUsers: number;
  activeUsers: number;
  disabledUsers: number;
  adminUsers: number;
}

export interface CreateUserPayload {
  username: string;
  email?: string | null;
  password: string;
  role: string;
  isActive: boolean;
}

export interface UpdateUserPayload {
  username: string;
  email?: string | null;
  role: string;
  isActive: boolean;
}

export interface ResetUserPasswordPayload {
  password: string;
}

export interface UserFormDialogData {
  mode: 'create' | 'edit';
  user?: AppUser;
}

export interface UserFormDialogResult {
  saved: boolean;
}

export interface ResetPasswordDialogData {
  userId: number;
  username: string;
}

export interface ResetPasswordDialogResult {
  saved: boolean;
}

export type UserStatusFilter = 'ALL' | 'ACTIVE' | 'DISABLED';
export type UserRoleFilter = 'ALL' | (typeof MANAGEABLE_ROLES)[number];
