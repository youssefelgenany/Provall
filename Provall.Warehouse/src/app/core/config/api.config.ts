import { environment } from '../../../environments/environment';

export const API_CONFIG = {
  baseUrl: environment.apiUrl
};

export const STORAGE_KEYS = {
  token: 'provall_warehouse_token',
  user: 'provall_warehouse_user',
  rememberIdentifier: 'provall_warehouse_remember_identifier',
  rememberEmail: 'provall_warehouse_remember_email',
  locale: 'provall_warehouse_locale',
  notifications: 'provall_warehouse_notifications'
} as const;
