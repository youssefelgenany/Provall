import { environment } from '../../../environments/environment';

export const API_CONFIG = {
  baseUrl: environment.apiUrl
};

export const STORAGE_KEYS = {
  token: 'provall_warehouse_token',
  user: 'provall_warehouse_user',
  rememberEmail: 'provall_warehouse_remember_email'
} as const;
