export const AppRoles = {
  Admin: 'Admin',
  WarehouseManager: 'WarehouseManager'
} as const;

export type AppRole = (typeof AppRoles)[keyof typeof AppRoles];
