import { Routes } from '@angular/router';

import { authGuard, guestGuard } from './core/guards/auth.guard';
import { warehouseGuard } from './core/guards/warehouse.guard';
import { MainLayout } from './layouts/main-layout/main-layout';

export const routes: Routes = [
  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () => import('./features/auth/login/login').then((m) => m.Login)
  },
  {
    path: 'orders/:orderId/invoice/:lang',
    canActivate: [authGuard, warehouseGuard],
    loadComponent: () =>
      import('./features/orders/pages/order-invoice-page/order-invoice-page').then(
        (m) => m.OrderInvoicePage
      )
  },
  {
    path: '',
    component: MainLayout,
    canActivate: [authGuard, warehouseGuard],
    children: [
      {
        path: 'dashboard',
        data: { headerTitle: 'Dashboard', headerShowWelcome: true },
        loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.Dashboard)
      },
      {
        path: 'inventory',
        data: { headerTitle: 'Inventory' },
        loadComponent: () =>
          import('./features/inventory/pages/inventory-list/inventory-list').then((m) => m.InventoryList)
      },
      {
        path: 'inventory/:id/batches/:batchId/edit',
        data: { headerTitle: 'Edit Batch' },
        loadComponent: () =>
          import('./features/inventory/pages/edit-batch/edit-batch').then((m) => m.EditBatch)
      },
      {
        path: 'inventory/:id',
        data: { headerTitle: 'Product' },
        loadComponent: () =>
          import('./features/inventory/pages/product-detail/product-detail').then((m) => m.ProductDetail)
      },
      {
        path: 'orders',
        data: { headerTitle: 'Orders' },
        loadComponent: () =>
          import('./features/orders/pages/orders-list/orders-list').then((m) => m.OrdersList)
      },
      {
        path: 'orders/create',
        data: { headerTitle: 'Create Order' },
        loadComponent: () =>
          import('./features/orders/pages/create-order/create-order').then((m) => m.CreateOrder)
      },
      {
        path: 'orders/:id/invoice',
        data: { headerTitle: 'Invoice Actions' },
        loadComponent: () =>
          import('./features/orders/pages/invoice-actions/invoice-actions').then((m) => m.InvoiceActions)
      },
      {
        path: 'orders/:id',
        data: { headerTitle: 'Order' },
        loadComponent: () =>
          import('./features/orders/pages/order-detail/order-detail').then((m) => m.OrderDetail)
      },
      {
        path: 'clients/:id',
        data: { headerTitle: 'Client' },
        loadComponent: () =>
          import('./features/clients/pages/client-detail/client-detail').then((m) => m.ClientDetail)
      },
      {
        path: 'clients',
        data: { headerTitle: 'Clients' },
        loadComponent: () => import('./features/clients/clients').then((m) => m.Clients)
      },
      {
        path: 'suppliers/:id',
        data: { headerTitle: 'Supplier' },
        loadComponent: () =>
          import('./features/suppliers/pages/supplier-detail/supplier-detail').then(
            (m) => m.SupplierDetail
          )
      },
      {
        path: 'suppliers',
        data: { headerTitle: 'Suppliers' },
        loadComponent: () => import('./features/suppliers/suppliers').then((m) => m.Suppliers)
      },
      {
        path: 'notifications',
        data: {
          headerTitle: 'Notifications',
          headerSubtitle: 'Low stock and expiring product alerts'
        },
        loadComponent: () =>
          import('./features/notifications/notifications').then((m) => m.Notifications)
      },
      {
        path: 'settings',
        data: { headerTitle: 'Settings', headerSubtitle: 'Application preferences' },
        loadComponent: () => import('./features/settings/settings').then((m) => m.Settings)
      },
      {
        path: 'profile',
        data: { headerTitle: 'Profile' },
        loadComponent: () => import('./features/profile/profile').then((m) => m.Profile)
      },
      {
        path: 'more',
        data: {
          headerTitle: 'More',
          headerSubtitle: 'Clients, suppliers, account, and settings'
        },
        loadComponent: () => import('./features/more/more').then((m) => m.More)
      },
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'dashboard'
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
