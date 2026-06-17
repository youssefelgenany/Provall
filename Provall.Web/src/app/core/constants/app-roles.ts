export const AppRoles = {
  Admin: 'Admin',
  WarehouseManager: 'WarehouseManager'
} as const;

export type AppRole = (typeof AppRoles)[keyof typeof AppRoles];

export const MANAGEABLE_ROLES: AppRole[] = [
  AppRoles.Admin,
  AppRoles.WarehouseManager
];
